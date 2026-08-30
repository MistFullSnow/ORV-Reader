'use client';

import React from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { SystemMessageBlock } from '@/components/blocks/SystemMessageBlock';
import { SystemWindowBlock } from '@/components/blocks/SystemWindowBlock';
import { ConstellationBlock } from '@/components/blocks/ConstellationBlock';
import { OuterGodBlock } from '@/components/blocks/OuterGodBlock';
import { QuoteBlock } from '@/components/blocks/QuoteBlock';
import { NoticeBlock } from '@/components/blocks/NoticeBlock';
import { IllustrationBlock } from '@/components/blocks/IllustrationBlock';
import { DividerBlock } from '@/components/blocks/DividerBlock';
import { GenericBoxBlock } from '@/components/blocks/GenericBoxBlock';
import { DialogueBlock } from '@/components/blocks/DialogueBlock';
import { NarrationBlock } from '@/components/blocks/NarrationBlock';

interface BlockRendererProps {
  block: NovelBlock;
  readingMode: ReadingMode;
  showAvatars: boolean;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({
  block,
  readingMode,
  showAvatars,
}) => {
  switch (block.type) {
    case 'system_message':
      return <SystemMessageBlock block={block} readingMode={readingMode} />;
    case 'system_window':
      return <SystemWindowBlock block={block} readingMode={readingMode} />;
    case 'constellation':
      return <ConstellationBlock block={block} readingMode={readingMode} />;
    case 'outer_god':
      return <OuterGodBlock block={block} readingMode={readingMode} />;
    case 'quote':
      return <QuoteBlock block={block} readingMode={readingMode} />;
    case 'notice':
      return <NoticeBlock block={block} readingMode={readingMode} />;
    case 'illustration':
      return <IllustrationBlock block={block} readingMode={readingMode} />;
    case 'divider':
      return <DividerBlock block={block} readingMode={readingMode} />;
    case 'generic_box':
      return <GenericBoxBlock block={block} readingMode={readingMode} />;
    case 'dialogue':
      return (
        <DialogueBlock
          block={block}
          readingMode={readingMode}
          showAvatars={showAvatars}
        />
      );
    case 'narration':
    default:
      return <NarrationBlock block={block} readingMode={readingMode} />;
  }
};
