import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './ui';

export type Excursion = CollectionEntry<'excursiones'>;

export function slugOf(entry: Excursion): string {
  return entry.id.split('/').pop() as string;
}

export async function getExcursions(locale: Locale): Promise<Excursion[]> {
  const all = await getCollection('excursiones', (entry) => entry.data.locale === locale);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getExcursion(locale: Locale, slug: string): Promise<Excursion | undefined> {
  const all = await getExcursions(locale);
  return all.find((entry) => slugOf(entry) === slug);
}

export type DurationBucket = 'half' | 'full';

export function durationBucket(hours: number): DurationBucket {
  return hours <= 5 ? 'half' : 'full';
}

export type SeasonKey = 'verano' | 'invierno' | 'todo';

/** One chip per excursion: an excursion offered in both seasons reads as year-round. */
export function seasonKey(seasons: readonly ('verano' | 'invierno')[]): SeasonKey {
  return seasons.length > 1 ? 'todo' : seasons[0];
}

const DIFFICULTY_LEVEL = { baja: 0, media: 1, alta: 2 } as const;

/** Three suggestions: same season first, then the closest difficulty, then the catalog order. */
export function relatedTo(excursion: Excursion, others: Excursion[]): Excursion[] {
  const distance = (entry: Excursion) => {
    const sharesSeason = entry.data.season.some((season) => excursion.data.season.includes(season));
    const difficultyGap = Math.abs(DIFFICULTY_LEVEL[entry.data.difficulty] - DIFFICULTY_LEVEL[excursion.data.difficulty]);
    return (sharesSeason ? 0 : 10) + difficultyGap;
  };
  return [...others].sort((a, b) => distance(a) - distance(b)).slice(0, 3);
}
