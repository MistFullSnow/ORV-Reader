'use client';

import React, { useState } from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface NoticeBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const NoticeBlock: React.FC<NoticeBlockProps> = ({ block, readingMode }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div
      id={block.id}
      className="my-3 mx-auto w-full max-w-lg rounded-lg border border-teal-500/30 bg-teal-950/20 px-3.5 py-2.5 text-xs text-teal-200/90 transition-all duration-200"
    >
      <div
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-1.5 font-mono font-medium text-teal-400">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Translator & Lore Note</span>
        </div>
        <button
          type="button"
          className="text-teal-400/80 hover:text-teal-300 transition-colors"
          aria-label={expanded ? 'Collapse note' : 'Expand note'}
        >
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
      {expanded && (
        <p className="mt-2 text-teal-100/90 leading-relaxed font-sans border-t border-teal-500/20 pt-2">
          {block.text}
        </p>
      )}
    </div>
  );
};
