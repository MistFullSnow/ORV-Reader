'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { MessageSquare, User, Shield, Flame, BookOpen, Crown, Zap } from 'lucide-react';

interface DialogueBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
  showAvatars: boolean;
}

const CHARACTER_BADGES: Record<
  string,
  { label: string; role: string; border: string; bg: string; text: string; icon: React.ComponentType<{ className?: string }> }
> = {
  'kim dokja': {
    label: 'Kim Dokja',
    role: 'Reader',
    border: 'border-sky-500/50',
    bg: 'bg-sky-950/40',
    text: 'text-sky-300',
    icon: BookOpen,
  },
  'dokja': {
    label: 'Kim Dokja',
    role: 'Reader',
    border: 'border-sky-500/50',
    bg: 'bg-sky-950/40',
    text: 'text-sky-300',
    icon: BookOpen,
  },
  'yoo joonghyuk': {
    label: 'Yoo Joonghyuk',
    role: 'Regressor',
    border: 'border-rose-500/50',
    bg: 'bg-rose-950/40',
    text: 'text-rose-300',
    icon: Crown,
  },
  'han sooyoung': {
    label: 'Han Sooyoung',
    role: 'Writer / Prophet',
    border: 'border-purple-500/50',
    bg: 'bg-purple-950/40',
    text: 'text-purple-300',
    icon: Zap,
  },
  'yoo sangah': {
    label: 'Yoo Sangah',
    role: 'Incarnation',
    border: 'border-emerald-500/50',
    bg: 'bg-emerald-950/40',
    text: 'text-emerald-300',
    icon: User,
  },
  'lee hyunsung': {
    label: 'Lee Hyunsung',
    role: 'Pure Steel Shield',
    border: 'border-slate-500/50',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    icon: Shield,
  },
  'jung heewon': {
    label: 'Jung Heewon',
    role: 'Judge of Apocalypse',
    border: 'border-orange-500/50',
    bg: 'bg-orange-950/40',
    text: 'text-orange-300',
    icon: Flame,
  },
  'bihyung': {
    label: 'Bihyung',
    role: 'Dokkaebi Streamer',
    border: 'border-yellow-500/50',
    bg: 'bg-yellow-950/40',
    text: 'text-yellow-300',
    icon: Crown,
  },
  'tls123': {
    label: 'tls123',
    role: 'Author',
    border: 'border-cyan-500/50',
    bg: 'bg-cyan-950/40',
    text: 'text-cyan-300',
    icon: BookOpen,
  },
};

export const DialogueBlock: React.FC<DialogueBlockProps> = ({ block, readingMode, showAvatars }) => {
  const speaker = block.annotations.speaker;
  const isChat = block.text.startsWith('–') || block.text.startsWith('-');

  const characterKey = speaker ? speaker.toLowerCase().trim() : '';
  const badgeConfig = CHARACTER_BADGES[characterKey] || (speaker ? {
    label: speaker,
    role: 'Character',
    border: 'border-slate-700',
    bg: 'bg-slate-900/50',
    text: 'text-slate-300',
    icon: User,
  } : null);

  // 1. Interactive Mode: Rich Character Tagging & Dialogue Box
  if (readingMode === 'interactive' && badgeConfig && showAvatars) {
    const IconComp = badgeConfig.icon;
    return (
      <div id={block.id} className="my-4 select-text">
        <div className={`rounded-xl border ${badgeConfig.border} ${badgeConfig.bg} p-3.5 shadow-sm transition-all duration-200`}>
          <div className="flex items-center gap-1.5 mb-1.5 text-[11px] font-mono font-semibold select-none">
            <IconComp className={`w-3.5 h-3.5 ${badgeConfig.text}`} />
            <span className={badgeConfig.text}>{badgeConfig.label}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 font-normal text-[10px] uppercase tracking-wider">
              {badgeConfig.role}
            </span>
          </div>
          <p className="leading-relaxed font-reader tracking-normal text-slate-100 font-normal text-base sm:text-[17px]">
            {block.text}
          </p>
        </div>
      </div>
    );
  }

  // 2. Cinematic & Novel Mode: Preserved Clean Dialogue (100% Unchanged)
  return (
    <div
      id={block.id}
      className={`my-3.5 transition-all duration-200 select-text ${
        isChat && readingMode === 'cinematic'
          ? 'my-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3'
          : ''
      }`}
    >
      <p className="leading-relaxed font-reader tracking-normal text-slate-100/95 font-normal">
        {block.text}
      </p>
    </div>
  );
};
