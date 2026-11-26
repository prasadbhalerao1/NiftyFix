import { useState } from 'preact/hooks';
import {
  NumberInput,
  Panel,
  SegmentedControl,
  SelectInput,
  StatTile,
  type ToolUiProps,
} from '@niftyfix/ui';
import { gst, type GstMode, type Supply } from './gst';
import { InvoiceCalculator } from './invoice-ui';
import { formatTax, region, REGIONS, regionForLanguages, type RegionId } from './regions';

/**
 * The regions each page may open on, guessed from the visitor's browser; the
 * first is the default. "GST calculator" is also searched in Australia, New
 * Zealand and Canada.
 */
const PAGE_REGIONS: Record<string, readonly RegionId[]> = {
  vat: ['uk', 'eu', 'uae', 'south-africa'],
  'sales-tax': ['us', 'canada'],
  gst: ['india', 'australia', 'nz', 'canada'],
};

/** The place shown before the visitor picks one: the most populous. */
const FIRST_PLACE: Partial<Record<RegionId, string>> = { eu: 'DE', us: 'CA', canada: 'ON' };

function startRegion(preset: string | undefined): { region: RegionId; place?: string } {
  const allowed = PAGE_REGIONS[preset === 'vat' || preset === 'sales-tax' ? preset : 'gst'] ?? [];
  const fallback = allowed[0] ?? 'india';
  const guess = regionForLanguages(navigator.languages, fallback);
  return allowed.includes(guess.region) ? guess : { region: fallback };
}

