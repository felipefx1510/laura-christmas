import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { getMemoryById } from '../data/memories';
import { storyConfig } from '../data/storyConfig';
import { CinematicMedia } from '../components/ui/CinematicMedia';
import { formatLongDate } from '../utils/dates';
import { songs } from '../data/songs';
import { useAudio } from '../context/useAudio';

const legacyDefaultMessage =
  'Se eu pudesse guardar tudo novamente, escolheria viver cada momento mais uma vez.';
const FINALE_SONG_ID = 'song-12';
const FINALE_SONG_START_TIME = 159;

interface Chapter07FinaleProps {
  onRestart: () => void;
}

export const Chapter07Finale: React.FC<Chapter07FinaleProps> = ({ onRestart }) => {
  const featured = getMemoryById(storyConfig.finale.featuredMediaId);
  const { transitionTo } = useAudio();
  const transitionRequestedRef = useRef(false);
  const [message] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(storyConfig.finale.storageKey);
      return saved && saved.trim().length > 0 && saved !== legacyDefaultMessage
        ? saved
        : storyConfig.finale.defaultMessage;
    } catch {
      return storyConfig.finale.defaultMessage;
    }
  });

  useEffect(() => {
    if (transitionRequestedRef.current) return;
    transitionRequestedRef.current = true;
    const finaleSong = songs.find((song) => song.id === FINALE_SONG_ID);
    if (finaleSong) transitionTo(finaleSong, FINALE_SONG_START_TIME);
  }, [transitionTo]);

  return (
    <div className="relative h-full w-full overflow-y-auto editorial-scroll flex items-center justify-center px-5 sm:px-8 lg:px-14 py-6">
      <div
        className="pointer-events-none fixed inset-0 opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 42%, rgba(107, 29, 47, 0.28), transparent 72%), radial-gradient(ellipse 40% 35% at 50% 82%, rgba(216, 185, 137, 0.12), transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto pb-4">
        {/* Mídia especial em destaque */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          {featured && (
            <figure className="relative w-full max-w-[300px] sm:max-w-[360px]">
              <div className="absolute -inset-3 rounded-[1.6rem] border border-champagne-400/20 pointer-events-none -translate-x-1.5 translate-y-1.5" />
              <div className="relative rounded-[1.25rem] overflow-hidden photo-frame aspect-[4/3] lg:aspect-[4/5] bg-cinema-900">
                <CinematicMedia
                  item={featured}
                  className="w-full h-full"
                  imgClassName="object-top"
                />
                {featured.date && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cinema-950/80 via-cinema-950/20 to-transparent px-4 py-3.5 text-[11px] tracking-[0.2em] uppercase text-ivory-100/85 flex items-center justify-between">
                    <span>{formatLongDate(featured.date)}</span>
                    {featured.type === 'photo' && featured.time && (
                      <span className="text-champagne-300/90">{featured.time}</span>
                    )}
                  </figcaption>
                )}
              </div>
            </figure>
          )}
        </motion.div>

        {/* Mensagem final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
            {storyConfig.finale.eyebrow}
          </p>

          <div className="mt-5">
            <blockquote className="font-serif italic text-lg sm:text-xl lg:text-2xl leading-snug text-ivory-100 whitespace-pre-line">
              “{message}”
            </blockquote>
          </div>

          <div className="mt-8 pt-6 border-t border-ivory-100/12">
            <p className="font-serif text-xl sm:text-2xl text-champagne-300">
              {storyConfig.finale.closingLine}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-2 rounded-full border border-ivory-100/20 bg-cinema-900/70 px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-ivory-100 hover:border-champagne-400/50 hover:text-champagne-300 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{storyConfig.finale.replayLabel}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
