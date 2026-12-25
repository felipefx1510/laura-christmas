import { createContext, useContext } from 'react';
import type { SongItem } from '../types/retrospective';

export interface AudioContextValue {
  currentSong: SongItem | null;
  isPlaying: boolean;
  isLoading: boolean;
  isAwaitingUnlock: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  errorSongId: string | null;
  toggleSong: (song: SongItem) => void;
  selectSong: (song: SongItem, autoPlay?: boolean) => void;
  transitionTo: (song: SongItem, seconds: number, durationMs?: number) => void;
  pause: () => void;
  resume: () => void;
  seek: (seconds: number) => void;
  nextSong: () => void;
  prevSong: () => void;
  setVolume: (value: number) => void;
  fadeVolumeTo: (multiplier: number, durationMs?: number) => void;
  toggleMute: () => void;
}

export const AudioContext = createContext<AudioContextValue | null>(null);

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
