import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { memories } from '../data/memories';
import { storyConfig } from '../data/storyConfig';
import { CinematicMedia } from '../components/ui/CinematicMedia';
import type { MemoryCategory, MemoryItem } from '../types/retrospective';
import { formatShortDate } from '../utils/dates';

interface Chapter03MomentsProps {
  onOpenLightbox: (items: MemoryItem[], index: number) => void;
}

type FilterOption = 'Todos' | MemoryCategory | 'Vídeos';

export const Chapter03Moments: React.FC<Chapter03MomentsProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<FilterOption>('Todos');

  const filteredItems = useMemo(() => {
    if (filter === 'Todos') return memories;
    if (filter === 'Vídeos') return memories.filter((item) => item.type === 'video');
    return memories.filter((item) => item.category === filter);
  }, [filter]);

  const categories: FilterOption[] = ['Todos', 'Nós dois', 'Instantes', 'Vídeos'];

  return (
    <div className="h-full w-full overflow-y-auto editorial-scroll px-4 sm:px-8 lg:px-14 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto pb-8">
        {/* Cabeçalho + filtros */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
              {storyConfig.moments.eyebrow}
            </p>
            <h2 className="mt-2 font-serif font-medium text-4xl sm:text-5xl text-ivory-100 leading-none">
              {storyConfig.moments.title}
            </h2>
            <p className="mt-2.5 text-sm text-ivory-300/80 max-w-lg">
              {storyConfig.moments.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar momentos"
            className="inline-flex items-center gap-1 rounded-full border border-ivory-100/12 bg-cinema-900/70 p-1 self-start sm:self-auto"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs tracking-wide transition-colors ${
                    active ? 'text-cinema-950 font-medium' : 'text-ivory-300 hover:text-ivory-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="moments-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-champagne-300"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Álbum cinematográfico em colunas respeitando a proporção real de cada foto */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const aspectStyle =
              item.width && item.height
                ? { aspectRatio: `${item.width} / ${item.height}` }
                : undefined;

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.04, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden photo-frame bg-cinema-900"
              >
                <button
                  type="button"
                  style={aspectStyle}
                  onClick={() => onOpenLightbox(filteredItems, idx)}
                  aria-label={`Abrir ${item.type === 'video' ? 'vídeo' : 'foto'}${
                    item.date ? ` de ${formatShortDate(item.date)}` : ''
                  }`}
                  className="relative block w-full cursor-zoom-in overflow-hidden text-left"
                >
                  <CinematicMedia
                    item={item}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
                  />

                  {/* Ícone sutil de tela cheia no hover */}
                  <div className="pointer-events-none absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="w-8 h-8 rounded-full bg-cinema-950/75 backdrop-blur-md border border-ivory-100/20 flex items-center justify-center text-ivory-100">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Overlay discreto apenas quando houver data ou legenda */}
                  {(item.date ||
                    (item.type === 'photo' && item.caption) ||
                    (item.type === 'video' && item.description)) && (
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-cinema-950/85 via-cinema-950/35 to-transparent px-4 pb-3.5 pt-10">
                      {item.date && (
                        <p className="text-[10px] tracking-[0.22em] uppercase text-champagne-300/95">
                          {formatShortDate(item.date)}
                          {item.time ? ` · ${item.time}` : ''}
                        </p>
                      )}
                      {item.type === 'photo' && item.caption && (
                        <p className="mt-1 font-serif italic text-base text-ivory-100 leading-snug">
                          {item.caption}
                        </p>
                      )}
                      {item.type === 'video' && item.description && (
                        <p className="mt-1 font-serif italic text-base text-ivory-100 leading-snug">
                          {item.description}
                        </p>
                      )}
                    </figcaption>
                  )}
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </div>
  );
};
