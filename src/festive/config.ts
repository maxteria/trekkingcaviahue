// Single place to change the holiday touch. How it works: docs/toque-navideno.md
import type { Locale } from '../data/ui';

export const FESTIVE = {
  /** First and last day it shows, both included. Repeats every year. Months go from 1 to 12. */
  from: { month: 12, day: 8 },
  to: { month: 1, day: 6 },

  /** Query parameter to force it on or off in one page view: ?fiestas=1 or ?fiestas=0 */
  previewParam: 'fiestas',

  /** Class added to <html> while it is active. The styles in this folder depend on it. */
  className: 'festive',
} as const;

/** Header logo flourish while the holiday touch is active. */
export const FESTIVE_LOGO = {
  confetti: ['#d8232f', '#2f8f4e', '#e0a93b'],
  /** Confetti pieces of this colour are cut as small stars. */
  starColor: '#e0a93b',
  showMs: 2600,
} as const;

export const FESTIVE_GREETING: Record<Locale, string> = {
  es: 'Felices fiestas,',
  en: 'Happy holidays,',
};
