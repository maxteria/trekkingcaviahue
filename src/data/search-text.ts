// Catalog search, build side: the searchable text each card carries. See search.ts for the matching.
import { durationBucket, type Excursion } from './excursions';
import { normalize } from './search';
import { t, type Locale } from './ui';

/** Words people may type that the excursion texts do not use. Added when the excursion meets the condition. */
type Synonyms = { when: (excursion: Excursion, text: string) => boolean; words: Record<Locale, string> };

const SYNONYMS: Synonyms[] = [
  { when: () => true, words: { es: 'Caviahue', en: 'Caviahue' } },
  { when: (e) => e.data.season.includes('invierno'), words: { es: 'nieve', en: 'snow' } },
  { when: (e) => e.data.season.includes('verano'), words: { es: 'trekking caminata caminar senderismo', en: 'trekking hike hiking walk walking' } },
  { when: (e) => e.data.difficulty === 'baja', words: { es: 'fácil chicos niños familia', en: 'easy kids children family' } },
  { when: (e) => e.data.difficulty === 'alta', words: { es: 'difícil desafío', en: 'hard difficult challenge' } },
  { when: (_, text) => /\besqui\b|\bski/.test(text), words: { es: 'ski esquiar', en: 'ski skiing' } },
  { when: (_, text) => /\bcascada|\bfalls\b/.test(text), words: { es: 'cascadas', en: 'waterfalls' } },
  { when: (_, text) => /\btermas\b|\bhot spring/.test(text), words: { es: 'termales', en: 'thermal' } },
];

/** What the search looks at: title, summary, season, difficulty, duration and synonyms. */
export function searchTextFor(excursion: Excursion, locale: Locale): string {
  const ui = t(locale);
  const { title, summary, season, difficulty, durationHours } = excursion.data;
  const text = normalize(
    [title, summary, ...season.map((key) => ui.season[key]), ui.difficulty[difficulty], ui.duration[durationBucket(durationHours)]].join(' '),
  );
  const extra = SYNONYMS.filter(({ when }) => when(excursion, text)).map(({ words }) => normalize(words[locale]));
  return Array.from(new Set([text, ...extra].join(' ').split(' '))).join(' ');
}
