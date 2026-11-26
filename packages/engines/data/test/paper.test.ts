import { describe, expect, it } from 'vitest';
import { paperForLanguages } from '../src/paper';

describe('paperForLanguages', () => {
  it('picks Letter in the US, Canada and the Philippines and A4 elsewhere', () => {
    expect(paperForLanguages(['en-US', 'en'])).toBe('letter');
    expect(paperForLanguages(['fr-CA'])).toBe('letter');
    expect(paperForLanguages(['en-PH'])).toBe('letter');
    expect(paperForLanguages(['en-GB'])).toBe('a4');
    expect(paperForLanguages(['hi-IN'])).toBe('a4');
  });

  it('uses the first language that names a country, and A4 when none does', () => {
    expect(paperForLanguages(['en', 'en-US'])).toBe('letter');
    expect(paperForLanguages(['de'])).toBe('a4');
    expect(paperForLanguages([])).toBe('a4');
  });
});
