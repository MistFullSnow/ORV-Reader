'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Radio, Zap, Sparkles } from 'lucide-react';
import { playSystemChime } from '@/lib/sound';

interface SystemMessageBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const SystemMessageBlock: React.FC<SystemMessageBlockProps> = ({ block, readingMode }) => {
  const isSkill =
    block.text.toLowerCase().includes('skill') ||
    block.text.toLowerCase().includes('activated') ||
    block.text.toLowerCase().includes('stigma');

  // 1. Interactive Mode: Holographic Skill / System Alert Card
  if (readingMode === 'interactive') {
    return (
      <div
        id={block.id}
        onClick={() => isSkill && playSystemChime()}
        className={`my-5 mx-auto w-full max-w-xl rounded-xl p-3.5 transition-all duration-300 select-text ${
          isSkill
            ? 'cursor-pointer bg-gradient-to-r from-sky-950/70 via-blue-950/80 to-sky-950/70 border border-sky-400/60 shadow-[0_0_20px_rgba(14,118,245,0.3)] hover:scale-[1.01]'
            : 'border-l-[3px] border-sky-400 bg-sky-950/30 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-1.5 mb-1.5 text-[11px] font-mono font-bold tracking-wider uppercase text-sky-400 select-none">
          {isSkill ? (
            <>
              <Zap className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
              <span>[Exclusive Skill / Stigma Activated]</span>
              <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                Lv. Max
              </span>
            </>
          ) : (
            <>
              <Radio className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>[Star Stream System Alert]</span>
            </>
          )}
        </div>

        <p className="text-sky-100 font-serif font-medium text-sm sm:text-base leading-relaxed tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {block.text}
        </p>
      </div>
    );
  }

  // 2. Cinematic & Novel Mode: Preserved Clean Star Stream Blue Accent (100% Unchanged)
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
