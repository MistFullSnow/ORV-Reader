'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChapterSummary } from '@/lib/chapters';
import { Search, ChevronRight, Layers, Sparkles, Filter } from 'lucide-react';

interface ChapterBrowserProps {
  chapters: ChapterSummary[];
}

export const ChapterBrowser: React.FC<ChapterBrowserProps> = ({ chapters }) => {
  const [search, setSearch] = useState('');
  const [selectedArc, setSelectedArc] = useState<string>('all');

  // Extract unique arcs
  const arcs = useMemo(() => {
    const set = new Set<string>();
    chapters.forEach((c) => {
      if (c.arcName) set.add(c.arcName);
    });
    return Array.from(set);
  }, [chapters]);

  const filteredChapters = useMemo(() => {
    let list = chapters;
    if (selectedArc !== 'all') {
      list = list.filter((c) => c.arcName === selectedArc);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          String(c.index).includes(q) ||
          (c.arcName && c.arcName.toLowerCase().includes(q))
      );
    }
    return list;
  }, [chapters, selectedArc, search]);

  return (
    <section id="chapters" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 font-sans">Chapter Catalog</h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Showing {filteredChapters.length} of {chapters.length} chapters
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapter title / #..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Arc Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedArc('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedArc === 'all'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          All Volumes
        </button>
        {arcs.map((arc) => (
          <button
            key={arc}
            type="button"
            onClick={() => setSelectedArc(arc)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedArc === arc
                ? 'bg-sky-500 text-white shadow-sm'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {arc}
          </button>
        ))}
      </div>

      {/* Chapter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredChapters.map((ch) => (
          <Link
            key={ch.id}
            href={`/read/${ch.id}`}
            className="group flex items-center justify-between p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 hover:border-sky-500/40 transition-all duration-200 shadow-sm"
          >
            <div className="truncate pr-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-md bg-sky-950/70 border border-sky-500/30 text-sky-400 font-mono text-[11px] font-bold">
                  #{ch.index}
                </span>
                {ch.arcName && (
                  <span className="text-[10px] uppercase font-mono text-slate-500 truncate">
                    {ch.arcName}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-medium text-slate-200 group-hover:text-sky-300 transition-colors truncate">
                {ch.title}
              </h3>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-sky-400 transition-colors shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
};
