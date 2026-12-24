import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { songs } from '../data/songs';
import { storyConfig } from '../data/storyConfig';
import { useAudio } from '../context/useAudio';
import { VinylArtwork } from '../components/ui/VinylArtwork';
import { formatDuration } from '../utils/dates';

export const Chapter04Soundtrack: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    isMuted,
    errorSongId,
    selectSong,
    toggleSong,
    seek,
    nextSong,
    prevSong,
    setVolume,
    toggleMute,
  } = useAudio();

  // Pré-seleciona visualmente a primeira faixa ao abrir o capítulo, sem reproduzir automaticamente
  useEffect(() => {
    if (!currentSong && songs.length > 0) {
      selectSong(songs[0], false);
    }
  }, [currentSong, selectSong]);

  const activeSong = currentSong ?? songs[0];
  const hasError = activeSong ? errorSongId === activeSong.id : false;
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="h-full w-full overflow-y-auto editorial-scroll px-4 sm:px-8 lg:px-14 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto pb-8">
        {/* Cabeçalho */}
        <div className="mb-7 sm:mb-9">
          <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
            {storyConfig.soundtrack.eyebrow}
          </p>
          <h2 className="mt-2 font-serif font-medium text-4xl sm:text-5xl text-ivory-100 leading-none">
            {storyConfig.soundtrack.title}
          </h2>
          <p className="mt-2.5 text-sm text-ivory-300/80 max-w-lg whitespace-pre-line">
            {storyConfig.soundtrack.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Palco principal da música em destaque */}
          {activeSong && (
            <motion.section
              key={activeSong.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:sticky lg:top-4 rounded-3xl border border-ivory-100/10 bg-gradient-to-br from-cinema-800/85 via-cinema-900/90 to-wine-900/25 p-6 sm:p-8 shadow-editorial"
            >
              <div className="flex justify-center">
                <VinylArtwork song={activeSong} isPlaying={isPlaying} size="lg" showVinyl />
              </div>

              <div className="mt-7 text-center">
                <p className="text-[10px] tracking-[0.26em] uppercase text-champagne-400/85">
                  {isPlaying ? 'Tocando agora' : 'Faixa selecionada'}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-[2rem] text-ivory-100 leading-tight">
                  {activeSong.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ivory-300/80">{activeSong.artist}</p>

                {activeSong.meaning && (
                  <p className="mt-4 font-serif italic text-base sm:text-lg text-champagne-300/90 border-t border-ivory-100/10 pt-4">
                    “{activeSong.meaning}”
                  </p>
                )}
              </div>

              {hasError && (
                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-rosewood-400/30 bg-wine-900/35 px-3.5 py-2 text-xs text-rosewood-300">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Arquivo de áudio indisponível para reprodução.</span>
                </div>
              )}

              {/* Barra de progresso */}
              <div className="mt-6" data-audio-control>
                <div className="relative flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={duration > 0 ? duration : 100}
                    step={0.1}
                    value={duration > 0 ? currentTime : 0}
                    disabled={duration <= 0 || hasError}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Posição da música"
                    className="audio-slider w-full z-10 disabled:opacity-40"
                    style={{
                      background: `linear-gradient(to right, #D8B989 0%, #D8B989 ${progressPercent}%, rgba(246,241,236,0.14) ${progressPercent}%, rgba(246,241,236,0.14) 100%)`,
                      height: '3px',
                      borderRadius: '9999px',
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-ivory-500">
                  <span>{formatDuration(currentTime)}</span>
                  <span>{duration > 0 ? formatDuration(duration) : '--:--'}</span>
                </div>
              </div>

              {/* Controles principais */}
              <div className="mt-5 flex items-center justify-center gap-5" data-audio-control>
                <button
                  type="button"
                  onClick={prevSong}
                  aria-label="Música anterior"
                  className="w-10 h-10 rounded-full border border-ivory-100/12 text-ivory-300 hover:text-ivory-100 hover:border-ivory-100/35 transition flex items-center justify-center"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleSong(activeSong)}
                  disabled={hasError && !activeSong.audioSrc}
                  aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                  className="w-14 h-14 rounded-full bg-ivory-100 text-cinema-950 hover:bg-champagne-300 disabled:opacity-40 transition flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(216,185,137,0.5)]"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 rounded-full border-2 border-cinema-950/25 border-t-cinema-950 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextSong}
                  aria-label="Próxima música"
                  className="w-10 h-10 rounded-full border border-ivory-100/12 text-ivory-300 hover:text-ivory-100 hover:border-ivory-100/35 transition flex items-center justify-center"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Controle de volume */}
              <div className="mt-5 flex items-center justify-center gap-2.5 px-6" data-audio-control>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                  className="text-ivory-300 hover:text-champagne-300 transition"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume"
                  className="audio-slider w-28"
                />
              </div>
            </motion.section>
          )}

          {/* Lista das 12 músicas */}
          <div className="lg:col-span-7 space-y-2.5">
            {songs.map((song, idx) => {
              const isSelected = activeSong?.id === song.id;
              const isSongPlaying = isSelected && isPlaying;
              const hasSongError = errorSongId === song.id;

              return (
                <motion.button
                  key={song.id}
                  type="button"
                  data-audio-control
                  onClick={() => toggleSong(song)}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.3) }}
                  className={`w-full flex items-center gap-3.5 sm:gap-4 rounded-2xl border p-2.5 sm:p-3 text-left transition-all duration-300 group ${
                    isSelected
                      ? 'border-champagne-400/40 bg-wine-900/25 shadow-[0_12px_36px_-18px_rgba(107,29,47,0.7)]'
                      : 'border-ivory-100/8 bg-cinema-900/55 hover:border-ivory-100/20 hover:bg-cinema-800/70'
                  }`}
                >
                  <span className="w-6 text-center text-xs tabular-nums text-ivory-500 shrink-0 hidden sm:inline-block">
                    {isSongPlaying ? (
                      <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                        <span className="w-[2px] h-full bg-champagne-400 rounded-full animate-equalizer" />
                        <span
                          className="w-[2px] h-full bg-rosewood-400 rounded-full animate-equalizer"
                          style={{ animationDelay: '0.18s' }}
                        />
                        <span
                          className="w-[2px] h-full bg-champagne-400 rounded-full animate-equalizer"
                          style={{ animationDelay: '0.36s' }}
                        />
                      </span>
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>

                  <VinylArtwork song={song} size="sm" showVinyl={false} />

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate font-serif text-lg sm:text-xl leading-tight ${
                        isSelected ? 'text-champagne-300' : 'text-ivory-100 group-hover:text-ivory-100'
                      }`}
                    >
                      {song.title}
                    </p>
                    <p className="truncate text-xs text-ivory-300/75 mt-0.5">{song.artist}</p>
                    {song.meaning && (
                      <p className="truncate text-[11px] italic text-rosewood-300/85 mt-0.5">
                        {song.meaning}
                      </p>
                    )}
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      hasSongError
                        ? 'border-rosewood-400/35 text-rosewood-300'
                        : isSongPlaying
                          ? 'border-champagne-400/60 bg-champagne-400 text-cinema-950'
                          : 'border-ivory-100/15 text-ivory-100/80 group-hover:border-champagne-400/45 group-hover:text-champagne-300'
                    }`}
                  >
                    {hasSongError ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : isSongPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