export default function GstCalculator({ preset }: ToolUiProps) {
  const [start] = useState(() => startRegion(preset));
  const [regionId, setRegionId] = useState<RegionId>(start.region);
  const [placeId, setPlaceId] = useState<string>(start.place ?? '');
  const [amount, setAmount] = useState<number | null>(1000);
  const [choice, setChoice] = useState<string>('');
  const [custom, setCustom] = useState<number | null>(null);
  const [local, setLocal] = useState<number | null>(0);
  // The reverse page opens on "remove the tax from a price".
  const [mode, setMode] = useState<GstMode>(preset === 'remove' ? 'remove' : 'add');
  const [supply, setSupply] = useState<Supply>('intra');
  // The invoice page opens on several items at different rates.
  const [view, setView] = useState<'single' | 'invoice'>(
    preset === 'invoice' ? 'invoice' : 'single',
  );
  const supplyControl = (
    <SegmentedControl<Supply>
      label="Supply"
      value={supply}
      options={[
        { value: 'intra', label: 'Within a state' },
        { value: 'inter', label: 'Between states' },
      ]}
      onChange={setSupply}
    />
  );
  const viewControl = (
    <SegmentedControl<'single' | 'invoice'>
      label="Calculate for"
      value={view}
      options={[
        { value: 'single', label: 'One price' },
        { value: 'invoice', label: 'Invoice with several items' },
      ]}
      onChange={setView}
    />
  );

  const taxRegion = region(regionId);
  const india = regionId === 'india';
  const places = taxRegion.places;
  const place = places
    ? (places.list.find((p) => p.id === placeId) ??
      places.list.find((p) => p.id === FIRST_PLACE[regionId]) ??
      places.list[0])
    : undefined;
  const money = place?.money ?? taxRegion.money;
  const fmt = (value: number): string => formatTax(value, money);
  const tax = taxRegion.tax;
  const Tax = tax.charAt(0).toUpperCase() + tax.slice(1);
  const presetRate = taxRegion.defaultRate ?? taxRegion.rates[0];
  const rateChoice = choice || (presetRate === undefined ? 'custom' : `${presetRate}`);
  const baseRate = place ? place.rate : rateChoice === 'custom' ? custom : Number(rateChoice);
  // US cities and counties add their own tax on top of the state's.
  const rate = baseRate === null ? null : regionId === 'us' ? baseRate + (local ?? 0) : baseRate;
  const changeRegion = (next: RegionId) => {
    setRegionId(next);
    setPlaceId('');
    setChoice('');
    if (next !== 'india') setView('single');
  };
  const regionControl = (
    <SelectInput<RegionId>
      label="Country or tax"
      value={regionId}
      options={REGIONS.map((r) => ({ value: r.id, label: r.label }))}
      onChange={changeRegion}
      testId="region"
    />
  );

  if (view === 'invoice' && india) {
    return (
      <div class="flex flex-col gap-4">
        <Panel>
          <div class="grid gap-4 sm:grid-cols-3">
            {regionControl}
            {viewControl}
            {supplyControl}
          </div>
        </Panel>
        <InvoiceCalculator supply={supply} />
      </div>
    );
  }

  const amountError = amount === null || amount < 0 ? 'Enter an amount.' : undefined;
  const rateError =
    rate === null || rate < 0 || rate > 100 ? 'Enter a rate between 0 and 100%.' : undefined;
  const result =
    amount !== null && rate !== null && !amountError && !rateError
      ? gst(amount, rate, mode, india ? supply : 'inter')
      : null;

  return (
    <div class="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <Panel title="Price and rate">
        <div class="flex flex-col gap-4">
          {regionControl}
          {places && place ? (
            <SelectInput<string>
              label={places.label}
              value={place.id}
              options={places.list.map((p) => ({ value: p.id, label: `${p.name}, ${p.rate}%` }))}
              onChange={setPlaceId}
              testId="place"
            />
          ) : null}
          {india ? viewControl : null}
          <SegmentedControl<GstMode>
            label="Calculate"
            value={mode}
            options={[
              { value: 'add', label: `Add ${tax}` },
              { value: 'remove', label: `Remove ${tax}` },
            ]}
            onChange={setMode}
          />
          <NumberInput
            label={`Price ${mode === 'add' ? 'before' : 'including'} ${tax}${money.symbol ? ` (${money.symbol.trim()})` : ''}`}
            value={amount}
            min={0}
            step={0.01}
            error={amountError}
            onChange={setAmount}
            testId="amount"
          />
          {regionId === 'us' ? (
            <NumberInput
              label="Local sales tax (%)"
              value={local}
              min={0}
              max={20}
              step={0.01}
              onChange={setLocal}
              hint="City and county taxes on top of the state rate; they vary by address."
              testId="local-rate"
            />
          ) : null}
          {!places && taxRegion.rates.length > 0 ? (
            <SegmentedControl<string>
              label={`${Tax} rate`}
              value={rateChoice}
              options={[
                ...taxRegion.rates.map((r) => ({ value: `${r}`, label: `${r}%` })),
                { value: 'custom', label: 'Other' },
              ]}
              onChange={setChoice}
            />
          ) : null}
          {!places && rateChoice === 'custom' ? (
            <NumberInput
              label="Rate (%)"
              value={custom}
              min={0}
              max={100}
              step={0.01}
              error={rateError}
              onChange={setCustom}
              {...(india
                ? { hint: 'For example 12 or 28 for invoices before 22 September 2025.' }
                : {})}
              testId="custom-rate"
            />
          ) : null}
          {india ? supplyControl : null}
        </div>
      </Panel>

      <Panel title="Result">
        {result ? (
          <div class="flex flex-col gap-3">
            <div class="grid gap-2 sm:grid-cols-3">
              <StatTile label={`Price before ${tax}`} value={fmt(result.net)} testId="net" />
              <StatTile label={`${Tax} at ${rate}%`} value={fmt(result.gst)} testId="gst" />
              <StatTile
                label={`Price including ${tax}`}
                value={fmt(result.gross)}
                emphasis
                testId="gross"
              />
            </div>
            {india ? (
              <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {supply === 'intra' ? (
                  <>
                    <StatTile label="CGST" value={fmt(result.cgst)} testId="cgst" />
                    <StatTile label="SGST / UTGST" value={fmt(result.sgst)} testId="sgst" />
                  </>
                ) : (
                  <StatTile label="IGST" value={fmt(result.igst)} testId="igst" />
                )}
              </div>
            ) : null}
          </div>
        ) : (
          <p class="text-sm text-stone-600 dark:text-stone-400">Enter a price and a rate.</p>
        )}
      </Panel>
    </div>
  );
}
