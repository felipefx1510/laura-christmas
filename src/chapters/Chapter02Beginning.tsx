import React from 'react';
import { motion } from 'framer-motion';
import { getMemoryById } from '../data/memories';
import { storyConfig } from '../data/storyConfig';
import { timelineMilestones } from '../data/timeline';
import { CinematicMedia } from '../components/ui/CinematicMedia';
import type { MemoryItem } from '../types/retrospective';
import { formatLongDate } from '../utils/dates';

interface Chapter02BeginningProps {
  onOpenLightbox: (items: MemoryItem[], index: number) => void;
}

export const Chapter02Beginning: React.FC<Chapter02BeginningProps> = ({ onOpenLightbox }) => {
  const firstPhoto = getMemoryById(storyConfig.beginning.firstPhotoId);
  const firstTogether = getMemoryById(storyConfig.beginning.firstTogetherPhotoId);
  const introPair = [firstPhoto, firstTogether].filter((m): m is MemoryItem => Boolean(m));

  return (
    <div className="h-full w-full overflow-y-auto editorial-scroll px-5 sm:px-8 lg:px-14 py-6 sm:py-10">
      <div className="max-w-5xl mx-auto pb-8">
        {/* Abertura do capítulo */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
            {storyConfig.beginning.eyebrow}
          </p>
          <h2 className="mt-3 font-serif font-medium text-4xl sm:text-5xl lg:text-6xl tracking-[-0.015em] text-ivory-100">
            {storyConfig.beginning.dateLabel}
          </h2>
          <p className="mt-5 font-serif text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed text-ivory-100/90">
            {storyConfig.beginning.introBeforeQuote}
            <span className="italic text-champagne-300 font-semibold tracking-wide">
              {storyConfig.beginning.highlightQuote}
            </span>
            {storyConfig.beginning.introAfterQuote}
          </p>
        </motion.div>

        {/* Primeiros registros fotográficos com efeito de revelação */}
        {introPair.length > 0 && (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {introPair.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + idx * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group"
              >
                <div className="rounded-2xl overflow-hidden photo-frame aspect-[4/3] bg-cinema-900">
                  <CinematicMedia
                    item={photo}
                    onClick={() => onOpenLightbox(introPair, idx)}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.03] object-top"
                  />
                </div>
                {photo.date && (
                  <figcaption className="mt-3 flex items-center justify-between text-xs tracking-[0.16em] uppercase text-ivory-300/80 px-1">
                    <span>{formatLongDate(photo.date)}</span>
                    <span className="text-champagne-400/80">
                      {idx === 0 ? 'Primeira foto que ela enviou' : 'Primeira foto juntos'}
                    </span>
                  </figcaption>
                )}
              </motion.figure>
            ))}
          </div>
        )}

        {/* Linha do tempo vertical editorial */}
        <div className="mt-14 sm:mt-16 max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/85">
              Linha do tempo
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-champagne-400/35 to-transparent" />
          </div>

          <ol className="relative border-l border-ivory-100/12 ml-2.5 sm:ml-3 space-y-9">
            {timelineMilestones.map((milestone, index) => {
              const linkedMedia = (milestone.photoIds ?? [])
                .map((id) => getMemoryById(id))
                .filter((m): m is MemoryItem => Boolean(m));

              return (
                <motion.li
                  key={milestone.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25) }}
                  className="pl-6 sm:pl-8 relative"
                >
                  <span
                    className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-champagne-400 ring-4 ring-cinema-950 shadow-[0_0_12px_rgba(216,185,137,0.65)]"
                    aria-hidden="true"
                  />

                  <p className="text-[11px] tracking-[0.22em] uppercase text-champagne-400/85">
                    {milestone.displayDate}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl sm:text-[1.7rem] text-ivory-100 leading-snug">
                    {milestone.title}
                  </h3>

                  {milestone.highlightQuote && (
                    <p className="mt-2 inline-block rounded-lg border border-wine-500/30 bg-wine-900/25 px-3 py-1 font-serif italic text-lg text-champagne-300">
                      {milestone.highlightQuote}
                    </p>
                  )}

                  {milestone.description && (
                    <p className="mt-2 text-sm text-ivory-300/85 leading-relaxed max-w-xl">
                      {milestone.description}
                    </p>
                  )}

                  {linkedMedia.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      {linkedMedia.map((media, mIdx) => (
                        <button
                          key={media.id}
                          type="button"
                          onClick={() => onOpenLightbox(linkedMedia, mIdx)}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-ivory-100/12 hover:border-champagne-400/50 transition-all hover:scale-[1.04] bg-cinema-900"
                          aria-label={`Abrir registro de ${milestone.displayDate}`}
                        >
                          <CinematicMedia
                            item={media}
                            compact
                            className="w-full h-full"
                            imgClassName="object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
};
