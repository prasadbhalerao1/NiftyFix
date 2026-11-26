/**
 * Sales taxes outside India: the tax's name, the money it is charged in, and
 * its rates. Sources, checked November 2026:
 * - UK: gov.uk/vat-rates (20%, 5%, 0%).
 * - EU standard rates for 2026, as published by the member states (the
 *   European Commission's TEDB).
 * - US: state rates from the Tax Foundation, State and Local Sales Tax Rates
 *   as of 1 July 2026; local taxes are added by the visitor.
 * - Canada: canada.ca GST/HST calculator (Nova Scotia 14% from 1 April 2025),
 *   plus the provincial sales taxes of BC (7%), Manitoba (7%), Saskatchewan
 *   (6%) and Quebec QST (9.975%).
 * - Australia 10% (ato.gov.au), New Zealand 15% (ird.govt.nz), UAE 5%
 *   (Federal Decree-Law No. 8 of 2017), South Africa 15% (2025 increase
 *   withdrawn).
 */
import { GST_RATES } from './gst';

export type RegionId =
  'india' | 'uk' | 'eu' | 'us' | 'canada' | 'australia' | 'nz' | 'uae' | 'south-africa' | 'other';

export interface Money {
  symbol: string;
  locale: string;
}

/** A country, state or province with its own rate. */
export interface Place {
  id: string;
  name: string;
  rate: number;
  /** When the place uses a different currency from the rest of the region (EU countries outside the euro). */
  money?: Money;
}

export interface TaxRegion {
  id: RegionId;
  label: string;
  /** The tax's own name: GST, VAT, sales tax. */
  tax: string;
  money: Money;
  /** Common rates to pick from. */
  rates: readonly number[];
  /** The rate a page opens on, when not the first. */
  defaultRate?: number;
  places?: { label: string; list: readonly Place[] };
}

const EURO: Money = { symbol: '€', locale: 'en-IE' };
const NO_SYMBOL: Money = { symbol: '', locale: 'en-GB' };

const EU: readonly Place[] = [
  { id: 'AT', name: 'Austria', rate: 20 },
  { id: 'BE', name: 'Belgium', rate: 21 },
  { id: 'BG', name: 'Bulgaria', rate: 20 },
  { id: 'HR', name: 'Croatia', rate: 25 },
  { id: 'CY', name: 'Cyprus', rate: 19 },
  { id: 'CZ', name: 'Czechia', rate: 21, money: { symbol: 'Kč ', locale: 'cs-CZ' } },
  { id: 'DK', name: 'Denmark', rate: 25, money: { symbol: 'kr ', locale: 'da-DK' } },
  { id: 'EE', name: 'Estonia', rate: 24 },
  { id: 'FI', name: 'Finland', rate: 25.5 },
  { id: 'FR', name: 'France', rate: 20 },
  { id: 'DE', name: 'Germany', rate: 19 },
  { id: 'GR', name: 'Greece', rate: 24 },
  { id: 'HU', name: 'Hungary', rate: 27, money: { symbol: 'Ft ', locale: 'hu-HU' } },
  { id: 'IE', name: 'Ireland', rate: 23 },
  { id: 'IT', name: 'Italy', rate: 22 },
  { id: 'LV', name: 'Latvia', rate: 21 },
  { id: 'LT', name: 'Lithuania', rate: 21 },
  { id: 'LU', name: 'Luxembourg', rate: 17 },
  { id: 'MT', name: 'Malta', rate: 18 },
  { id: 'NL', name: 'Netherlands', rate: 21 },
  { id: 'PL', name: 'Poland', rate: 23, money: { symbol: 'zł ', locale: 'pl-PL' } },
  { id: 'PT', name: 'Portugal', rate: 23 },
  { id: 'RO', name: 'Romania', rate: 21, money: { symbol: 'lei ', locale: 'ro-RO' } },
  { id: 'SK', name: 'Slovakia', rate: 23 },
  { id: 'SI', name: 'Slovenia', rate: 22 },
  { id: 'ES', name: 'Spain', rate: 21 },
  { id: 'SE', name: 'Sweden', rate: 25, money: { symbol: 'kr ', locale: 'sv-SE' } },
];

const US: readonly Place[] = [
  ['AL', 'Alabama', 4],
  ['AK', 'Alaska', 0],
  ['AZ', 'Arizona', 5.6],
  ['AR', 'Arkansas', 6.5],
  ['CA', 'California', 7.25],
  ['CO', 'Colorado', 2.9],
  ['CT', 'Connecticut', 6.35],
  ['DE', 'Delaware', 0],
  ['DC', 'District of Columbia', 6],
  ['FL', 'Florida', 6],
  ['GA', 'Georgia', 4],
  ['HI', 'Hawaii', 4],
  ['ID', 'Idaho', 6],
  ['IL', 'Illinois', 6.25],
  ['IN', 'Indiana', 7],
  ['IA', 'Iowa', 6],
  ['KS', 'Kansas', 6.5],
  ['KY', 'Kentucky', 6],
  ['LA', 'Louisiana', 5],
  ['ME', 'Maine', 5.5],
  ['MD', 'Maryland', 6],
  ['MA', 'Massachusetts', 6.25],
  ['MI', 'Michigan', 6],
  ['MN', 'Minnesota', 6.875],
  ['MS', 'Mississippi', 7],
  ['MO', 'Missouri', 4.225],
  ['MT', 'Montana', 0],
  ['NE', 'Nebraska', 5.5],
  ['NV', 'Nevada', 6.85],
  ['NH', 'New Hampshire', 0],
  ['NJ', 'New Jersey', 6.625],
  ['NM', 'New Mexico', 4.875],
  ['NY', 'New York', 4],
  ['NC', 'North Carolina', 4.75],
  ['ND', 'North Dakota', 5],
  ['OH', 'Ohio', 5.75],
  ['OK', 'Oklahoma', 4.5],
  ['OR', 'Oregon', 0],
  ['PA', 'Pennsylvania', 6],
  ['RI', 'Rhode Island', 7],
  ['SC', 'South Carolina', 6],
  ['SD', 'South Dakota', 4.2],
  ['TN', 'Tennessee', 7],
  ['TX', 'Texas', 6.25],
  ['UT', 'Utah', 6.1],
  ['VT', 'Vermont', 6],
  ['VA', 'Virginia', 5.3],
  ['WA', 'Washington', 6.5],
  ['WV', 'West Virginia', 6],
  ['WI', 'Wisconsin', 5],
  ['WY', 'Wyoming', 4],
].map(([id, name, rate]) => ({ id: id as string, name: name as string, rate: rate as number }));

