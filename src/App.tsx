import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AudioProvider } from './context/AudioContext';
import { storyConfig } from './data/storyConfig';
import type { MemoryItem } from './types/retrospective';
import { LightboxModal } from './components/ui/LightboxModal';
import { MiniAudioPill } from './components/ui/MiniAudioPill';
import { Chapter01Opening } from './chapters/Chapter01Opening';
import { Chapter02Beginning } from './chapters/Chapter02Beginning';
import { Chapter03Moments } from './chapters/Chapter03Moments';
import { Chapter04Soundtrack } from './chapters/Chapter04Soundtrack';
import { Chapter05Numbers } from './chapters/Chapter05Numbers';
import { Chapter06Details } from './chapters/Chapter06Details';
import { Chapter07Finale } from './chapters/Chapter07Finale';

const TOTAL_CHAPTERS = storyConfig.chapters.length;

const chapterVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 44 : -44,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -44 : 44,
    filter: 'blur(6px)',
  }),
};

const RetrospectiveStage: React.FC = () => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxState, setLightboxState] = useState<{
    items: MemoryItem[];
    index: number | null;
  }>({ items: [], index: null });
  const [isEditingFinale, setIsEditingFinale] = useState(false);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TOTAL_CHAPTERS || nextIndex === chapterIndex) return;
      setDirection(nextIndex > chapterIndex ? 1 : -1);
      setChapterIndex(nextIndex);
    },
    [chapterIndex]
  );

  const goNext = useCallback(() => {
    if (chapterIndex < TOTAL_CHAPTERS - 1) goTo(chapterIndex + 1);
  }, [chapterIndex, goTo]);

  const goPrev = useCallback(() => {
    if (chapterIndex > 0) goTo(chapterIndex - 1);
  }, [chapterIndex, goTo]);

  const openLightbox = useCallback((items: MemoryItem[], index: number) => {
    setLightboxState({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  // Navegação por teclado (desabilitada quando lightbox ou editor está aberto)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxState.index !== null || isEditingFinale) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isEditingFinale, lightboxState.index]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('input[type="range"], textarea, button')) {
      touchStart.current = null;
      return;
    }
    const touch = e.touches[0];
    if (touch) {
      touchStart.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || lightboxState.index !== null || isEditingFinale) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activeChapter = storyConfig.chapters[chapterIndex];

  const renderChapter = () => {
    switch (chapterIndex) {
      case 0:
        return <Chapter01Opening onStart={() => goTo(1)} />;
      case 1:
        return <Chapter02Beginning onOpenLightbox={openLightbox} />;
      case 2:
        return <Chapter03Moments onOpenLightbox={openLightbox} />;
      case 3:
        return <Chapter04Soundtrack />;
      case 4:
        return <Chapter05Numbers />;
      case 5:
        return <Chapter06Details />;
      case 6:
        return <Chapter07Finale onRestart={() => goTo(0)} onEditingChange={setIsEditingFinale} />;
      default:
        return null;
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[100dvh] w-full flex flex-col overflow-hidden bg-cinema-950 text-ivory-100"
    >
      {/* Textura cinematográfica sutil */}
      <div className="film-grain" aria-hidden="true" />

      {/* Iluminação de fundo fixa e discreta */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 15% 0%, rgba(107, 29, 47, 0.16), transparent 65%), radial-gradient(ellipse 60% 45% at 88% 100%, rgba(216, 185, 137, 0.08), transparent 68%)',
        }}
        aria-hidden="true"
      />

      {/* Header fixo com barra de progresso segmentada */}
      <header className="relative z-30 shrink-0 px-4 sm:px-8 pt-3 sm:pt-4 pb-2.5 border-b border-ivory-100/5 bg-cinema-950/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto">
          {/* Segmentos de progresso estilo Wrapped */}
          <nav aria-label="Progresso dos capítulos" className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {storyConfig.chapters.map((chapter, idx) => {
              const isPastOrActive = idx <= chapterIndex;
              const isActive = idx === chapterIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Ir para capítulo ${idx + 1}: ${chapter.label}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group py-1.5 focus:outline-none"
                >
                  <span className="block h-[3px] w-full rounded-full bg-ivory-100/14 overflow-hidden">
                    <span
                      className={`block h-full rounded-full transition-all duration-500 ease-out ${
                        isPastOrActive
                          ? isActive
                            ? 'w-full bg-gradient-to-r from-rosewood-400 to-champagne-300'
                            : 'w-full bg-champagne-400/65'
                          : 'w-0 bg-champagne-400/40 group-hover:w-full'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Rótulo do capítulo + mini player persistente */}
          <div className="mt-1.5 flex items-center justify-between gap-3 min-h-[28px]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-[11px] tabular-nums tracking-[0.22em] text-champagne-400/90 shrink-0">
                {String(chapterIndex + 1).padStart(2, '0')} / {String(TOTAL_CHAPTERS).padStart(2, '0')}
              </span>
              <span className="text-ivory-100/20 text-xs" aria-hidden="true">
                ·
              </span>
              <span className="text-xs tracking-[0.16em] uppercase text-ivory-300/85 truncate">
                {activeChapter.label}
              </span>
            </div>

            <MiniAudioPill visible={chapterIndex !== 3} onOpenSoundtrack={() => goTo(3)} />
          </div>
        </div>
      </header>

      {/* Palco do capítulo atual */}
      <main className="relative z-10 flex-1 min-h-0 w-full overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={chapterIndex}
            custom={direction}
            variants={chapterVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {renderChapter()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Dock inferior de navegação */}
      <footer className="relative z-30 shrink-0 px-4 sm:px-8 py-3 border-t border-ivory-100/5 bg-cinema-950/75 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={chapterIndex === 0}
            className="inline-flex items-center gap-2 rounded-full border border-ivory-100/12 px-4 py-2 text-xs tracking-[0.12em] uppercase text-ivory-300 hover:text-ivory-100 hover:border-champagne-400/40 disabled:opacity-30 disabled:pointer-events-none transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          {/* Navegação rápida por pontos discretos no desktop */}
          <div className="hidden md:flex items-center gap-2">
            {storyConfig.chapters.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`text-[10px] tracking-[0.2em] uppercase px-2 py-1 rounded-full transition ${
                  idx === chapterIndex
                    ? 'text-champagne-300'
                    : 'text-ivory-500 hover:text-ivory-300'
                }`}
              >
                {chapter.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={chapterIndex === TOTAL_CHAPTERS - 1}
            className="inline-flex items-center gap-2 rounded-full border border-champagne-400/35 bg-wine-900/30 px-4 sm:px-5 py-2 text-xs tracking-[0.12em] uppercase text-ivory-100 hover:bg-champagne-300 hover:text-cinema-950 hover:border-champagne-300 disabled:opacity-30 disabled:pointer-events-none transition"
          >
            <span>{chapterIndex === 0 ? 'Começar' : 'Próximo'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Visualizador em tela cheia */}
      <LightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={closeLightbox}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AudioProvider>
      <RetrospectiveStage />
    </AudioProvider>
  );
};

export default App;
