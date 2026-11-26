import { describe, expect, it } from 'vitest';
import { formatTax, region, REGIONS, regionForLanguages } from './regions';

describe('tax regions', () => {
  it('guesses the region and EU country from the browser languages', () => {
    expect(regionForLanguages(['en-GB', 'en'], 'india')).toEqual({ region: 'uk' });
    expect(regionForLanguages(['de-DE'], 'uk')).toEqual({ region: 'eu', place: 'DE' });
    expect(regionForLanguages(['fr-CA'], 'us')).toEqual({ region: 'canada' });
    expect(regionForLanguages(['en'], 'us')).toEqual({ region: 'us' });
  });

  it('formats money with the region symbol and grouping', () => {
    expect(formatTax(1234.5, region('uk').money)).toBe('£1,234.50');
    expect(formatTax(123456, region('india').money)).toBe('₹1,23,456.00');
    expect(formatTax(-5, region('us').money)).toBe('-$5.00');
    expect(formatTax(10, region('other').money)).toBe('10.00');
  });

  it('has 27 EU countries, 50 states plus DC and 13 provinces and territories', () => {
    expect(region('eu').places?.list).toHaveLength(27);
    expect(region('us').places?.list).toHaveLength(51);
    expect(region('canada').places?.list).toHaveLength(13);
    expect(new Set(REGIONS.map((r) => r.id)).size).toBe(REGIONS.length);
  });

  it('keeps the rates checked in November 2026', () => {
    const rate = (r: Parameters<typeof region>[0], id: string) =>
      region(r).places?.list.find((p) => p.id === id)?.rate;
    expect(rate('eu', 'FI')).toBe(25.5);
    expect(rate('us', 'CA')).toBe(7.25);
    expect(rate('canada', 'NS')).toBe(14);
    expect(rate('canada', 'QC')).toBe(14.975);
    expect(region('uk').rates).toEqual([20, 5, 0]);
  });
});
