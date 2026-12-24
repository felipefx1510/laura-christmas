import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryItem } from '../../types/retrospective';
import { formatLongDate } from '../../utils/dates';

interface LightboxModalProps {
  items: MemoryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização em tela cheia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cinema-950/95 backdrop-blur-xl px-4 py-6"
        >
          {/* Barra superior */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 inset-x-0 flex items-center justify-between px-4 sm:px-8 py-4 z-10"
          >
            <span className="text-xs tracking-[0.22em] uppercase text-ivory-300/80">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização"
              className="w-10 h-10 rounded-full border border-ivory-100/15 bg-cinema-900/80 text-ivory-100 hover:border-champagne-400/50 hover:text-champagne-300 transition flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Botão anterior */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Registro anterior"
              className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-ivory-100/15 bg-cinema-900/70 text-ivory-100 hover:border-champagne-400/50 hover:text-champagne-300 transition items-center justify-center z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Conteúdo central */}
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center max-w-5xl max-h-[82dvh] w-full"
          >
            {activeItem.type === 'video' ? (
              <video
                src={activeItem.src}
                poster={activeItem.poster}
                controls
                playsInline
                className="max-h-[70dvh] max-w-full rounded-xl photo-frame"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72dvh] max-w-full w-auto h-auto object-contain rounded-xl photo-frame"
              />
            )}

            {/* Metadados somente quando existirem */}
            {(activeItem.date ||
              (activeItem.type === 'photo' && activeItem.caption) ||
              (activeItem.type === 'video' && activeItem.description)) && (
              <div className="mt-4 text-center max-w-xl px-2">
                {activeItem.date && (
                  <p className="text-xs tracking-[0.2em] uppercase text-champagne-400/90">
                    {formatLongDate(activeItem.date)}
                    {activeItem.type === 'photo' && activeItem.time ? ` · ${activeItem.time}` : ''}
                  </p>
                )}
                {activeItem.type === 'photo' && activeItem.caption && (
                  <p className="mt-1.5 font-serif text-lg sm:text-xl italic text-ivory-100/95">
                    {activeItem.caption}
                  </p>
                )}
                {activeItem.type === 'video' && activeItem.description && (
                  <p className="mt-1.5 font-serif text-lg sm:text-xl italic text-ivory-100/95">
                    {activeItem.description}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Botão próximo */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex + 1) % items.length);
              }}
              aria-label="Próximo registro"
              className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-ivory-100/15 bg-cinema-900/70 text-ivory-100 hover:border-champagne-400/50 hover:text-champagne-300 transition items-center justify-center z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
