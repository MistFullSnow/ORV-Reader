'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface QuoteBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const QuoteBlock: React.FC<QuoteBlockProps> = ({ block, readingMode }) => {
  const quoteSource = block.annotations.quoteSource;

  return (
    <div
      id={block.id}
      className="my-6 mx-auto w-full max-w-xl relative py-3 px-6 transition-all duration-300 select-text"
    >
      {/* Top-Left Corner Bracket */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-slate-400/70" />
      
      {/* Bottom-Right Corner Bracket */}
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-slate-400/70" />

      <div className="space-y-2">
        <p className="text-slate-100 font-serif italic text-base sm:text-[17px] leading-relaxed text-center sm:text-left">
          {block.text}
        </p>
        {quoteSource && (
          <p className="text-right text-xs font-mono text-slate-400/80 font-medium">
            — {quoteSource}
          </p>
        )}
      </div>
    </div>
  );
};
