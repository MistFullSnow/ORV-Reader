'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Sparkles, Star } from 'lucide-react';

interface DividerBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block, readingMode }) => {
  return (
    <div id={block.id} className="my-10 flex items-center justify-center gap-4 select-none">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      <div className="flex items-center gap-2 text-sky-400/80">
        <Star className="w-3.5 h-3.5 fill-sky-400/40 text-sky-400" />
        <Sparkles className="w-4 h-4 text-amber-400" />
        <Star className="w-3.5 h-3.5 fill-sky-400/40 text-sky-400" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
    </div>
  );
};
