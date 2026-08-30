'use client';

import React from 'react';
import Link from 'next/link';
import { ChapterMetadata, ReadingMode, ReadingTheme } from '@/types/novel';
import {
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Layers,
  Sparkles,
  BookOpen,
  Eye,
  SunMoon,
} from 'lucide-react';

interface ReaderToolbarProps {
  meta: ChapterMetadata;
  visible: boolean;
  readingMode: ReadingMode;
  theme: ReadingTheme;
  onSetReadingMode: (mode: ReadingMode) => void;
  onCycleTheme: () => void;
  onOpenSettings: () => void;
  onOpenDrawer: () => void;
}

export const ReaderToolbar: React.FC<ReaderToolbarProps> = ({
  meta,
  visible,
  readingMode,
  theme,
  onSetReadingMode,
  onCycleTheme,
  onOpenSettings,
  onOpenDrawer,
}) => {
  return (
    <nav
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-1 px-3 py-2 bg-slate-950/90 backdrop-blur-2xl border border-slate-800/90 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.6)] text-slate-200">
        {/* Previous Chapter */}
        {meta.prevChapter ? (
          <Link
            href={`/read/${meta.prevChapter.id}`}
            className="flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-mono text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
            title={`Previous: ${meta.prevChapter.title}`}
          >
            <ChevronLeft className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Prev</span>
          </Link>
        ) : (
          <div className="px-2.5 py-2 text-xs font-mono text-slate-600 select-none flex items-center gap-1">
            <ChevronLeft className="w-4 h-4 text-slate-700" />
            <span className="hidden sm:inline">Start</span>
          </div>
        )}

        {/* Mode Switcher Pill */}
        <div className="flex items-center bg-slate-900/90 rounded-xl p-0.5 border border-slate-800">
          <button
            type="button"
            onClick={() => onSetReadingMode('novel')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              readingMode === 'novel'
                ? 'bg-slate-800 text-sky-400 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Novel Mode: Clean, minimal"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSetReadingMode('cinematic')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              readingMode === 'cinematic'
                ? 'bg-sky-500/20 text-sky-300 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Cinematic Mode: Atmospheric glow & effects"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSetReadingMode('interactive')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              readingMode === 'interactive'
                ? 'bg-amber-500/20 text-amber-300 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Interactive Mode: Holograms & Character badges"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Theme Cycle */}
        <button
          type="button"
          onClick={onCycleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors"
          title={`Current Theme: ${theme}. Click to switch theme.`}
        >
          <SunMoon className="w-4 h-4 text-amber-400" />
        </button>

        {/* Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors"
          title="Reader Settings"
        >
          <SlidersHorizontal className="w-4 h-4 text-slate-300" />
        </button>

        {/* Next Chapter */}
        {meta.nextChapter ? (
          <Link
            href={`/read/${meta.nextChapter.id}`}
            className="flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-mono text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
            title={`Next: ${meta.nextChapter.title}`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4 text-sky-400" />
          </Link>
        ) : (
          <div className="px-2.5 py-2 text-xs font-mono text-slate-600 select-none flex items-center gap-1">
            <span className="hidden sm:inline">End</span>
            <ChevronRight className="w-4 h-4 text-slate-700" />
          </div>
        )}
      </div>
    </nav>
  );
};
