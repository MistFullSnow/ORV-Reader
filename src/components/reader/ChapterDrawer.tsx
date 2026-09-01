'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChapterSummary } from '@/lib/chapters';
import { Bookmark } from '@/types/novel';
import { Search, X, BookOpen, Bookmark as BookmarkIcon, Layers, ChevronRight } from 'lucide-react';

interface ChapterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentChapterId: string;
  chapters: ChapterSummary[];
  bookmarks: Bookmark[];
}

export const ChapterDrawer: React.FC<ChapterDrawerProps> = ({
  isOpen,
  onClose,
  currentChapterId,
  chapters,
  bookmarks,
}) => {
  const [activeTab, setActiveTab] = useState<'chapters' | 'bookmarks'>('chapters');
  const [searchQuery, setSearchQuery] = useState('');
  const [jumpInput, setJumpInput] = useState('');

  const filteredChapters = useMemo(() => {
    if (!searchQuery.trim()) return chapters;
    const q = searchQuery.toLowerCase().trim();
    return chapters.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        String(c.index).includes(q) ||
        (c.arcName && c.arcName.toLowerCase().includes(q))
    );
  }, [chapters, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex overflow-hidden bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Container */}
      <aside
        className="relative ml-auto flex h-full w-full max-w-md flex-col bg-slate-950/95 border-l border-slate-800 text-slate-100 shadow-2xl safe-top safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <img src="/orv-logo.png" alt="ORV Logo" className="h-6 object-contain" />
            <h2 className="font-semibold text-slate-100 font-sans text-sm">Library</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            aria-label="Close chapter menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800/80 px-4 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('chapters')}
            className={`flex-1 flex items-center justify-center gap-2 pb-2.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'chapters'
                ? 'border-sky-500 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Chapters ({chapters.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bookmarks')}
            className={`flex-1 flex items-center justify-center gap-2 pb-2.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'bookmarks'
                ? 'border-amber-500 text-amber-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookmarkIcon className="w-4 h-4" />
            <span>Bookmarks ({bookmarks.length})</span>
          </button>
        </div>

        {/* Tab Content: Chapters */}
        {activeTab === 'chapters' && (
          <>
            {/* Search and Jump */}
            <div className="p-4 space-y-2 border-b border-slate-800/60 bg-slate-900/30">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chapter title or number..."
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const targetNum = parseInt(jumpInput, 10);
                  if (!isNaN(targetNum) && targetNum >= 1 && targetNum <= chapters.length) {
                    window.location.href = `/read/${targetNum}`;
                  }
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="number"
                  min="1"
                  max={chapters.length}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder={`Jump to ch # (1-${chapters.length})`}
                  className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  Go
                </button>
              </form>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40 p-2">
              {filteredChapters.map((ch) => {
                const isCurrent = ch.id === currentChapterId;
                return (
                  <Link
                    key={ch.id}
                    href={`/read/${ch.id}`}
                    onClick={onClose}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                      isCurrent
                        ? 'bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-sky-400/90">
                          #{ch.index}
                        </span>
                        {ch.arcName && (
                          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                            {ch.arcName}
                          </span>
                        )}
                      </div>
                      <p className="text-sm truncate mt-0.5">{ch.title}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {/* Tab Content: Bookmarks */}
        {activeTab === 'bookmarks' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {bookmarks.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-sm font-mono">
                <BookmarkIcon className="w-8 h-8 mx-auto mb-2 opacity-40 text-amber-400" />
                <p>No bookmarks saved yet.</p>
                <p className="text-xs mt-1 text-slate-600">
                  Tap the bookmark icon in the top header while reading to save your spot.
                </p>
              </div>
            ) : (
              bookmarks.map((bm, i) => (
                <Link
                  key={i}
                  href={`/read/${bm.chapterId}`}
                  onClick={onClose}
                  className="block rounded-xl border border-amber-500/30 bg-amber-950/10 p-3 hover:bg-amber-950/20 transition-all"
                >
                  <div className="flex items-center justify-between text-xs text-amber-400 font-mono font-medium">
                    <span>{bm.chapterTitle}</span>
                    <span>{new Date(bm.createdAt).toLocaleDateString()}</span>
                  </div>
                  {bm.excerpt && (
                    <p className="mt-1 text-xs text-slate-300 line-clamp-2 italic font-serif">
                      "{bm.excerpt}"
                    </p>
                  )}
                </Link>
              ))
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
