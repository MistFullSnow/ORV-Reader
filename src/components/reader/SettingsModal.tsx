'use client';

import React from 'react';
import { ReaderSettings, ReadingTheme, FontFamilyChoice, ReadingMode, AnimationLevel } from '@/types/novel';
import { X, Sliders, Type, Palette, Sparkles, Maximize2, Minimize2, Eye } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const THEMES: { id: ReadingTheme; name: string; bg: string; text: string; border: string }[] = [
  { id: 'oled', name: 'OLED Black', bg: 'bg-black', text: 'text-slate-100', border: 'border-slate-800' },
  { id: 'starstream', name: 'Star Stream', bg: 'bg-[#080d1a]', text: 'text-sky-100', border: 'border-sky-800' },
  { id: 'midnight', name: 'Midnight', bg: 'bg-[#05060d]', text: 'text-slate-200', border: 'border-indigo-900' },
  { id: 'sepia', name: 'Dark Sepia', bg: 'bg-[#181411]', text: 'text-[#e6dfd5]', border: 'border-amber-900/50' },
  { id: 'paper', name: 'Paper Light', bg: 'bg-[#f7f3e8]', text: 'text-[#2b2723]', border: 'border-amber-300' },
  { id: 'lavender', name: 'Lavender', bg: 'bg-[#130f1c]', text: 'text-purple-100', border: 'border-purple-900' },
  { id: 'forest', name: 'Forest', bg: 'bg-[#091410]', text: 'text-emerald-100', border: 'border-emerald-900' },
  { id: 'light', name: 'Pure Light', bg: 'bg-white', text: 'text-slate-900', border: 'border-slate-300' },
];

const FONTS: { id: FontFamilyChoice; name: string; class: string }[] = [
  { id: 'serif', name: 'Serif (Classic)', class: 'font-serif' },
  { id: 'sans', name: 'Sans (Modern)', class: 'font-sans' },
  { id: 'mono', name: 'Monospace (Terminal)', class: 'font-mono' },
  { id: 'system-ui', name: 'System UI', class: 'font-sans' },
  { id: 'atkinson', name: 'Hyperlegible', class: 'font-sans' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  isFullscreen,
  onToggleFullscreen,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div
        className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-slate-800 bg-slate-950/95 p-6 text-slate-100 shadow-2xl safe-bottom max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-sky-400" />
            <h2 className="font-semibold text-base sm:text-lg font-sans">Reader Settings</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 text-sm">
          {/* Fullscreen & Immersive Mode */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div>
              <p className="font-medium text-slate-200">Immersive Fullscreen</p>
              <p className="text-xs text-slate-400">Hide browser bars and adapt to notch</p>
            </div>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isFullscreen
                  ? 'bg-sky-500 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isFullscreen ? 'Exit' : 'Enter'}</span>
            </button>
          </div>

          {/* Reading Mode */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
              Reading Experience Mode
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['novel', 'cinematic', 'interactive'] as ReadingMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onUpdateSettings({ readingMode: mode })}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settings.readingMode === mode
                      ? 'border-sky-500 bg-sky-500/20 text-sky-300 font-bold shadow-sm'
                      : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <p className="capitalize text-xs font-semibold">{mode}</p>
                  <p className="text-[10px] opacity-70 mt-0.5">
                    {mode === 'novel' ? 'Minimal Focus' : mode === 'cinematic' ? 'Atmospheric' : 'Rich Hologram'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Selector */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
              Color Palette & Background
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onUpdateSettings({ theme: t.id })}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    settings.theme === t.id
                      ? 'border-sky-400 ring-2 ring-sky-400/40 shadow-md scale-[1.02]'
                      : 'border-slate-800 opacity-80 hover:opacity-100'
                  } ${t.bg}`}
                >
                  <div className={`h-4 w-4 rounded-full border ${t.border}`} />
                  <span className={`text-[11px] font-medium truncate ${t.text}`}>{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-4 pt-2 border-t border-slate-800/80">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Font Family
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {FONTS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onUpdateSettings({ fontFamily: f.id })}
                    className={`px-3 py-2 rounded-xl border text-xs text-left transition-all ${
                      settings.fontFamily === f.id
                        ? 'border-sky-500 bg-sky-500/20 text-sky-300 font-bold'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200'
                    } ${f.class}`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                <span>Font Size</span>
                <span className="font-mono text-sky-400">{settings.fontSize}px</span>
              </div>
              <input
                type="range"
                min="14"
                max="32"
                step="1"
                value={settings.fontSize}
                onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Line Height */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                <span>Line Height</span>
                <span className="font-mono text-sky-400">{settings.lineHeight}x</span>
              </div>
              <input
                type="range"
                min="1.4"
                max="2.4"
                step="0.1"
                value={settings.lineHeight}
                onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Reading Width */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                <span>Content Max Width</span>
                <span className="font-mono text-sky-400">{settings.maxWidth}px</span>
              </div>
              <input
                type="range"
                min="540"
                max="920"
                step="20"
                value={settings.maxWidth}
                onChange={(e) => onUpdateSettings({ maxWidth: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>
          </div>

          {/* Animation & Character Badges */}
          <div className="pt-2 border-t border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-200">Character Avatars / Badges</p>
                <p className="text-xs text-slate-400">Show speaker identifiers for dialogue</p>
              </div>
              <input
                type="checkbox"
                checked={settings.showAvatars}
                onChange={(e) => onUpdateSettings({ showAvatars: e.target.checked })}
                className="w-4 h-4 rounded text-sky-500 bg-slate-800 border-slate-700 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
