import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getMemoryById } from '../data/memories';
import { storyConfig } from '../data/storyConfig';
import { CinematicMedia } from '../components/ui/CinematicMedia';
import { formatShortDate } from '../utils/dates';

interface Chapter01OpeningProps {
  onStart: () => void;
}

export const Chapter01Opening: React.FC<Chapter01OpeningProps> = ({ onStart }) => {
  const hero = getMemoryById(storyConfig.opening.heroPhotoId);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 10 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative h-full w-full overflow-y-auto editorial-scroll flex items-center justify-center px-5 sm:px-8 lg:px-14 py-6"
    >
      {/* Brilho ambiente quente atrás da fotografia */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 68% 46%, rgba(107, 29, 47, 0.30), transparent 72%), radial-gradient(ellipse 40% 35% at 22% 70%, rgba(216, 185, 137, 0.10), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
        {/* Coluna textual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
        >
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs tracking-[0.28em] uppercase text-champagne-400/90">
            <span className="h-px w-8 bg-champagne-400/50 hidden sm:inline-block" />
            {storyConfig.opening.eyebrow}
          </p>

          <h1 className="mt-4 sm:mt-6 font-serif font-medium text-5xl sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-[-0.02em] text-ivory-100">
            {storyConfig.opening.title}
          </h1>

          <p className="mt-4 sm:mt-6 font-serif italic text-xl sm:text-2xl text-ivory-300/90 max-w-md mx-auto lg:mx-0">
            {storyConfig.opening.subtitle}
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center gap-3 rounded-full bg-ivory-100 text-cinema-950 px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-champagne-300 transition-colors duration-300 shadow-[0_12px_40px_-10px_rgba(216,185,137,0.45)]"
            >
              <span>{storyConfig.opening.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Fotografia de destaque em moldura editorial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2"
        >
          {hero && (
            <motion.figure
              animate={{ x: parallax.x, y: parallax.y }}
              transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }}
              className="opening-compact-photo relative w-[220px] sm:w-[300px] lg:w-[400px] sm:max-w-[350px] lg:max-w-[400px]"
            >
              {/* Moldura dourada deslocada sutilmente */}
              <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-[1.5rem] border border-champagne-400/20 pointer-events-none translate-x-2 translate-y-2" />

              <div className="relative rounded-[1.25rem] overflow-hidden photo-frame aspect-[3/4] bg-cinema-900">
                <CinematicMedia
                  item={hero}
                  priority
                  className="w-full h-full"
                  imgClassName="object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema-950/70 via-transparent to-transparent" />
                {hero.date && (
                  <figcaption className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] uppercase text-ivory-100/85">
                    <span>{formatShortDate(hero.date)}</span>
                    {hero.type === 'photo' && hero.time && (
                      <span className="text-champagne-300/90">{hero.time}</span>
                    )}
                  </figcaption>
                )}
              </div>
            </motion.figure>
          )}
        </motion.div>
      </div>
    </div>
  );
};
