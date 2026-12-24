import type { MemoryItem, PhotoMemory, SongItem } from '../types/retrospective';
import { daysBetween } from './dates';

export interface PeriodBucket {
  id: string;
  label: string;
  rangeLabel: string;
  count: number;
}

export interface IntervalFact {
  id: string;
  label: string;
  days: number;
  detail: string;
}

export interface RetrospectiveStats {
  photoCount: number;
  videoCount: number;
  songCount: number;
  distinctDatedDays: number;
  undatedPhotoCount: number;
  daysUntilChristmas: number;
  weeksUntilChristmas: number;
  firstPhotoDate?: string;
  lastPhotoDate?: string;
  intervals: IntervalFact[];
  periodBuckets: PeriodBucket[];
  maxBucketCount: number;
}

export function computeRetrospectiveStats(
  memories: MemoryItem[],
  songsList: SongItem[],
  startDate: string,
  christmasDate: string
): RetrospectiveStats {
  const photos = memories.filter((m): m is PhotoMemory => m.type === 'photo');
  const videos = memories.filter((m) => m.type === 'video');

  const datedMemories = memories
    .filter((m): m is MemoryItem & { date: string } => Boolean(m.date))
    .sort((a, b) => a.date.localeCompare(b.date));

  const undatedPhotoCount = photos.filter((p) => !p.date).length;
  const distinctDates = Array.from(new Set(datedMemories.map((m) => m.date))).sort();

  const daysUntilChristmas = daysBetween(startDate, christmasDate);
  const weeksUntilChristmas = Math.floor(daysUntilChristmas / 7);

  const firstTogether = photos.find((p) => p.id === 'photo-02' && p.date);
  const oneMonthSunset = photos.find((p) => p.id === 'photo-03' && p.date);
  const firstPhoto = datedMemories[0];
  const lastPhoto = datedMemories[datedMemories.length - 1];

  const intervals: IntervalFact[] = [];

  if (firstPhoto) {
    intervals.push({
      id: 'int-first-photo',
      label: 'Do primeiro "AAAAAAAAAA" à primeira foto',
      days: daysBetween(startDate, firstPhoto.date),
      detail: '06 nov → 24 nov 2026',
    });
  }

  if (firstTogether?.date) {
    intervals.push({
      id: 'int-first-together',
      label: 'Até nosso primeiro registro juntos',
      days: daysBetween(startDate, firstTogether.date),
      detail: '06 nov → 05 dez 2026',
    });
  }

  if (oneMonthSunset?.date) {
    intervals.push({
      id: 'int-one-month',
      label: 'Da primeira mensagem ao pôr do sol',
      days: daysBetween(startDate, oneMonthSunset.date),
      detail: '06 nov → 06 dez 2026',
    });
  }

  const buckets: PeriodBucket[] = [
    { id: 'nov', label: 'Novembro', rangeLabel: '24 nov', count: 0 },
    { id: 'dez-1', label: 'Início de dez', rangeLabel: '01–10 dez', count: 0 },
    { id: 'dez-2', label: 'Meio de dez', rangeLabel: '11–19 dez', count: 0 },
    { id: 'dez-3', label: 'Véspera', rangeLabel: '20–24 dez', count: 0 },
  ];

  for (const item of datedMemories) {
    const [, mStr, dStr] = item.date.split('-');
    const month = Number(mStr);
    const day = Number(dStr);
    if (month === 11) {
      buckets[0].count += 1;
    } else if (month === 12 && day <= 10) {
      buckets[1].count += 1;
    } else if (month === 12 && day <= 19) {
      buckets[2].count += 1;
    } else if (month === 12) {
      buckets[3].count += 1;
    }
  }

  const maxBucketCount = Math.max(1, ...buckets.map((b) => b.count));

  return {
    photoCount: photos.length,
    videoCount: videos.length,
    songCount: songsList.length,
    distinctDatedDays: distinctDates.length,
    undatedPhotoCount,
    daysUntilChristmas,
    weeksUntilChristmas,
    firstPhotoDate: firstPhoto?.date,
    lastPhotoDate: lastPhoto?.date,
    intervals,
    periodBuckets: buckets,
    maxBucketCount,
  };
}
