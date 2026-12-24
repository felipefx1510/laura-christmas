import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { songs } from '../data/songs';
import type { SongItem } from '../types/retrospective';

interface AudioContextValue {
  currentSong: SongItem | null;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  errorSongId: string | null;
  toggleSong: (song: SongItem) => void;
  selectSong: (song: SongItem, autoPlay?: boolean) => void;
  pause: () => void;
  resume: () => void;
  seek: (seconds: number) => void;
  nextSong: () => void;
  prevSong: () => void;
  setVolume: (value: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSong, setCurrentSong] = useState<SongItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [errorSongId, setErrorSongId] = useState<string | null>(null);

  const playSongInternal = useCallback((song: SongItem) => {
    const audio = audioRef.current;
    if (!audio) return;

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
          audio.pause();
          setIsPlaying(false);
        } else {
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
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.audioSrc) return;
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
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
    }
    setIsMuted(clamped === 0);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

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
    const handlePlay = () => setIsPlaying(true);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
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
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [currentSong]);

  return (
    <AudioContext.Provider
      value={{
        currentSong,
        isPlaying,
        isLoading,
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
        toggleMute,
      }}
    >
      <audio ref={audioRef} preload="metadata" className="hidden" />
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
