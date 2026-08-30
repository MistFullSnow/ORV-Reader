'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Eye, Flame } from 'lucide-react';

interface OuterGodBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const OuterGodBlock: React.FC<OuterGodBlockProps> = ({ block, readingMode }) => {
  return (
    <div
      id={block.id}
      className={`my-6 mx-auto w-full max-w-xl transition-all duration-300 ${
        readingMode === 'cinematic'
          ? 'relative overflow-hidden rounded-2xl border border-purple-600/50 bg-gradient-to-r from-purple-950/70 via-stone-950/90 to-purple-950/70 p-4 shadow-[0_0_25px_rgba(147,51,234,0.3)] backdrop-blur-md'
          : readingMode === 'interactive'
          ? 'rounded-lg border-l-4 border-purple-500 bg-purple-950/30 py-3 px-4'
          : 'my-3 border-l-2 border-purple-500/70 pl-4 py-1 text-purple-300 italic'
      }`}
    >
      {readingMode !== 'novel' && (
        <div className="flex items-center gap-1.5 mb-1.5 text-[11px] font-mono tracking-widest uppercase text-purple-400 font-semibold select-none">
          <Eye className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>[Outer God / Nameless Entity]</span>
          <Flame className="w-3 h-3 ml-auto text-purple-400 fill-purple-500/30" />
        </div>
      )}
      <p className="text-purple-200 font-serif text-base sm:text-lg tracking-wider font-semibold text-center sm:text-left drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
        {block.text}
      </p>
    </div>
  );
};
