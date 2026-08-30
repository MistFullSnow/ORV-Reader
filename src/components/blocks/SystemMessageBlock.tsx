'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface SystemMessageBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const SystemMessageBlock: React.FC<SystemMessageBlockProps> = ({ block, readingMode }) => {
  return (
    <div
      id={block.id}
      className="my-5 mx-auto w-full max-w-xl border-l-[3px] border-sky-400 bg-sky-950/20 py-2.5 px-4 rounded-r-lg shadow-sm transition-all duration-200"
    >
      <p className="text-sky-300/95 font-serif font-medium text-sm sm:text-base leading-relaxed tracking-wide">
        {block.text}
      </p>
    </div>
  );
};
