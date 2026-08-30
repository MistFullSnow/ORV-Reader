'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface SystemWindowBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const SystemWindowBlock: React.FC<SystemWindowBlockProps> = ({ block, readingMode }) => {
  const title = block.annotations.title;
  const lines = block.annotations.windowLines || [];

  return (
    <div
      id={block.id}
      className="my-8 mx-auto w-[92%] max-w-[420px] transition-all duration-300 select-text"
    >
      {/* Authentic ORV Blue Star Stream System Window (Double Bordered Holographic Card) */}
      <div className="relative rounded-xl bg-gradient-to-br from-[#2778df] via-[#1d63c9] to-[#1950aa] p-6 text-white shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(37,99,235,0.4)] border-2 border-black/40">
        {/* Outer Inset White Border */}
        <div className="absolute inset-[5px] rounded-lg border-2 border-white/90 pointer-events-none" />
        
        {/* Inner Inset Light Border */}
        <div className="absolute inset-[9px] rounded-md border border-white/50 pointer-events-none" />

        {/* Window Content */}
        <div className="relative z-10 px-1 py-1">
          {title && (
            <div className="mb-4 text-center">
              <h3 className="font-serif font-bold text-base sm:text-lg tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                {title}
              </h3>
            </div>
          )}

          <div className="space-y-1.5 font-serif text-sm sm:text-[15px] text-white/95 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            {lines.map((line, idx) => (
              <p key={idx} className="whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
