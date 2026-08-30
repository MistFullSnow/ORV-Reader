export type NovelBlockType =
  | 'narration'
  | 'dialogue'
  | 'system_message'
  | 'system_window'
  | 'generic_box'
  | 'constellation'
  | 'outer_god'
  | 'quote'
  | 'notice'
  | 'illustration'
  | 'divider';

export interface NovelBlock {
  id: string; // e.g. "ch001-b0001"
  type: NovelBlockType;
  raw: string; // The exact raw source line from authoritative corpus
  text: string; // Clean text for screen-readers and visual rendering
  annotations: {
    type: NovelBlockType;
    speaker?: string | null; // e.g. "Kim Dokja", "tls123", "Han Sooyoung", etc.
    speakerConfidence?: number; // 1.0 deterministic, <1.0 inference
    title?: string | null; // for system_window title header e.g. "[Three Ways to Survive...]"
    windowLines?: string[]; // for multi-line status window contents
    image?: {
      src: string;
      caption?: string;
      canonical?: boolean;
    } | null;
    quoteSource?: string | null; // author or speaker credit inside a quote
    noteIndex?: number | null;
    tags?: string[];
  };
}

export interface ChapterMetadata {
  id: string; // "1", "2", etc.
  index: number; // 1-indexed (1..551)
  slug: string; // "ch_1", "ch_2", etc.
  title: string; // "Ch 1: Prologue - Three Ways to Survive in a Ruined World."
  storyType: 'orv' | 'side' | 'cont';
  cover?: {
    src: string;
    caption: string;
  } | null;
  prevChapter?: { id: string; title: string; slug: string } | null;
  nextChapter?: { id: string; title: string; slug: string } | null;
  totalBlocks: number;
  wordCount?: number;
  readingTimeMinutes?: number;
}

export interface ChapterDocument {
  meta: ChapterMetadata;
  blocks: NovelBlock[];
}

export type ReadingMode = 'novel' | 'cinematic' | 'interactive';

export type ReadingTheme =
  | 'starstream'
  | 'midnight'
  | 'oled'
  | 'sepia'
  | 'paper'
  | 'lavender'
  | 'forest'
  | 'light';

export type FontFamilyChoice =
  | 'sans'
  | 'serif'
  | 'mono'
  | 'system-ui'
  | 'atkinson'
  | 'lora';

export type AnimationLevel = 'full' | 'subtle' | 'none';

export interface ReaderSettings {
  theme: ReadingTheme;
  fontFamily: FontFamilyChoice;
  fontSize: number; // px, default 18
  lineHeight: number; // multiplier, default 1.8
  paragraphSpacing: number; // rem, default 1.2
  maxWidth: number; // px, default 760
  readingMode: ReadingMode;
  animationLevel: AnimationLevel;
  soundFxEnabled: boolean;
  showAvatars: boolean;
  autoScrollSpeed: number; // 0 = off, 1-5 = speed
  fullscreen: boolean;
}

export interface Bookmark {
  chapterId: string;
  chapterTitle: string;
  blockId: string;
  excerpt: string;
  createdAt: number;
}

export interface ReadingState {
  lastReadChapterId: string;
  lastReadStoryType: 'orv' | 'side' | 'cont';
  scrollPositions: Record<string, number>; // chapterId -> scroll percentage (0..100)
  bookmarks: Bookmark[];
  settings: ReaderSettings;
}
