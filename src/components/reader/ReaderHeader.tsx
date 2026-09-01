'use client';

import React from 'react';
import Link from 'next/link';
import { ChapterMetadata } from '@/types/novel';
import { ArrowLeft, Bookmark, List, Settings } from 'lucide-react';

interface ReaderHeaderProps {
  meta: ChapterMetadata;
  readingProgress: number;
  visible: boolean;
  onOpenDrawer: () => void;
  onOpenSettings: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const ReaderHeader: React.FC<ReaderHeaderProps> = ({
  meta,
  readingProgress,
  visible,
  onOpenDrawer,
  onOpenSettings,
  isBookmarked,
  onToggleBookmark,
}) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      {/* Top Reading Progress Bar */}
      <div className="h-1 w-full bg-slate-800/60">
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 transition-all duration-150"
          style={{ width: `${Math.min(100, Math.max(0, readingProgress))}%` }}
        />
      </div>

      {/* Adaptive Notch-Safe Header Container */}
      <div
        className="flex items-center justify-between px-4 pb-3 bg-slate-950/90 backdrop-blur-2xl border-b border-slate-800/80 text-slate-200 shadow-md"
        style={{
          paddingTop: 'max(env(safe-area-inset-top, 0px), 0.75rem)',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="p-2 rounded-xl hover:bg-slate-800/80 text-slate-300 hover:text-white transition-colors"
            title="Return to Chapter Index"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="truncate">
            <h1 className="text-sm font-semibold truncate text-slate-100 font-sans tracking-tight">
              {meta.title || `Chapter ${meta.index}`}
            </h1>
            <p className="text-[11px] font-mono text-sky-400/90 truncate">
              {readingProgress > 0 ? `${Math.round(readingProgress)}% read` : `~${meta.readingTimeMinutes || 3} min read`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`p-2 rounded-xl transition-colors ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-400'
                : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Chapter'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
          </button>
          <button
            type="button"
            onClick={onOpenDrawer}
            className="p-2 rounded-xl hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 transition-colors"
            title="Chapter List"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="p-2 rounded-xl hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 transition-colors"
            title="Reader Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
