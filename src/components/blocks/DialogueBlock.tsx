'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { MessageSquare } from 'lucide-react';

interface DialogueBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
  showAvatars: boolean;
}

export const DialogueBlock: React.FC<DialogueBlockProps> = ({ block, readingMode, showAvatars }) => {
  const speaker = block.annotations.speaker;
  const isChat = block.text.startsWith('–') || block.text.startsWith('-');

  return (
    <div
      id={block.id}
      className={`my-3.5 transition-all duration-200 ${
        isChat && readingMode !== 'novel'
          ? 'my-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3'
          : ''
      }`}
    >
      {/* Unobtrusive speaker badge if present and enabled */}
      {speaker && readingMode === 'interactive' && showAvatars && (
        <div className="flex items-center gap-1.5 mb-1 text-[11px] font-mono text-sky-400/90 font-medium select-none">
          <MessageSquare className="w-3 h-3 text-sky-400" />
          <span>{speaker}</span>
        </div>
      )}
      <p className="leading-relaxed font-reader tracking-normal text-slate-100/95 font-normal">
        {block.text}
      </p>
    </div>
  );
};
