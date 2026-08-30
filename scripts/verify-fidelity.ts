import fs from 'fs';
import path from 'path';
import { parseChapterText } from '../src/lib/parser';

const CHAPTERS_DIR = path.join(process.cwd(), 'chapters', 'orv');

function runFidelityTest() {
  console.log('🔍 Starting 100% Source Text Fidelity Verification across all chapters...');
  const files = fs.readdirSync(CHAPTERS_DIR).filter((f) => f.endsWith('.txt')).sort();

  let passed = 0;
  const failed: string[] = [];

  for (const file of files) {
    const filePath = path.join(CHAPTERS_DIR, file);
    const original = fs.readFileSync(filePath, 'utf-8');
    const numMatch = file.match(/chap_(\d+)\.txt/);
    const chapterId = numMatch ? String(parseInt(numMatch[1], 10)) : '1';

    const doc = parseChapterText(original, chapterId, 'orv');

    // Reconstruct lines
    const reconstructedLines: string[] = [];
    if (doc.meta.title) {
      reconstructedLines.push(`<title>${doc.meta.title}`);
    }
    if (doc.meta.cover) {
      reconstructedLines.push(`<cover>[${doc.meta.cover.src}][${doc.meta.cover.caption}]`);
    }

    for (const b of doc.blocks) {
      reconstructedLines.push(b.raw);
    }

    const origNonEmpty = original
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const reconNonEmpty = reconstructedLines
      .flatMap((l) => l.split(/\r?\n/))
      .map((l) => l.trim())
      .filter(Boolean);

    if (origNonEmpty.length === reconNonEmpty.length && origNonEmpty.every((val, idx) => val === reconNonEmpty[idx])) {
      passed++;
    } else {
      failed.push(file);
    }
  }

  console.log(`\n==================================================`);
  console.log(`✅ Passed: ${passed} / ${files.length} chapters`);
  if (failed.length > 0) {
    console.error(`❌ Failed chapters:`, failed);
    process.exit(1);
  } else {
    console.log(`✨ 100% Immutable Source Fidelity Verified! Zero Drift.`);
    console.log(`==================================================\n`);
  }
}

runFidelityTest();
