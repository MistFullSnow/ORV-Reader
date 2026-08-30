'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStoredState } from '@/lib/storage';
import { Sparkles, BookOpen, Layers, ArrowRight, Download, Share2, Compass } from 'lucide-react';

export const LandingHero: React.FC = () => {
  const [lastReadChapter, setLastReadChapter] = useState<string | null>(null);

  useEffect(() => {
    const state = getStoredState();
    if (state.lastReadChapterId) {
      setLastReadChapter(state.lastReadChapterId);
    }
  }, []);

  return (
    <section className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
      {/* Background Star Stream glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Novel Emblem */}
      <div className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/60 border border-sky-500/40 text-sky-300 text-xs font-mono font-medium mb-6 shadow-inner backdrop-blur-md">
        <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
        <span>Star Stream Interactive Reader</span>
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping" />
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 font-sans leading-tight sm:leading-none">
        Omniscient Reader's <br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Viewpoint
        </span>
      </h1>

      <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-reader leading-relaxed">
        "There are three ways to survive in a ruined world. Now, I have forgotten a few. But one thing is certain: you who are reading this will survive."
      </p>

      {/* CTA Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        {lastReadChapter ? (
          <Link
            href={`/read/${lastReadChapter}`}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-sans text-sm font-bold shadow-[0_0_25px_rgba(14,118,245,0.4)] transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4" />
            <span>Resume Chapter {lastReadChapter}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            href="/read/1"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-sans text-sm font-bold shadow-[0_0_25px_rgba(14,118,245,0.4)] transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4" />
            <span>Start Reading (Prologue)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}

        <a
          href="#chapters"
          className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-200 font-sans text-sm font-semibold transition-colors"
        >
          <Compass className="w-4 h-4 text-sky-400" />
          <span>Browse 551 Chapters</span>
        </a>
      </div>

      {/* Feature Badges */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
        <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
          <p className="text-xs font-mono text-sky-400 font-semibold">100% Immutable</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Author's original text perfectly preserved</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
          <p className="text-xs font-mono text-amber-400 font-semibold">OLED & Notch Ready</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Deep black & edge-to-edge mobile viewing</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
          <p className="text-xs font-mono text-purple-400 font-semibold">Cinematic Modes</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Hologram system alerts & constellation aura</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
          <p className="text-xs font-mono text-teal-400 font-semibold">Installable PWA</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Offline-capable Android & Web app</p>
        </div>
      </div>
    </section>
  );
};
