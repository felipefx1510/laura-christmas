import React, { useCallback, useEffect, useRef, useState } from 'react';
import { songs } from '../data/songs';
import { storyConfig } from '../data/storyConfig';
import type { SongItem } from '../types/retrospective';
import { AudioContext } from './useAudio';

const getInitialSong = (): SongItem | null =>
  songs.find((s) => s.id === storyConfig.soundtrack.initialSongId) ?? songs[0] ?? null;

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(0.85);
  const volumeMultiplierRef = useRef(1);
  const volumeFadeFrameRef = useRef<number | null>(null);
  const wantAutoPlayRef = useRef(true);
  const [currentSong, setCurrentSong] = useState<SongItem | null>(() => getInitialSong());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAwaitingUnlock, setIsAwaitingUnlock] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [errorSongId, setErrorSongId] = useState<string | null>(null);

  const playSongInternal = useCallback((song: SongItem) => {
    const audio = audioRef.current;
    if (!audio) return;

    wantAutoPlayRef.current = false;
    setIsAwaitingUnlock(false);

    if (!song.audioSrc) {
      setCurrentSong(song);
      setIsPlaying(false);
      setIsLoading(false);
      setCurrentTime(0);
      setDuration(0);
      setErrorSongId(song.id);
      return;
    }

    setErrorSongId(null);
    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(0);
    setIsLoading(true);
    audio.src = song.audioSrc;
    audio.load();

    audio
      .play()
      .then(() => {
        wantAutoPlayRef.current = false;
        setIsAwaitingUnlock(false);
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch(() => {
        setIsPlaying(false);
        setIsLoading(false);
      });
  }, []);

  const selectSong = useCallback(
    (song: SongItem, autoPlay = false) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (currentSong?.id === song.id) {
        if (autoPlay && !isPlaying && song.audioSrc) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
        return;
      }

      if (autoPlay) {
        playSongInternal(song);
      } else {
        audio.pause();
        setIsPlaying(false);
        setCurrentSong(song);
        setCurrentTime(0);
        setDuration(0);
        setErrorSongId(song.audioSrc ? null : song.id);
        if (song.audioSrc) {
          audio.src = song.audioSrc;
          audio.load();
        }
      }
    },
    [currentSong, isPlaying, playSongInternal]
  );

  const toggleSong = useCallback(
    (song: SongItem) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (currentSong?.id === song.id) {
        if (!song.audioSrc || errorSongId === song.id) {
          setErrorSongId(song.id);
          setIsPlaying(false);
          return;
        }
        if (isPlaying) {
          wantAutoPlayRef.current = false;
          setIsAwaitingUnlock(false);
          audio.pause();
          setIsPlaying(false);
        } else {
          wantAutoPlayRef.current = false;
          setIsAwaitingUnlock(false);
          setIsLoading(true);
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              setIsLoading(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setIsLoading(false);
              setErrorSongId(song.id);
            });
        }
        return;
      }

      playSongInternal(song);
    },
    [currentSong, errorSongId, isPlaying, playSongInternal]
  );

  const pause = useCallback(() => {
    wantAutoPlayRef.current = false;
    setIsAwaitingUnlock(false);
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.audioSrc) return;
    wantAutoPlayRef.current = false;
    setIsAwaitingUnlock(false);
    setIsLoading(true);
    audio
      .play()
      .then(() => {
        wantAutoPlayRef.current = false;
        setIsAwaitingUnlock(false);
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch(() => {
        setIsPlaying(false);
        setIsLoading(false);
      });
  }, [currentSong]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, seconds);
    setCurrentTime(audio.currentTime);
  }, []);

  const nextSong = useCallback(() => {
    if (songs.length === 0) return;
    const idx = currentSong ? songs.findIndex((s) => s.id === currentSong.id) : -1;
    const next = songs[(idx + 1) % songs.length];
    playSongInternal(next);
  }, [currentSong, playSongInternal]);

  const prevSong = useCallback(() => {
    if (songs.length === 0) return;
    const audio = audioRef.current;
    if (audio && audio.currentTime > 4) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const idx = currentSong ? songs.findIndex((s) => s.id === currentSong.id) : 0;
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    playSongInternal(prev);
  }, [currentSong, playSongInternal]);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped * volumeMultiplierRef.current;
      audioRef.current.muted = clamped === 0;
    }
    setIsMuted(clamped === 0);
  }, []);

  const fadeVolumeTo = useCallback((multiplier: number, durationMs = 500) => {
    const target = Math.min(1, Math.max(0, multiplier));
    if (volumeFadeFrameRef.current !== null) {
      cancelAnimationFrame(volumeFadeFrameRef.current);
      volumeFadeFrameRef.current = null;
    }

    const start = volumeMultiplierRef.current;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = durationMs <= 0 ? 1 : Math.min(1, (now - startTime) / durationMs);
      const easedProgress = progress * progress * (3 - 2 * progress);
      const nextMultiplier = start + (target - start) * easedProgress;
      volumeMultiplierRef.current = nextMultiplier;
      if (audioRef.current) {
        audioRef.current.volume = volumeRef.current * nextMultiplier;
      }

      if (progress < 1) {
        volumeFadeFrameRef.current = requestAnimationFrame(animate);
      } else {
        volumeMultiplierRef.current = target;
        volumeFadeFrameRef.current = null;
      }
    };

    if (durationMs <= 0) {
      volumeMultiplierRef.current = target;
      if (audioRef.current) {
        audioRef.current.volume = volumeRef.current * target;
      }
      return;
    }

    volumeFadeFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [isMuted]);

  useEffect(() => {
    volumeRef.current = volume;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume * volumeMultiplierRef.current;
  }, [volume]);

  useEffect(
    () => () => {
      if (volumeFadeFrameRef.current !== null) {
        cancelAnimationFrame(volumeFadeFrameRef.current);
      }
    },
    []
  );

  // Effect 1: Tenta iniciar "Robot Voices" na montagem (imune ao React StrictMode).
  // Não checa `audio.paused` porque `.play()` altera `paused` para `false` antes
  // mesmo do navegador rejeitar o autoplay no F5.
  useEffect(() => {
    const audio = audioRef.current;
    const initialSong = getInitialSong();
    if (!audio || !initialSong?.audioSrc) return;

    let cancelled = false;

    if (!audio.src.endsWith(initialSong.audioSrc)) {
      setErrorSongId(null);
      setCurrentSong(initialSong);
      setCurrentTime(0);
      setDuration(0);
      audio.src = initialSong.audioSrc;
    }

    if (wantAutoPlayRef.current) {
      setIsLoading(true);
      audio
        .play()
        .then(() => {
          wantAutoPlayRef.current = false;
          if (!cancelled) {
            setIsAwaitingUnlock(false);
            setIsPlaying(true);
            setIsLoading(false);
          }
        })
        .catch(() => {
          wantAutoPlayRef.current = true;
          if (!cancelled) {
            setIsAwaitingUnlock(true);
            setIsPlaying(false);
            setIsLoading(false);
          }
        });
    }

    return () => {
      cancelled = true;
    };
  }, []);

  // Effect 2: Enquanto o autoplay aguardar desbloqueio do navegador, escuta o
  // primeiro gesto em qualquer ponto da página fora de [data-audio-control].
  useEffect(() => {
    if (!isAwaitingUnlock) return;
    const audio = audioRef.current;
    if (!audio) return;

    const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'] as const;

    const handleUnlockGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-audio-control]')) {
        return;
      }
      audio
        .play()
        .then(() => {
          wantAutoPlayRef.current = false;
          setIsAwaitingUnlock(false);
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          // Mantém os listeners ativos até um gesto aceito pelo navegador
        });
    };

    events.forEach((evt) => {
      window.addEventListener(evt, handleUnlockGesture, { capture: true });
    });

    return () => {
      events.forEach((evt) => {
        window.removeEventListener(evt, handleUnlockGesture, { capture: true });
      });
    };
  }, [isAwaitingUnlock]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
      setIsLoading(false);
    };
    const handleCanPlay = () => setIsLoading(false);
    const handlePause = () => setIsPlaying(false);
    // Usa 'playing' (não 'play') para confirmar reprodução real aprovada pelo navegador
    const handlePlaying = () => {
      wantAutoPlayRef.current = false;
      setIsAwaitingUnlock(false);
      setIsPlaying(true);
      setIsLoading(false);
    };
    const handleEnded = () => {
      nextSong();
    };
    const handleError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      if (currentSong) setErrorSongId(currentSong.id);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [currentSong, nextSong]);

  return (
    <AudioContext.Provider
      value={{
        currentSong,
        isPlaying,
        isLoading,
        isAwaitingUnlock,
        currentTime,
        duration,
        volume,
        isMuted,
        errorSongId,
        toggleSong,
        selectSong,
        pause,
        resume,
        seek,
        nextSong,
        prevSong,
        setVolume,
        fadeVolumeTo,
        toggleMute,
      }}
    >
      <audio ref={audioRef} preload="auto" className="hidden" />
      {children}
    </AudioContext.Provider>
  );
};
