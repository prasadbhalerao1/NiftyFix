export type Paper = 'a4' | 'letter';

/** Countries that print on US Letter instead of A4: most of the Americas and the Philippines. */
const LETTER_REGIONS = new Set([
  'US',
  'CA',
  'MX',
  'PH',
  'PR',
  'CL',
  'CO',
  'VE',
  'GT',
  'CR',
  'PA',
  'SV',
  'DO',
  'NI',
  'HN',
  'BO',
]);

/** The paper a visitor most likely has, from the browser's languages ("en-US", "fr-CA"); A4 elsewhere. */
export function paperForLanguages(languages: readonly string[]): Paper {
  for (const tag of languages) {
    const region = tag.split('-')[1]?.toUpperCase();
    if (region) return LETTER_REGIONS.has(region) ? 'letter' : 'a4';
  }
  return 'a4';
}
