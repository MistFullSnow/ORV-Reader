'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface ConstellationBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const ConstellationBlock: React.FC<ConstellationBlockProps> = ({ block, readingMode }) => {
  return (
    <div
      id={block.id}
      className="my-6 mx-auto w-full max-w-xl relative py-3 px-6 transition-all duration-300 select-text"
    >
      {/* Left and Right Brackets */}
      <div className="absolute top-0 bottom-0 left-0 w-3 border-t-2 border-b-2 border-l-2 border-amber-400/80 rounded-l" />
      <div className="absolute top-0 bottom-0 right-0 w-3 border-t-2 border-b-2 border-r-2 border-amber-400/80 rounded-r" />

      <p className="text-amber-300/95 font-serif text-base sm:text-[17px] font-medium leading-relaxed tracking-wide text-center sm:text-left drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
        {block.text}
      </p>
    </div>
  );
};
