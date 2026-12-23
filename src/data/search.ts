// Catalog search, browser side: compares what the visitor types with the text of each card.
// That text is written at build time by search-text.ts. Keep this file free of imports: it is sent to the browser.

/** Lowercase, without accents or punctuation. */
export const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const FILLER = new Set(['con', 'del', 'las', 'los', 'para', 'por', 'una', 'and', 'for', 'the', 'with']);

/** Every word typed must start some word of the text. Plurals also match their singular. */
export function matchesSearch(text: string, query: string): boolean {
  const words = text.split(' ');
  return normalize(query)
    .split(' ')
    .filter((word) => word.length > 2 && !FILLER.has(word))
    .every((word) => {
      const forms = [word, word.replace(/s$/, ''), word.replace(/es$/, '')].filter((form) => form.length > 2);
      return words.some((candidate) => forms.some((form) => candidate.startsWith(form)));
    });
}
