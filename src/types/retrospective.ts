export type MemoryCategory = 'Nós dois' | 'Instantes';

export interface PhotoMemory {
  id: string;
  type: 'photo';
  src: string;
  /** Data no formato ISO YYYY-MM-DD (omitir quando não houver data confirmada) */
  date?: string;
  /** Horário no formato HH:mm (quando presente no EXIF) */
  time?: string;
  /** Legenda personalizada (omitir quando não fornecida) */
  caption?: string;
  category?: MemoryCategory;
  width: number;
  height: number;
  /** Foco opcional para object-position em recortes (ex.: 'object-top') */
  objectPosition?: string;
  alt: string;
}

export interface VideoMemory {
  id: string;
  type: 'video';
  src: string;
  poster?: string;
  date?: string;
  time?: string;
  description?: string;
  category?: MemoryCategory;
  width?: number;
  height?: number;
  hasAudio?: boolean;
}

export type MemoryItem = PhotoMemory | VideoMemory;

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  audioSrc?: string;
  coverSrc?: string;
  /** Frase explicando a importância da música (omitir quando não fornecida) */
  meaning?: string;
}

export interface TimelineMilestone {
  id: string;
  date: string;
  displayDate: string;
  title: string;
  description?: string;
  photoIds?: string[];
  highlightQuote?: string;
}

export interface DetailEntry {
  id: string;
  label?: string;
  text: string;
  meta?: string;
}

export interface DetailCategory {
  id: string;
  title: string;
  subtitle?: string;
  icon: 'quote' | 'sparkles' | 'map-pin' | 'calendar' | 'bookmark';
  items: DetailEntry[];
}

export interface ChapterDefinition {
  id: number;
  shortLabel: string;
  label: string;
}