const CANADA: readonly Place[] = [
  { id: 'AB', name: 'Alberta (GST)', rate: 5 },
  { id: 'BC', name: 'British Columbia (GST + PST)', rate: 12 },
  { id: 'MB', name: 'Manitoba (GST + RST)', rate: 12 },
  { id: 'NB', name: 'New Brunswick (HST)', rate: 15 },
  { id: 'NL', name: 'Newfoundland and Labrador (HST)', rate: 15 },
  { id: 'NT', name: 'Northwest Territories (GST)', rate: 5 },
  { id: 'NS', name: 'Nova Scotia (HST)', rate: 14 },
  { id: 'NU', name: 'Nunavut (GST)', rate: 5 },
  { id: 'ON', name: 'Ontario (HST)', rate: 13 },
  { id: 'PE', name: 'Prince Edward Island (HST)', rate: 15 },
  { id: 'QC', name: 'Quebec (GST + QST)', rate: 14.975 },
  { id: 'SK', name: 'Saskatchewan (GST + PST)', rate: 11 },
  { id: 'YT', name: 'Yukon (GST)', rate: 5 },
];

export const REGIONS: readonly TaxRegion[] = [
  {
    id: 'india',
    label: 'India GST',
    tax: 'GST',
    money: { symbol: '₹', locale: 'en-IN' },
    rates: GST_RATES,
    defaultRate: 18,
  },
  {
    id: 'uk',
    label: 'UK VAT',
    tax: 'VAT',
    money: { symbol: '£', locale: 'en-GB' },
    rates: [20, 5, 0],
  },
  {
    id: 'eu',
    label: 'EU VAT',
    tax: 'VAT',
    money: EURO,
    rates: [],
    places: { label: 'Country', list: EU },
  },
  {
    id: 'us',
    label: 'US sales tax',
    tax: 'sales tax',
    money: { symbol: '$', locale: 'en-US' },
    rates: [],
    places: { label: 'State', list: US },
  },
  {
    id: 'canada',
    label: 'Canada GST/HST',
    tax: 'sales tax',
    money: { symbol: 'C$', locale: 'en-CA' },
    rates: [],
    places: { label: 'Province or territory', list: CANADA },
  },
  {
    id: 'australia',
    label: 'Australia GST',
    tax: 'GST',
    money: { symbol: 'A$', locale: 'en-AU' },
    rates: [10],
  },
  {
    id: 'nz',
    label: 'New Zealand GST',
    tax: 'GST',
    money: { symbol: 'NZ$', locale: 'en-NZ' },
    rates: [15],
  },
  {
    id: 'uae',
    label: 'UAE VAT',
    tax: 'VAT',
    money: { symbol: 'AED ', locale: 'en-AE' },
    rates: [5, 0],
  },
  {
    id: 'south-africa',
    label: 'South Africa VAT',
    tax: 'VAT',
    money: { symbol: 'R', locale: 'en-ZA' },
    rates: [15, 0],
  },
  { id: 'other', label: 'Other country', tax: 'tax', money: NO_SYMBOL, rates: [] },
];

export const region = (id: RegionId): TaxRegion =>
  REGIONS.find((r) => r.id === id) ?? (REGIONS[0] as TaxRegion);

/** "£1,234.50": two decimals with the region's digit grouping. */
export const formatTax = (amount: number, money: Money): string =>
  `${amount < 0 ? '-' : ''}${money.symbol}${Math.abs(amount).toLocaleString(money.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const COUNTRY_REGION: Record<string, RegionId> = {
  IN: 'india',
  GB: 'uk',
  US: 'us',
  CA: 'canada',
  AU: 'australia',
  NZ: 'nz',
  AE: 'uae',
  ZA: 'south-africa',
};

/** The region and place a page opens on, from the browser's languages ("en-GB", "de-DE"). */
export function regionForLanguages(
  languages: readonly string[],
  fallback: RegionId,
): { region: RegionId; place?: string } {
  for (const tag of languages) {
    const country = tag.split('-')[1]?.toUpperCase();
    if (!country) continue;
    const known = COUNTRY_REGION[country];
    if (known) return { region: known };
    if (EU.some((p) => p.id === country)) return { region: 'eu', place: country };
  }
  return { region: fallback };
}
