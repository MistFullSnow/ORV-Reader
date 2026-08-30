import { ChapterDocument, ChapterMetadata, NovelBlock, NovelBlockType } from '@/types/novel';

export function parseChapterText(
  rawContent: string,
  chapterId: string = '1',
  storyType: 'orv' | 'side' | 'cont' = 'orv',
  prevChapter: { id: string; title: string; slug: string } | null = null,
  nextChapter: { id: string; title: string; slug: string } | null = null
): ChapterDocument {
  const lines = rawContent.split(/\r?\n/);

  const meta: ChapterMetadata = {
    id: chapterId,
    index: parseInt(chapterId, 10) || 1,
    slug: `ch_${chapterId}`,
    title: '',
    storyType,
    cover: null,
    prevChapter,
    nextChapter,
    totalBlocks: 0,
    wordCount: 0,
    readingTimeMinutes: 0,
  };

  const blocks: NovelBlock[] = [];
  let blockIndex = 0;
  let i = 0;
  let totalWords = 0;

  while (i < lines.length) {
    const line = lines[i];
    const stripped = line.trim();

    if (!stripped) {
      i++;
      continue;
    }

    if (stripped.startsWith('<title>')) {
      meta.title = stripped.replace('<title>', '').trim();
      i++;
      continue;
    }

    if (stripped.startsWith('<cover>')) {
      const matches = Array.from(stripped.matchAll(/\[(.*?)\]/g)).map((m) => m[1]);
      meta.cover = {
        src: matches[0] || '',
        caption: matches[1] || '',
      };
      i++;
      continue;
    }

    blockIndex++;
    const blockId = `ch${String(chapterId).padStart(3, '0')}-b${String(blockIndex).padStart(4, '0')}`;

    // System Window: + ... +
    if (stripped === '+') {
      const rawLines: string[] = [line];
      const windowLines: string[] = [];
      let windowTitle: string | null = null;
      i++;
      while (i < lines.length) {
        const wLine = lines[i];
        rawLines.push(wLine);
        const wStrip = wLine.trim();
        if (wStrip === '+') {
          i++;
          break;
        }
        if (wStrip.startsWith('[') && wStrip.endsWith(']') && windowTitle === null) {
          windowTitle = wStrip;
        } else {
          windowLines.push(wStrip);
        }
        i++;
      }
      const rawText = rawLines.join('\n');
      const textContent = windowLines.join('\n');
      totalWords += textContent.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'system_window',
        raw: rawText,
        text: textContent,
        annotations: {
          type: 'system_window',
          title: windowTitle,
          windowLines,
        },
      });
      continue;
    }

    // Generic Box: ++ ... ++
    if (stripped === '++') {
      const rawLines: string[] = [line];
      const boxLines: string[] = [];
      i++;
      while (i < lines.length) {
        const bLine = lines[i];
        rawLines.push(bLine);
        const bStrip = bLine.trim();
        if (bStrip === '++') {
          i++;
          break;
        }
        boxLines.push(bStrip);
        i++;
      }
      const rawText = rawLines.join('\n');
      const textContent = boxLines.join('\n');
      totalWords += textContent.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'generic_box',
        raw: rawText,
        text: textContent,
        annotations: {
          type: 'generic_box',
          windowLines: boxLines,
        },
      });
      continue;
    }

    // System Message: <!>
    if (stripped.startsWith('<!>')) {
      const content = stripped.slice(3).trim();
      totalWords += content.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'system_message',
        raw: line,
        text: content,
        annotations: {
          type: 'system_message',
        },
      });
      i++;
      continue;
    }

    // Constellation Speech: <@>
    if (stripped.startsWith('<@>')) {
      const content = stripped.slice(3).trim();
      totalWords += content.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'constellation',
        raw: line,
        text: content,
        annotations: {
          type: 'constellation',
        },
      });
      i++;
      continue;
    }

    // Outer God Speech: <#>
    if (stripped.startsWith('<#>')) {
      const content = stripped.slice(3).trim();
      totalWords += content.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'outer_god',
        raw: line,
        text: content,
        annotations: {
          type: 'outer_god',
        },
      });
      i++;
      continue;
    }

    // Quote: <&>
    if (stripped.startsWith('<&>')) {
      let content = stripped.slice(3).trim();
      let quoteSource: string | null = null;
      if (content.includes('<br>')) {
        const parts = content.split('<br>');
        content = parts[0].trim();
        quoteSource = parts[1].trim();
      }
      totalWords += content.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'quote',
        raw: line,
        text: content,
        annotations: {
          type: 'quote',
          quoteSource,
        },
      });
      i++;
      continue;
    }

    // Notice / Translator Note: <?>
    if (stripped.startsWith('<?>')) {
      const content = stripped.slice(3).trim();
      totalWords += content.split(/\s+/).filter(Boolean).length;
      blocks.push({
        id: blockId,
        type: 'notice',
        raw: line,
        text: content,
        annotations: {
          type: 'notice',
        },
      });
      i++;
      continue;
    }

    // Illustration: <img>
    if (stripped.startsWith('<img>')) {
      const matches = Array.from(stripped.matchAll(/\[(.*?)\]/g)).map((m) => m[1]);
      const imgFile = matches[0] || '';
      const imgAlt = matches[1] || '';
      blocks.push({
        id: blockId,
        type: 'illustration',
        raw: line,
        text: '',
        annotations: {
          type: 'illustration',
          image: {
            src: imgFile,
            caption: imgAlt,
          },
        },
      });
      i++;
      continue;
    }

    // Section Break: ***
    if (stripped === '***') {
      blocks.push({
        id: blockId,
        type: 'divider',
        raw: line,
        text: '***',
        annotations: {
          type: 'divider',
        },
      });
      i++;
      continue;
    }

    // Dialogue or Narration
    let speaker: string | null = null;
    let speakerConfidence = 0.0;
    let bType: NovelBlockType = 'narration';

    if (
      (stripped.startsWith('"') && stripped.endsWith('"')) ||
      (stripped.startsWith('“') && stripped.endsWith('”'))
    ) {
      bType = 'dialogue';
    } else if (stripped.startsWith('"') || stripped.startsWith('“')) {
      bType = 'dialogue';
    } else if (stripped.startsWith('–') || stripped.startsWith('-')) {
      const chatMatch = stripped.match(/^[–\-]([A-Za-z0-9_\s]+):\s*(.*)$/);
      if (chatMatch) {
        speaker = chatMatch[1].trim();
        speakerConfidence = 1.0;
        bType = 'dialogue';
      }
    }

    totalWords += stripped.split(/\s+/).filter(Boolean).length;

    blocks.push({
      id: blockId,
      type: bType,
      raw: line,
      text: stripped,
      annotations: {
        type: bType,
        speaker,
        speakerConfidence,
      },
    });
    i++;
  }

  meta.totalBlocks = blocks.length;
  meta.wordCount = totalWords;
  meta.readingTimeMinutes = Math.max(1, Math.ceil(totalWords / 220));

  return {
    meta,
    blocks,
  };
}
