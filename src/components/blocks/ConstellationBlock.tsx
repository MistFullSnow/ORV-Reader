'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Sparkles, Coins, Star } from 'lucide-react';
import { playCoinSound } from '@/lib/sound';

interface ConstellationBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const ConstellationBlock: React.FC<ConstellationBlockProps> = ({ block, readingMode }) => {
  const isSponsorship =
    block.text.toLowerCase().includes('sponsored') ||
    block.text.toLowerCase().includes('coin') ||
    block.text.toLowerCase().includes('coins');

  // 1. Interactive Mode: Celestial Superchat / Live Sponsor Donation Card
  if (readingMode === 'interactive') {
    return (
      <div
        id={block.id}
        onClick={() => isSponsorship && playCoinSound()}
        className={`my-6 mx-auto w-full max-w-xl rounded-2xl p-4 transition-all duration-300 select-text ${
          isSponsorship
            ? 'cursor-pointer bg-gradient-to-r from-amber-950/70 via-yellow-950/80 to-amber-950/70 border-2 border-amber-400/70 shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:scale-[1.01]'
            : 'bg-amber-950/30 border border-amber-500/40 shadow-md'
        }`}
      >
        <div className="flex items-center gap-2 mb-2 text-[11px] font-mono font-bold tracking-wider uppercase text-amber-400">
          {isSponsorship ? (
            <>
              <Coins className="w-4 h-4 text-yellow-400 animate-bounce" />
              <span>[Constellation Coin Sponsorship]</span>
              <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
                +100 Coins
              </span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>[Constellation's True Voice]</span>
              <Star className="w-3.5 h-3.5 ml-auto text-amber-400 fill-amber-400/30" />
            </>
          )}
        </div>

        <p className="text-amber-100 font-serif text-base sm:text-[17px] font-medium leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          {block.text}
        </p>
      </div>
    );
  }

  // 2. Cinematic & Novel Mode: Preserved Golden Starlight Bracket Box (100% Unchanged)
  return (
    <div
      id={block.id}
      className="my-6 mx-auto w-full max-w-xl relative py-3 px-6 transition-all duration-300 select-text"
    >
      <div className="absolute top-0 bottom-0 left-0 w-3 border-t-2 border-b-2 border-l-2 border-amber-400/80 rounded-l" />
      <div className="absolute top-0 bottom-0 right-0 w-3 border-t-2 border-b-2 border-r-2 border-amber-400/80 rounded-r" />

      <p className="text-amber-300/95 font-serif text-base sm:text-[17px] font-medium leading-relaxed tracking-wide text-center sm:text-left drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
        {block.text}
      </p>
    </div>
  );
};
