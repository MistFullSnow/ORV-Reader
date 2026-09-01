'use client';

import React, { useState, useEffect } from 'react';
import { Radio, Sparkles, Coins, Volume2, VolumeX, Eye } from 'lucide-react';
import { playSystemChime } from '@/lib/sound';

interface StarStreamChannelHUDProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const StarStreamChannelHUD: React.FC<StarStreamChannelHUDProps> = ({
  soundEnabled,
  onToggleSound,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [constellationCount, setConstellationCount] = useState(7);

  // Dynamic constellation viewer flux
  useEffect(() => {
    const interval = setInterval(() => {
      setConstellationCount((prev) => Math.max(3, prev + Math.floor(Math.random() * 3) - 1));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed right-3 z-30 select-none animate-in fade-in slide-in-from-top-2 duration-300"
      style={{
        top: 'calc(max(env(safe-area-inset-top, 0px), 0.75rem) + 3.25rem)',
      }}
    >
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-950/90 border border-sky-500/40 text-sky-300 text-[11px] font-mono shadow-lg backdrop-blur-md hover:bg-slate-900"
        >
          <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
          <span className="font-bold">#BI-7623</span>
        </button>
      ) : (
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-slate-950/90 border border-sky-500/40 text-slate-200 text-xs font-mono shadow-[0_4px_20px_rgba(14,118,245,0.25)] backdrop-blur-xl">
          {/* Live broadcast badge */}
          <div className="flex items-center gap-1.5 text-rose-400 font-bold text-[11px]">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
            <span>LIVE</span>
          </div>

          <span className="text-slate-600">|</span>

          {/* Channel Name */}
          <span className="text-sky-300 font-semibold text-[11px] truncate max-w-[90px] sm:max-w-none">
            #BI-7623
          </span>

          <span className="text-slate-600 hidden sm:inline">|</span>

          {/* Constellations Count */}
          <div className="hidden sm:flex items-center gap-1 text-amber-300/90 text-[11px]">
            <Eye className="w-3.5 h-3.5" />
            <span>{constellationCount} Stars</span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={() => {
              if (!soundEnabled) playSystemChime();
              onToggleSound();
            }}
            className={`p-1 rounded-lg transition-colors ${
              soundEnabled ? 'text-sky-400 hover:bg-sky-950/50' : 'text-slate-500 hover:bg-slate-800'
            }`}
            title={soundEnabled ? 'Mute System Sounds' : 'Enable Star Stream System Chimes'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Minimize button */}
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="text-[10px] text-slate-500 hover:text-slate-300 px-1"
            title="Minimize HUD"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
