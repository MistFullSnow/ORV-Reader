import fs from 'fs';
import path from 'path';
import { ChapterDocument, ChapterMetadata } from '@/types/novel';
import { parseChapterText } from './parser';

export interface ChapterSummary {
  id: string;
  index: number;
  slug: string;
  title: string;
  arcName?: string;
  storyType: 'orv' | 'side' | 'cont';
}

const CHAPTERS_DIR = path.join(process.cwd(), 'chapters');

function getArcName(chapterIndex: number, title: string): string {
  if (chapterIndex === 1) return 'Prologue';
  if (title.includes('Ep. 1')) return 'Episode 1 – Starting the Paid Service';
  if (title.includes('Ep. 2')) return 'Episode 2 – Protagonist';
  if (title.includes('Ep. 3')) return 'Episode 3 – Contract';
  if (title.includes('Ep. 4')) return 'Episode 4 – Line of Hypocrisy';
  if (title.includes('Ep. 5')) return 'Episode 5 – Dark Keeper';
  if (title.includes('Ep. 6')) return 'Episode 6 – Judgment Time';
  if (title.includes('Ep. 7')) return 'Episode 7 – Landlord';
  if (title.includes('Ep. 8')) return 'Episode 8 – Emergency Defense';
  if (title.includes('Ep. 9')) return 'Episode 9 – Omniscient Sunfish';
  if (title.includes('Ep. 10')) return 'Episode 10 – Future War';
  if (chapterIndex <= 35) return 'Part 1: Volume 1 (Episodes 01-06)';
  if (chapterIndex <= 85) return 'Part 1: Volume 2 (Episodes 07-16)';
  if (chapterIndex <= 188) return 'Part 1: Volume 3 (Episodes 17-35)';
  if (chapterIndex <= 372) return 'Part 2: The Demon King of Salvation';
  if (chapterIndex <= 486) return 'Part 3: The Final Scenario';
  if (chapterIndex <= 516) return 'Part 4: The Epilogue Approaches';
  return 'Part 5: Epilogue';
}

let cachedChapterSummaries: ChapterSummary[] | null = null;

export function getAllChapterSummaries(storyType: 'orv' | 'side' | 'cont' = 'orv'): ChapterSummary[] {
  if (cachedChapterSummaries && storyType === 'orv') {
    return cachedChapterSummaries;
  }

  const dir = path.join(CHAPTERS_DIR, storyType);
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.txt'));

  const summaries: ChapterSummary[] = files.map((file) => {
    const numMatch = file.match(/chap_(\d+)\.txt/);
    const index = numMatch ? parseInt(numMatch[1], 10) : 1;
    const id = String(index);

    // Read first line for title
    let title = `Chapter ${index}`;
    try {
      const fullPath = path.join(dir, file);
      const fd = fs.openSync(fullPath, 'r');
      const buffer = Buffer.alloc(300);
      fs.readSync(fd, buffer, 0, 300, 0);
      fs.closeSync(fd);
      const firstLines = buffer.toString('utf-8').split('\n');
      const titleLine = firstLines.find((l) => l.startsWith('<title>'));
      if (titleLine) {
        title = titleLine.replace('<title>', '').trim();
      }
    } catch {
      // Fallback to generic title
    }

    return {
      id,
      index,
      slug: `ch_${id}`,
      title,
      arcName: getArcName(index, title),
      storyType,
    };
  });

  summaries.sort((a, b) => a.index - b.index);

  if (storyType === 'orv') {
    cachedChapterSummaries = summaries;
  }

  return summaries;
}

export function getChapterDocument(
  chapterId: string,
  storyType: 'orv' | 'side' | 'cont' = 'orv'
): ChapterDocument | null {
  const index = parseInt(chapterId, 10);
  if (isNaN(index)) return null;

  const padded = String(index).padStart(5, '0');
  const fileName = `chap_${padded}.txt`;
  const filePath = path.join(CHAPTERS_DIR, storyType, fileName);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const rawContent = fs.readFileSync(filePath, 'utf-8');
  const allSummaries = getAllChapterSummaries(storyType);
  const currentIndex = allSummaries.findIndex((s) => s.id === chapterId);

  const prevSummary = currentIndex > 0 ? allSummaries[currentIndex - 1] : null;
  const nextSummary = currentIndex < allSummaries.length - 1 ? allSummaries[currentIndex + 1] : null;

  const prevChapter = prevSummary ? { id: prevSummary.id, title: prevSummary.title, slug: prevSummary.slug } : null;
  const nextChapter = nextSummary ? { id: nextSummary.id, title: nextSummary.title, slug: nextSummary.slug } : null;

  return parseChapterText(rawContent, chapterId, storyType, prevChapter, nextChapter);
}
