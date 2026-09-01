'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ChapterDocument, ReaderSettings, ReadingTheme, Bookmark } from '@/types/novel';
import { ChapterSummary } from '@/lib/chapters';
import { BlockRenderer } from './BlockRenderer';
import { ReaderHeader } from './ReaderHeader';
import { ReaderToolbar } from './ReaderToolbar';
import { ChapterDrawer } from './ChapterDrawer';
import { SettingsModal } from './SettingsModal';
import { StarStreamBackground } from '@/components/cinematic/StarStreamBackground';
import { StarStreamChannelHUD } from '@/components/interactive/StarStreamChannelHUD';
import { PWAInstallBanner } from '@/components/pwa/PWAInstallBanner';
import {
  getStoredState,
  saveStoredState,
  updateLastRead,
  saveScrollPosition,
  toggleBookmark,
  DEFAULT_SETTINGS,
} from '@/lib/storage';
import { ChevronLeft, ChevronRight, BookOpen, ArrowUp } from 'lucide-react';
import Link from 'next/link';

interface ReaderViewProps {
  chapterDoc: ChapterDocument;
  allChapters: ChapterSummary[];
}

const THEME_CLASSES: Record<ReadingTheme, string> = {
  oled: 'theme-oled bg-black text-slate-100',
  starstream: 'theme-starstream bg-[#060a14] text-slate-100',
  midnight: 'theme-midnight bg-[#04050a] text-slate-200',
  sepia: 'theme-sepia bg-[#16120e] text-[#ded6ca]',
  paper: 'theme-paper bg-[#f7f3e8] text-[#221f1d]',
  lavender: 'theme-lavender bg-[#100c19] text-purple-100',
  forest: 'theme-forest bg-[#07110d] text-emerald-100',
  light: 'theme-light bg-[#ffffff] text-slate-900',
};

const FONT_CLASSES: Record<string, string> = {
  serif: 'font-serif',
  sans: 'font-sans',
  mono: 'font-mono',
  'system-ui': 'font-sans',
  atkinson: 'font-sans',
};

