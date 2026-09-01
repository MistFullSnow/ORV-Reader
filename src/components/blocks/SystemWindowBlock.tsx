'use client';

import React, { useState } from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Terminal, CheckCircle2, Circle, Clock, Coins, Skull, AlertCircle } from 'lucide-react';
import { playCoinSound } from '@/lib/sound';

interface SystemWindowBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const SystemWindowBlock: React.FC<SystemWindowBlockProps> = ({ block, readingMode }) => {
  const title = block.annotations.title;
  const lines = block.annotations.windowLines || [];
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    playCoinSound();
    setCheckedItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // 1. Interactive Mode: Rich Star Stream Mission Terminal
  if (readingMode === 'interactive') {
    return (
      <div id={block.id} className="my-8 mx-auto w-[94%] max-w-[450px] select-text">
        <div className="relative rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-2 border-sky-500/60 p-5 shadow-[0_0_30px_rgba(14,118,245,0.3)] backdrop-blur-xl overflow-hidden">
          {/* Hologram scanline decor */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(14,118,245,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

          {/* Terminal Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-sky-500/30 pb-3 mb-3.5">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-sky-300">
                [Star Stream Mission Log]
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold">
              ACTIVE
            </span>
          </div>

          {/* Scenario Title */}
          {title && (
            <div className="relative z-10 mb-4 text-center">
              <h3 className="font-serif font-bold text-base sm:text-lg text-sky-100 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                {title}
              </h3>
            </div>
          )}

          {/* Interactive Scenario Checklist / Info Lines */}
          <div className="relative z-10 space-y-2 font-serif text-sm text-slate-200">
            {lines.map((line, idx) => {
              const isCondition = line.toLowerCase().includes('clear condition') || line.toLowerCase().includes('condition');
              const isChecked = !!checkedItems[idx];

              return (
                <div
                  key={idx}
                  onClick={() => isCondition && toggleCheck(idx)}
                  className={`flex items-start gap-2.5 p-2 rounded-xl transition-colors ${
                    isCondition
                      ? 'cursor-pointer hover:bg-sky-500/10 border border-sky-500/20 bg-sky-950/20'
                      : ''
                  }`}
                >
                  {isCondition ? (
                    isChecked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    )
                  ) : line.toLowerCase().includes('time') ? (
                    <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  ) : line.toLowerCase().includes('compensation') || line.toLowerCase().includes('coin') ? (
                    <Coins className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  ) : line.toLowerCase().includes('failure') || line.toLowerCase().includes('death') ? (
                    <Skull className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <span className="text-sky-500/70 select-none">›</span>
                  )}

                  <span className={`leading-relaxed ${isChecked ? 'line-through opacity-60 text-emerald-200' : ''}`}>
                    {line}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 2. Cinematic & Novel Mode: Preserved double-bordered Star Stream RPG System Window (100% Unchanged)
  return (
    <div
      id={block.id}
      className="my-8 mx-auto w-[92%] max-w-[420px] transition-all duration-300 select-text"
    >
      <div className="relative rounded-xl bg-gradient-to-br from-[#2778df] via-[#1d63c9] to-[#1950aa] p-6 text-white shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(37,99,235,0.4)] border-2 border-black/40">
        <div className="absolute inset-[5px] rounded-lg border-2 border-white/90 pointer-events-none" />
        <div className="absolute inset-[9px] rounded-md border border-white/50 pointer-events-none" />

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
