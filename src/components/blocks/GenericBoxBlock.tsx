'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface GenericBoxBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const GenericBoxBlock: React.FC<GenericBoxBlockProps> = ({ block, readingMode }) => {
  const lines = block.annotations.windowLines || [];

  return (
    <div
      id={block.id}
      className={`my-6 mx-auto w-full max-w-lg rounded-xl border border-slate-700/60 bg-slate-900/50 p-4 transition-all duration-300 ${
        readingMode === 'cinematic' ? 'backdrop-blur-md shadow-lg border-sky-900/40' : ''
      }`}
    >
      <div className="space-y-1 font-mono text-xs sm:text-sm text-slate-200">
        {lines.map((line, idx) => (
          <p key={idx} className="leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};
