'use client';

import React, { useState } from 'react';
import { NovelBlock, ReadingMode } from '@/types/novel';
import { Maximize2, X } from 'lucide-react';

interface IllustrationBlockProps {
  block: NovelBlock;
  readingMode: ReadingMode;
}

export const IllustrationBlock: React.FC<IllustrationBlockProps> = ({ block, readingMode }) => {
  const image = block.annotations.image;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!image || !image.src) return null;

  const imageSrc = `/images/${encodeURIComponent(image.src.trim())}`;

  return (
    <>
      <figure
        id={block.id}
        className="my-8 mx-auto w-full max-w-xl text-center select-none"
      >
        <div className="relative group overflow-hidden rounded-2xl bg-slate-950/80 border border-slate-800 shadow-2xl p-1">
          {!hasError ? (
            <img
              src={imageSrc}
              alt={image.caption || 'Novel Illustration'}
              loading="lazy"
              className="w-full max-h-[75vh] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01] cursor-pointer"
              onClick={() => setLightboxOpen(true)}
              onError={(e) => {
                console.warn('Image load error for:', image.src);
                setHasError(true);
              }}
            />
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs font-mono">
              <p>[Illustration: {image.src}]</p>
            </div>
          )}

          {!hasError && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 rounded-xl bg-black/75 px-3 py-1.5 text-xs text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5 backdrop-blur-md hover:bg-black/90 shadow-lg border border-white/10"
              title="Expand Illustration"
            >
              <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Full View</span>
            </button>
          )}
        </div>

        {image.caption && image.caption.trim() && (
          <figcaption className="mt-2.5 px-2 text-xs font-serif text-slate-400 italic">
            {image.caption}
          </figcaption>
        )}
      </figure>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && !hasError && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 rounded-full bg-slate-800/90 p-2.5 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
            aria-label="Close image"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={imageSrc}
            alt={image.caption || 'Full view illustration'}
            className="max-h-[92vh] max-w-[92vw] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
