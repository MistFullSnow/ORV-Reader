import React from 'react';
import { notFound } from 'next/navigation';
import { getChapterDocument, getAllChapterSummaries } from '@/lib/chapters';
import { ReaderView } from '@/components/reader/ReaderView';
import type { Metadata } from 'next';

interface ReadPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  const allSummaries = getAllChapterSummaries('orv');
  // Generate first 20 chapters statically at build time, others dynamically on request
  return allSummaries.slice(0, 20).map((c) => ({
    id: c.id,
  }));
}

export function generateMetadata({ params }: ReadPageProps): Metadata {
  const chapterDoc = getChapterDocument(params.id, 'orv');
  if (!chapterDoc) {
    return {
      title: 'Chapter Not Found — ORV Reader',
    };
  }

  return {
    title: `${chapterDoc.meta.title} — ORV Reader`,
    description: `Read Chapter ${chapterDoc.meta.index} of Omniscient Reader's Viewpoint in interactive cinematic format.`,
  };
}

export default function ReadChapterPage({ params }: ReadPageProps) {
  const chapterDoc = getChapterDocument(params.id, 'orv');
  const allChapters = getAllChapterSummaries('orv');

  if (!chapterDoc) {
    notFound();
  }

  return <ReaderView chapterDoc={chapterDoc} allChapters={allChapters} />;
}
