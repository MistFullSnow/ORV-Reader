'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';

interface NarrationBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const NarrationBlock: React.FC<NarrationBlockProps> = ({ block }) => {
  return (
    <div id={block.id} className="my-3.5 leading-relaxed font-reader tracking-normal text-slate-200/90 font-normal">
      <p>{block.text}</p>
    </div>
  );
};
