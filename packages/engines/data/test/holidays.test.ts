import { describe, expect, it } from 'vitest';
import { formatYmd, workingDays } from '../src/dates';
import { easter, holidaysBetween } from '../src/holidays';

const year = (calendar: Parameters<typeof holidaysBetween>[0], y: number) =>
  holidaysBetween(calendar, { year: y, month: 1, day: 1 }, { year: y, month: 12, day: 31 }).map(
    formatYmd,
  );

describe('holidays', () => {
  it('finds Easter Sunday', () => {
    expect(formatYmd(easter(2026))).toBe('2026-04-05');
    expect(formatYmd(easter(2027))).toBe('2027-03-28');
  });

  it('matches the gov.uk bank holidays for England and Wales, 2026 to 2028', () => {
    expect(year('england-wales', 2026)).toEqual([
      '2026-01-01',
      '2026-04-03',
      '2026-04-06',
      '2026-05-04',
      '2026-05-25',
      '2026-08-31',
      '2026-12-25',
      '2026-12-28',
    ]);
    expect(year('england-wales', 2027)).toEqual([
      '2027-01-01',
      '2027-03-26',
      '2027-03-29',
      '2027-05-03',
      '2027-05-31',
      '2027-08-30',
      '2027-12-27',
      '2027-12-28',
    ]);
    expect(year('england-wales', 2028)).toEqual([
      '2028-01-03',
      '2028-04-14',
      '2028-04-17',
      '2028-05-01',
      '2028-05-29',
      '2028-08-28',
      '2028-12-25',
      '2028-12-26',
    ]);
  });

  it('gives the 11 US federal holidays as observed', () => {
    expect(year('us-federal', 2026)).toEqual([
      '2026-01-01',
      '2026-01-19',
      '2026-02-16',
      '2026-05-25',
      '2026-06-19',
      '2026-07-03',
      '2026-09-07',
      '2026-10-12',
      '2026-11-11',
      '2026-11-26',
      '2026-12-25',
    ]);
  });

  it('counts a Saturday New Year observed on 31 December of the year before', () => {
    expect(year('us-federal', 2021)).toContain('2021-12-31');
    expect(year('us-federal', 2022)).not.toContain('2022-01-01');
  });

  it('leaves 250 US and 253 England and Wales working days in 2026', () => {
    const from = { year: 2026, month: 1, day: 1 };
    const to = { year: 2026, month: 12, day: 31 };
    expect(workingDays(from, to, [0, 6])).toBe(261);
    expect(workingDays(from, to, [0, 6], holidaysBetween('us-federal', from, to))).toBe(250);
    expect(workingDays(from, to, [0, 6], holidaysBetween('england-wales', from, to))).toBe(253);
  });
});
