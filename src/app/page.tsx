import React from 'react';
import { getAllChapterSummaries } from '@/lib/chapters';
import { LandingHero } from '@/components/home/LandingHero';
import { ChapterBrowser } from '@/components/home/ChapterBrowser';

export const dynamic = 'force-static';

export default function HomePage() {
  const chapters = getAllChapterSummaries('orv');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 safe-top safe-bottom safe-left safe-right">
      <LandingHero />
      <ChapterBrowser chapters={chapters} />

      <footer className="border-t border-slate-800/80 py-12 text-center text-xs font-mono text-slate-500">
        <p>Omniscient Reader's Viewpoint (전지적 독자 시점) by Sing Shong (싱숑)</p>
        <p className="mt-1">
          Interactive Presentation & Reader Engine • 100% Immutable Source Fidelity
        </p>
      </footer>
    </div>
  );
}
