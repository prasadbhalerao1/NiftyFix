import { addDays, compare, daysIn, type Ymd } from './dates';

/**
 * Public holidays worked out from the rules that set them:
 * - US federal holidays, 5 U.S.C. 6103; a Saturday holiday is observed on
 *   the Friday before and a Sunday one on the Monday after (OPM).
 * - Bank holidays in England and Wales (gov.uk/bank-holidays), with the
 *   substitute weekdays. One-off holidays, such as a coronation, are not
 *   included.
 */
export type HolidayCalendar = 'us-federal' | 'england-wales';

const dow = (date: Ymd): number =>
  new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();

/** The nth `weekday` (0 Sunday) of a month; n = -1 for the last. */
function nth(year: number, month: number, weekday: number, n: number): Ymd {
  if (n > 0) {
    const first = { year, month, day: 1 };
    return addDays(first, ((weekday - dow(first) + 7) % 7) + (n - 1) * 7);
  }
  const end = { year, month, day: daysIn(year, month) };
  return addDays(end, -((dow(end) - weekday + 7) % 7));
}

/** Easter Sunday in the Gregorian calendar (anonymous Gregorian algorithm). */
export function easter(year: number): Ymd {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return { year, month, day: ((h + l - 7 * m + 114) % 31) + 1 };
}

function usFederal(year: number): Ymd[] {
  const observed = (date: Ymd): Ymd => {
    const day = dow(date);
    return day === 6 ? addDays(date, -1) : day === 0 ? addDays(date, 1) : date;
  };
  return [
    observed({ year, month: 1, day: 1 }),
    nth(year, 1, 1, 3), // Martin Luther King Jr. Day
    nth(year, 2, 1, 3), // Washington's Birthday
    nth(year, 5, 1, -1), // Memorial Day
    observed({ year, month: 6, day: 19 }),
    observed({ year, month: 7, day: 4 }),
    nth(year, 9, 1, 1), // Labor Day
    nth(year, 10, 1, 2), // Columbus Day
    observed({ year, month: 11, day: 11 }),
    nth(year, 11, 4, 4), // Thanksgiving Day
    observed({ year, month: 12, day: 25 }),
  ];
}

function englandWales(year: number): Ymd[] {
  const sunday = easter(year);
  const newYear = { year, month: 1, day: 1 };
  const nyDay = dow(newYear);
  const christmas = { year, month: 12, day: 25 };
  // A weekend Christmas or Boxing Day moves to the next free weekday.
  const xmasDay = dow(christmas);
  const xmas =
    xmasDay === 6
      ? [addDays(christmas, 2), addDays(christmas, 3)]
      : xmasDay === 0
        ? [addDays(christmas, 2), addDays(christmas, 1)]
        : xmasDay === 5
          ? [christmas, addDays(christmas, 3)]
          : [christmas, addDays(christmas, 1)];
  return [
    nyDay === 6 ? addDays(newYear, 2) : nyDay === 0 ? addDays(newYear, 1) : newYear,
    addDays(sunday, -2), // Good Friday
    addDays(sunday, 1), // Easter Monday
    nth(year, 5, 1, 1), // Early May bank holiday
    nth(year, 5, 1, -1), // Spring bank holiday
    nth(year, 8, 1, -1), // Summer bank holiday
    ...xmas,
  ];
}

/** The holidays of a calendar from `start` to `end`, both included, in date order. */
export function holidaysBetween(calendar: HolidayCalendar, start: Ymd, end: Ymd): Ymd[] {
  const [from, to] = compare(start, end) <= 0 ? [start, end] : [end, start];
  const rules = calendar === 'us-federal' ? usFederal : englandWales;
  const out: Ymd[] = [];
  // A year's observed New Year's Day can fall on 31 December of the year before.
  for (let year = from.year; year <= to.year + 1; year += 1)
    for (const date of rules(year))
      if (compare(date, from) >= 0 && compare(date, to) <= 0) out.push(date);
  return out.sort(compare);
}