export const ReaderView: React.FC<ReaderViewProps> = ({ chapterDoc, allChapters }) => {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_SETTINGS);
  const [hudVisible, setHudVisible] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const lastScrollY = useRef(0);

  // Initialize stored state
  useEffect(() => {
    const stored = getStoredState();
    setSettings(stored.settings);
    setBookmarks(stored.bookmarks);
    setMounted(true);

    // Save as last read
    updateLastRead(chapterDoc.meta.id, chapterDoc.meta.storyType);

    // Restore scroll position
    const savedPercentage = stored.scrollPositions[chapterDoc.meta.id];
    if (savedPercentage && savedPercentage > 0) {
      setTimeout(() => {
        const targetY = (document.documentElement.scrollHeight - window.innerHeight) * (savedPercentage / 100);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }, 300);
    }
  }, [chapterDoc.meta.id, chapterDoc.meta.storyType]);

  // Fullscreen state listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Scroll listener for progress & auto HUD hiding
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (totalHeight > 0) {
        const progress = (currentScrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
        saveScrollPosition(chapterDoc.meta.id, progress);
      }

      // Auto-hide HUD on scroll down, show on scroll up
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current + 15) {
          setHudVisible(false);
        } else if (currentScrollY < lastScrollY.current - 20) {
          setHudVisible(true);
        }
      } else {
        setHudVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapterDoc.meta.id]);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (drawerOpen || settingsOpen) return;
      if (e.key === 'ArrowLeft' && chapterDoc.meta.prevChapter) {
        window.location.href = `/read/${chapterDoc.meta.prevChapter.id}`;
      } else if (e.key === 'ArrowRight' && chapterDoc.meta.nextChapter) {
        window.location.href = `/read/${chapterDoc.meta.nextChapter.id}`;
      } else if (e.key === 'm' || e.key === 'M') {
        setDrawerOpen((prev) => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        setSettingsOpen((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [chapterDoc.meta, drawerOpen, settingsOpen]);

  // Touch swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Detect horizontal swipe if deltaX is significant and deltaY is small
    if (Math.abs(deltaX) > 100 && Math.abs(deltaY) < 60) {
      if (deltaX < 0 && chapterDoc.meta.nextChapter) {
        // Swipe Left -> Next Chapter
        window.location.href = `/read/${chapterDoc.meta.nextChapter.id}`;
      } else if (deltaX > 0 && chapterDoc.meta.prevChapter) {
        // Swipe Right -> Prev Chapter
        window.location.href = `/read/${chapterDoc.meta.prevChapter.id}`;
      }
    }
  };

  const handleContentClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, [role="button"]')) return;
    setHudVisible((prev) => !prev);
  };

  const updateSettings = useCallback((newSettings: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      saveStoredState({ settings: updated });
      return updated;
    });
  }, []);

  const cycleTheme = useCallback(() => {
    const themeList: ReadingTheme[] = [
      'oled',
      'starstream',
      'midnight',
      'sepia',
      'paper',
      'lavender',
      'forest',
      'light',
    ];
    const currentIndex = themeList.indexOf(settings.theme);
    const nextTheme = themeList[(currentIndex + 1) % themeList.length];
    updateSettings({ theme: nextTheme });
  }, [settings.theme, updateSettings]);

  const toggleFullscreen = async () => {
    const docEl = document.documentElement as any;
    const doc = document as any;

    if (!doc.fullscreenElement && !doc.webkitFullscreenElement && !doc.mozFullScreenElement && !doc.msFullscreenElement) {
      try {
        if (docEl.requestFullscreen) {
          await docEl.requestFullscreen({ navigationUI: 'hide' } as any);
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
        } else if (docEl.mozRequestFullScreen) {
          docEl.mozRequestFullScreen();
        } else if (docEl.msRequestFullscreen) {
          docEl.msRequestFullscreen();
        }
      } catch (err) {
        console.error('Failed to enter fullscreen:', err);
      }
    } else {
      if (doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      } else if (doc.mozCancelFullScreen) {
        doc.mozCancelFullScreen();
      } else if (doc.msExitFullscreen) {
        doc.msExitFullscreen();
      }
    }
  };

  const isCurrentBookmarked = useMemo(() => {
    return bookmarks.some((b) => b.chapterId === chapterDoc.meta.id);
  }, [bookmarks, chapterDoc.meta.id]);

  const handleToggleBookmark = () => {
    const excerpt = chapterDoc.blocks[0]?.text?.slice(0, 100) || chapterDoc.meta.title;
    const added = toggleBookmark({
      chapterId: chapterDoc.meta.id,
      chapterTitle: chapterDoc.meta.title,
      blockId: chapterDoc.blocks[0]?.id || '',
      excerpt,
      createdAt: Date.now(),
    });
    setBookmarks(getStoredState().bookmarks);
  };

  const themeClass = THEME_CLASSES[settings.theme] || THEME_CLASSES.starstream;
  const fontClass = FONT_CLASSES[settings.fontFamily] || 'font-serif';

  return (
    <div
      ref={containerRef}
      className={`min-h-screen w-full transition-colors duration-300 ${themeClass} ${fontClass} relative select-text`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleContentClick}
    >
      {/* Background Star Stream Particles for Cinematic Mode (Preserved 100%) */}
      <StarStreamBackground readingMode={settings.readingMode} theme={settings.theme} />

      {/* Interactive Mode Exclusive: Live Dokkaebi Broadcast Stream HUD */}
      {settings.readingMode === 'interactive' && (
        <StarStreamChannelHUD
          soundEnabled={settings.soundFxEnabled}
          onToggleSound={() => updateSettings({ soundFxEnabled: !settings.soundFxEnabled })}
        />
      )}

      {/* Reader Header HUD */}
      <ReaderHeader
        meta={chapterDoc.meta}
        readingProgress={readingProgress}
        visible={hudVisible}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        isBookmarked={isCurrentBookmarked}
        onToggleBookmark={handleToggleBookmark}
      />

      {/* Main Reading Container */}
      <main
        className="mx-auto px-4 sm:px-6 pb-36 transition-all duration-200 safe-bottom relative z-10"
        style={{
          paddingTop: 'calc(max(env(safe-area-inset-top, 0px), 0.75rem) + 4.75rem)',
          maxWidth: `${settings.maxWidth}px`,
          fontSize: `${settings.fontSize}px`,
          lineHeight: `${settings.lineHeight}`,
        }}
      >
        {/* Cover Art if available */}
        {chapterDoc.meta.cover && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 shadow-2xl">
            <img
              src={`/images/${encodeURIComponent(chapterDoc.meta.cover.src)}`}
              alt={chapterDoc.meta.cover.caption || 'Volume Cover'}
              className="w-full max-h-[60vh] object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('website/assets')) {
                  target.src = `/assets/images/${encodeURIComponent(chapterDoc.meta.cover?.src || '')}`;
                }
              }}
            />
          </div>
        )}

        {/* Top Emblem Logo (OD Stigma Emblem) */}
        <div className="flex justify-center mb-6 opacity-90 hover:opacity-100 transition-opacity">
          <img
            src="/od-stigma.webp"
            alt="Star Stream Emblem"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_15px_rgba(56,189,248,0.35)]"
          />
        </div>

        {/* Chapter Title Banner */}
        <header className="mb-10 text-center border-b border-slate-800/60 pb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-100 font-serif leading-tight">
            {chapterDoc.meta.title}
          </h1>
        </header>

        {/* Article Blocks */}
        <article className="space-y-4">
          {chapterDoc.blocks.map((block) => (
            <BlockRenderer
              key={block.id}
              block={block}
              readingMode={settings.readingMode}
              showAvatars={settings.showAvatars}
            />
          ))}
        </article>

        {/* Bottom Chapter Navigation Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          {chapterDoc.meta.prevChapter ? (
            <Link
              href={`/read/${chapterDoc.meta.prevChapter.id}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-200 hover:bg-sky-500/10 hover:border-sky-500/40 hover:text-sky-300 transition-all font-sans text-sm font-semibold shadow-md"
            >
              <ChevronLeft className="w-4 h-4 text-sky-400" />
              <span>Previous Chapter</span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 p-2 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to Top</span>
          </button>

          {chapterDoc.meta.nextChapter ? (
            <Link
              href={`/read/${chapterDoc.meta.nextChapter.id}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-sans text-sm font-bold transition-all shadow-lg hover:shadow-sky-500/25"
            >
              <span>Next Chapter</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href="/"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-sans text-sm font-semibold"
            >
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>Back to Library</span>
            </Link>
          )}
        </footer>
      </main>

      {/* Reader Floating Toolbar HUD */}
      <ReaderToolbar
        meta={chapterDoc.meta}
        visible={hudVisible}
        readingMode={settings.readingMode}
        theme={settings.theme}
        onSetReadingMode={(mode) => updateSettings({ readingMode: mode })}
        onCycleTheme={cycleTheme}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      {/* Chapter Drawer */}
      <ChapterDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentChapterId={chapterDoc.meta.id}
        chapters={allChapters}
        bookmarks={bookmarks}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* PWA Android Install Banner */}
      <PWAInstallBanner />
    </div>
  );
};
