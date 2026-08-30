import { ReaderSettings, ReadingState, Bookmark } from '@/types/novel';

export const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'starstream',
  fontFamily: 'serif',
  fontSize: 18,
  lineHeight: 1.8,
  paragraphSpacing: 1.2,
  maxWidth: 740,
  readingMode: 'cinematic',
  animationLevel: 'full',
  soundFxEnabled: true,
  showAvatars: true,
  autoScrollSpeed: 0,
  fullscreen: false,
};

const STORAGE_KEY = 'orv_interactive_reader_state_v1';

export function getStoredState(): ReadingState {
  if (typeof window === 'undefined') {
    return {
      lastReadChapterId: '1',
      lastReadStoryType: 'orv',
      scrollPositions: {},
      bookmarks: [],
      settings: DEFAULT_SETTINGS,
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Check legacy migration
      const legacyRaw = localStorage.getItem('orv_reader_state');
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return {
          lastReadChapterId: legacy.lastread ? String(parseInt(legacy.lastread, 10) + 1) : '1',
          lastReadStoryType: (legacy.lasttype as 'orv' | 'side' | 'cont') || 'orv',
          scrollPositions: {},
          bookmarks: [],
          settings: {
            ...DEFAULT_SETTINGS,
            theme: (legacy.settings?.theme as any) || 'starstream',
          },
        };
      }
      return {
        lastReadChapterId: '1',
        lastReadStoryType: 'orv',
        scrollPositions: {},
        bookmarks: [],
        settings: DEFAULT_SETTINGS,
      };
    }

    const parsed = JSON.parse(raw);
    return {
      lastReadChapterId: parsed.lastReadChapterId || '1',
      lastReadStoryType: parsed.lastReadStoryType || 'orv',
      scrollPositions: parsed.scrollPositions || {},
      bookmarks: parsed.bookmarks || [],
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
    };
  } catch (e) {
    console.error('Failed to parse reader state from localStorage:', e);
    return {
      lastReadChapterId: '1',
      lastReadStoryType: 'orv',
      scrollPositions: {},
      bookmarks: [],
      settings: DEFAULT_SETTINGS,
    };
  }
}

export function saveStoredState(state: Partial<ReadingState>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredState();
    const merged: ReadingState = {
      ...current,
      ...state,
      settings: {
        ...current.settings,
        ...(state.settings || {}),
      },
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch (e) {
    console.error('Failed to save reader state to localStorage:', e);
  }
}

export function updateLastRead(chapterId: string, storyType: 'orv' | 'side' | 'cont' = 'orv'): void {
  saveStoredState({
    lastReadChapterId: chapterId,
    lastReadStoryType: storyType,
  });
}

export function saveScrollPosition(chapterId: string, percentage: number): void {
  const current = getStoredState();
  current.scrollPositions[chapterId] = Math.round(percentage);
  saveStoredState({ scrollPositions: current.scrollPositions });
}

export function toggleBookmark(bookmark: Bookmark): boolean {
  const current = getStoredState();
  const existsIndex = current.bookmarks.findIndex(
    (b) => b.chapterId === bookmark.chapterId && b.blockId === bookmark.blockId
  );
  if (existsIndex >= 0) {
    current.bookmarks.splice(existsIndex, 1);
    saveStoredState({ bookmarks: current.bookmarks });
    return false; // Removed
  } else {
    current.bookmarks.unshift(bookmark);
    saveStoredState({ bookmarks: current.bookmarks });
    return true; // Added
  }
}
