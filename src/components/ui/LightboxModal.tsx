import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryItem } from '../../types/retrospective';
import { formatLongDate } from '../../utils/dates';
import { useAudio } from '../../context/useAudio';
import { songs } from '../../data/songs';

const VIDEO_WITH_SOUNDTRACK_ID = 'video-01';
const VIDEO_WITH_DUCKED_MUSIC_ID = 'video-02';
const VIDEO_SOUNDTRACK_ID = 'song-02';
const VIDEO_SOUNDTRACK_START_TIME = 9;
const DUCKED_MUSIC_MULTIPLIER = 0.3;
const MUSIC_FADE_DURATION_MS = 700;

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
  const pausedBgMusicRef = useRef(false);
  const videoSoundtrackRef = useRef<HTMLAudioElement | null>(null);
  const { isPlaying, isMuted, volume, fadeVolumeTo, pause, resume } = useAudio();
  const isPlayingRef = useRef(isPlaying);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const isSeparateSoundtrack = isOpen && activeItem?.id === VIDEO_WITH_SOUNDTRACK_ID;
  const isDuckedVideo = isOpen && activeItem?.id === VIDEO_WITH_DUCKED_MUSIC_ID;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const audio = videoSoundtrackRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [isMuted, volume]);

  const handleVideoPlay = () => {
    if (
      activeItem?.type === 'video' &&
      activeItem.id !== VIDEO_WITH_DUCKED_MUSIC_ID &&
      activeItem.hasAudio !== false &&
      isPlaying
    ) {
      pause();
      pausedBgMusicRef.current = true;
    }
  };

  useEffect(() => {
    if (isSeparateSoundtrack) return;

    fadeVolumeTo(
      isDuckedVideo ? DUCKED_MUSIC_MULTIPLIER : 1,
      MUSIC_FADE_DURATION_MS
    );

    if (
      !isOpen ||
      !activeItem ||
      activeItem.type !== 'video' ||
      activeItem.hasAudio === false
    ) {
      if (pausedBgMusicRef.current) {
        pausedBgMusicRef.current = false;
        resume();
      }
    }
  }, [isOpen, activeItem, isDuckedVideo, isSeparateSoundtrack, fadeVolumeTo, resume]);

  useEffect(() => {
    if (!isSeparateSoundtrack) return;

    const audio = videoSoundtrackRef.current;
    const song = songs.find((item) => item.id === VIDEO_SOUNDTRACK_ID);
    if (!audio || !song?.audioSrc) return;

    if (isPlayingRef.current) {
      pausedBgMusicRef.current = true;
      pause();
    }

    let cancelled = false;
    let started = false;
    const startPlayback = () => {
      if (cancelled || started) return;
      started = true;
      audio.removeEventListener('loadedmetadata', startPlayback);
      audio.currentTime = VIDEO_SOUNDTRACK_START_TIME;
      audio.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        console.error('Não foi possível reproduzir a trilha do vídeo.', error);
      });
    };
    const handleAudioError = () => {
      console.error('Não foi possível carregar a trilha do vídeo.', audio.error);
    };

    audio.volume = volume;
    audio.muted = isMuted;
    audio.addEventListener('loadedmetadata', startPlayback);
    audio.addEventListener('error', handleAudioError);
    audio.src = song.audioSrc;
    audio.load();
    if (audio.readyState >= 1) startPlayback();

    return () => {
      cancelled = true;
      audio.pause();
      audio.removeEventListener('loadedmetadata', startPlayback);
      audio.removeEventListener('error', handleAudioError);
    };
  }, [isSeparateSoundtrack, pause]);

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
          <audio ref={videoSoundtrackRef} preload="auto" className="hidden" />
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
              <div data-audio-control className="flex justify-center">
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  loop={activeItem.hasAudio === false}
                  onPlay={handleVideoPlay}
                  className="max-h-[70dvh] max-w-full rounded-xl photo-frame"
                />
              </div>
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
                    {activeItem.time ? ` · ${activeItem.time}` : ''}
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
