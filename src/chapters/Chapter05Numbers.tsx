import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Camera, Disc3, Film } from 'lucide-react';
import { memories } from '../data/memories';
import { songs } from '../data/songs';
import { storyConfig } from '../data/storyConfig';
import { computeRetrospectiveStats } from '../utils/stats';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

export const Chapter05Numbers: React.FC = () => {
  const stats = useMemo(
    () =>
      computeRetrospectiveStats(
        memories,
        songs,
        storyConfig.startDate,
        storyConfig.christmasDate
      ),
    []
  );

  const primaryCards = [
    {
      id: 'days',
      value: stats.daysUntilChristmas,
      label: 'Dias de história',
      sub: `${stats.weeksUntilChristmas} semanas · 06 nov → 25 dez 2026`,
      icon: CalendarDays,
      featured: true,
    },
    {
      id: 'photos',
      value: stats.photoCount,
      label: 'Fotografias registradas',
      sub: `${stats.distinctDatedDays} datas distintas confirmadas`,
      icon: Camera,
      featured: false,
    },
    ...(stats.videoCount > 0
      ? [
          {
            id: 'videos',
            value: stats.videoCount,
            label: stats.videoCount === 1 ? 'Vídeo registrado' : 'Vídeos registrados',
            sub: 'Memórias em movimento',
            icon: Film,
            featured: false,
          },
        ]
      : []),
    {
      id: 'songs',
      value: stats.songCount,
      label: 'Músicas na trilha',
      sub: 'Arquivos de áudio disponíveis',
      icon: Disc3,
      featured: false,
    },
  ];

  return (
    <div className="h-full w-full overflow-y-auto editorial-scroll px-5 sm:px-8 lg:px-14 py-6 sm:py-9">
      <div className="max-w-5xl mx-auto pb-8">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
            {storyConfig.numbers.eyebrow}
          </p>
          <h2 className="mt-2 font-serif font-medium text-4xl sm:text-5xl lg:text-6xl text-ivory-100 leading-none">
            {storyConfig.numbers.title}
          </h2>
          <p className="mt-3 text-sm text-ivory-300/80">{storyConfig.numbers.subtitle}</p>
        </div>

        {/* Cartões principais */}
        <div
          className={`grid grid-cols-1 gap-4 sm:gap-5 ${
            primaryCards.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          {primaryCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-3xl border p-6 sm:p-7 overflow-hidden ${
                  card.featured
                    ? 'border-champagne-400/35 bg-gradient-to-br from-wine-900/45 via-cinema-900/90 to-cinema-900'
                    : 'border-ivory-100/10 bg-cinema-900/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.24em] uppercase text-ivory-300/75">
                    {card.label}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${card.featured ? 'text-champagne-300' : 'text-rosewood-400/85'}`}
                    strokeWidth={1.6}
                  />
                </div>
                <div className="mt-5 font-serif text-6xl sm:text-7xl leading-none text-ivory-100 tabular-nums">
                  <AnimatedCounter value={card.value} duration={1.1 + idx * 0.15} />
                </div>
                <p className="mt-3 text-xs text-ivory-300/75">{card.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Intervalos entre datas + Registros por período */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Distribuição por período */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:col-span-7 rounded-3xl border border-ivory-100/10 bg-cinema-900/65 p-6 sm:p-7"
          >
            <div className="flex items-baseline justify-between gap-2 mb-6">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-champagne-400/85">
                  Frequência de registros
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-ivory-100">
                  Fotos por período
                </h3>
              </div>
              <span className="text-[11px] text-ivory-500">
                {stats.photoCount - stats.undatedPhotoCount} datadas
              </span>
            </div>

            <div className="space-y-4">
              {stats.periodBuckets.map((bucket, idx) => {
                const widthPct = Math.round((bucket.count / stats.maxBucketCount) * 100);
                return (
                  <div key={bucket.id}>
                    <div className="flex items-baseline justify-between text-xs mb-1.5">
                      <span className="text-ivory-100/90 font-medium">
                        {bucket.label}{' '}
                        <span className="text-ivory-500 font-normal">· {bucket.rangeLabel}</span>
                      </span>
                      <span className="tabular-nums text-champagne-300">
                        {bucket.count} {bucket.count === 1 ? 'foto' : 'fotos'}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-ivory-100/8 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${widthPct}%` }}
                        transition={{
                          duration: 0.9,
                          delay: 0.35 + idx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-wine-700 via-rosewood-400 to-champagne-300"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {stats.undatedPhotoCount > 0 && (
              <p className="mt-5 text-[11px] text-ivory-500 border-t border-ivory-100/8 pt-3.5">
                Obs.: {stats.undatedPhotoCount}{' '}
                {stats.undatedPhotoCount === 1
                  ? 'fotografia não possui data registrada no arquivo e não entra no agrupamento por período.'
                  : 'fotografias não possuem data registrada no arquivo.'}
              </p>
            )}
          </motion.section>

          {/* Intervalos entre datas */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="lg:col-span-5 rounded-3xl border border-ivory-100/10 bg-cinema-900/65 p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-champagne-400/85">
                Tempo entre datas
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-ivory-100">
                Pequenos marcos
              </h3>

              <div className="mt-6 space-y-5">
                {stats.intervals.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-end justify-between gap-4 border-b border-ivory-100/8 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-ivory-100/90 leading-snug">{item.label}</p>
                      <p className="text-[11px] text-ivory-500 mt-1">{item.detail}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif text-3xl sm:text-4xl text-champagne-300 tabular-nums leading-none">
                        <AnimatedCounter value={item.days} duration={1.1} />
                      </span>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-500 mt-0.5">
                        dias
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};
