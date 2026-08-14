'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Panel,
  SelectField,
  SegmentedField,
  CheckboxPills,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import {
  valuationRegions,
  propertyTypeOptions,
  ageOptions,
  floorOptions,
  furnishingOptions,
  facingOptions,
  premiumFeatures,
  bhkOptions,
  findLocality,
} from '@/data/valuationData';
import { formatCompactINR, formatINR, parseAmount } from '@/lib/finance';

const COMMERCIAL_TYPES = ['office', 'retail'];
const COMMERCIAL_YIELD: Record<string, number> = { office: 6.5, retail: 7.5 };

export const PropertyValuation: React.FC = () => {
  const [regionId, setRegionId] = useState(valuationRegions[1].id); // Noida
  const [localityId, setLocalityId] = useState(valuationRegions[1].localities[0].id);
  const [propertyType, setPropertyType] = useState('apartment');
  const [bhk, setBhk] = useState('3 BHK');
  const [area, setArea] = useState(1500);
  const [age, setAge] = useState('1-5');
  const [floor, setFloor] = useState('4-8');
  const [facing, setFacing] = useState('east');
  const [furnishing, setFurnishing] = useState('semi');
  const [features, setFeatures] = useState<string[]>(['gated', 'covered-parking']);
  const [submitted, setSubmitted] = useState(false);

  const region = valuationRegions.find((r) => r.id === regionId) ?? valuationRegions[0];
  const isPlot = propertyType === 'plot';
  const isCommercial = COMMERCIAL_TYPES.includes(propertyType);

  const handleRegionChange = (id: string) => {
    setRegionId(id);
    const next = valuationRegions.find((r) => r.id === id);
    if (next) setLocalityId(next.localities[0].id);
  };

  const toggleFeature = (id: string) =>
    setFeatures((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  const result = useMemo(() => {
    const locality = findLocality(localityId);
    if (!locality) return null;

    const typeOpt = propertyTypeOptions.find((o) => o.id === propertyType)!;
    const ageOpt = ageOptions.find((o) => o.id === age)!;
    const floorOpt = floorOptions.find((o) => o.id === floor)!;
    const facingOpt = facingOptions.find((o) => o.id === facing)!;
    const furnishOpt = furnishingOptions.find((o) => o.id === furnishing)!;

    // Plots have no floor or furnishing component.
    const floorFactor = isPlot ? 1 : floorOpt.factor;
    const furnishFactor = isPlot ? 1 : furnishOpt.factor;

    const premiumBoost = features.reduce((sum, id) => {
      const f = premiumFeatures.find((p) => p.id === id);
      return sum + (f?.factor ?? 0);
    }, 0);

    const ratePerSqft =
      locality.baseRate *
      typeOpt.factor *
      ageOpt.factor *
      floorFactor *
      furnishFactor *
      facingOpt.factor *
      (1 + premiumBoost);

    const estimatedValue = ratePerSqft * area;
    const low = estimatedValue * 0.92;
    const high = estimatedValue * 1.08;

    const yieldPct = isCommercial
      ? COMMERCIAL_YIELD[propertyType]
      : isPlot
        ? 0
        : locality.rentalYield;
    const monthlyRent = (estimatedValue * yieldPct) / 100 / 12;

    const projections = [1, 3, 5].map((yrs) => ({
      years: yrs,
      value: estimatedValue * Math.pow(1 + locality.growth / 100, yrs),
    }));

    const adjustments = [
      { label: `${locality.name} base rate`, value: `${formatINR(locality.baseRate)}/sq.ft.` },
      { label: typeOpt.label, value: pctLabel(typeOpt.factor) },
      { label: ageOpt.label, value: pctLabel(ageOpt.factor) },
      ...(isPlot ? [] : [{ label: floorOpt.label, value: pctLabel(floorFactor) }]),
      ...(isPlot ? [] : [{ label: furnishOpt.label, value: pctLabel(furnishFactor) }]),
      { label: `${facingOpt.label} facing`, value: pctLabel(facingOpt.factor) },
      ...(premiumBoost > 0
        ? [{ label: `${features.length} premium features`, value: `+${(premiumBoost * 100).toFixed(1)}%` }]
        : []),
    ];

    return {
      locality,
      ratePerSqft,
      estimatedValue,
      low,
      high,
      monthlyRent,
      yieldPct,
      projections,
      adjustments,
    };
  }, [localityId, propertyType, age, floor, facing, furnishing, features, area, isPlot, isCommercial]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* ─── Inputs ─────────────────────────────────────────────────────── */}
      <div className="lg:col-span-5 space-y-6">
        <Panel title="Property Details" icon="location_city">
          <div className="space-y-4">
            <SelectField
              label="City / Region"
              value={regionId}
              onChange={handleRegionChange}
              options={valuationRegions.map((r) => ({ value: r.id, label: r.name }))}
            />
            <SelectField
              label="Locality"
              value={localityId}
              onChange={setLocalityId}
              options={region.localities.map((l) => ({ value: l.id, label: l.name }))}
            />
            <SelectField
              label="Property Type"
              value={propertyType}
              onChange={setPropertyType}
              options={propertyTypeOptions.map((o) => ({ value: o.id, label: o.label }))}
            />

            {!isPlot && !isCommercial && (
              <SegmentedField
                label="Configuration"
                value={bhk}
                onChange={setBhk}
                options={bhkOptions.map((b) => ({ value: b, label: b }))}
                columns="grid-cols-3"
              />
            )}

            <div>
              <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
                {isPlot ? 'Plot Area' : 'Built-up / Super Area'}{' '}
                <span className="normal-case tracking-normal font-medium text-on-surface-variant/70">
                  (sq.ft.)
                </span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={area ? area.toLocaleString('en-IN') : ''}
                onChange={(e) => setArea(Math.min(parseAmount(e.target.value), 100000))}
                className="w-full px-3 py-2.5 text-sm font-semibold text-primary bg-white border border-outline-variant/60 rounded-xl outline-none focus:border-secondary transition-colors tabular-nums"
              />
              <input
                type="range"
                min={200}
                max={10000}
                step={50}
                value={Math.min(Math.max(area, 200), 10000)}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-secondary cursor-pointer h-1.5 mt-2.5"
              />
            </div>
          </div>
        </Panel>

        <Panel title="Condition & Position" icon="tune">
          <div className="space-y-4">
            <SelectField
              label="Age of Property"
              value={age}
              onChange={setAge}
              options={ageOptions.map((o) => ({ value: o.id, label: o.label }))}
            />
            {!isPlot && (
              <>
                <SelectField
                  label="Floor"
                  value={floor}
                  onChange={setFloor}
                  options={floorOptions.map((o) => ({ value: o.id, label: o.label }))}
                />
                <SelectField
                  label="Furnishing"
                  value={furnishing}
                  onChange={setFurnishing}
                  options={furnishingOptions.map((o) => ({ value: o.id, label: o.label }))}
                />
              </>
            )}
            <SelectField
              label="Facing"
              value={facing}
              onChange={setFacing}
              options={facingOptions.map((o) => ({ value: o.id, label: o.label }))}
            />
            <CheckboxPills
              label="Premium Features"
              selected={features}
              onToggle={toggleFeature}
              options={premiumFeatures.map((f) => ({ value: f.id, label: f.label }))}
            />
          </div>
        </Panel>
      </div>

      {/* ─── Results ────────────────────────────────────────────────────── */}
      <div className="lg:col-span-7 space-y-6">
        {result && (
          <>
            <div className="rounded-2xl bg-primary text-white p-6 sm:p-7 relative overflow-hidden">
              <div
                className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-secondary/15 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/60">
                  Estimated Market Value
                </p>
                <p className="font-display font-extrabold text-3xl sm:text-4xl mt-2 text-secondary">
                  {formatCompactINR(result.estimatedValue)}
                </p>
                <p className="text-sm text-white/75 mt-2">
                  Likely range {formatCompactINR(result.low)} – {formatCompactINR(result.high)}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 pt-4 border-t border-white/15">
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-white/50 font-bold">
                      Rate / sq.ft.
                    </p>
                    <p className="font-bold text-base mt-0.5">
                      {formatINR(result.ratePerSqft)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-white/50 font-bold">
                      Area
                    </p>
                    <p className="font-bold text-base mt-0.5">
                      {area.toLocaleString('en-IN')} sq.ft.
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-white/50 font-bold">
                      Locality Growth
                    </p>
                    <p className="font-bold text-base mt-0.5 text-secondary">
                      +{result.locality.growth}% p.a.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatTile
                label={isPlot ? 'Rental Income' : 'Expected Rent'}
                value={isPlot ? 'N/A' : `${formatINR(result.monthlyRent)}/mo`}
                sub={isPlot ? 'Plots are not rented' : `${result.yieldPct}% gross yield`}
                tone="gold"
                icon="key"
              />
              {result.projections.map((p) => (
                <StatTile
                  key={p.years}
                  label={`Value in ${p.years} yr${p.years > 1 ? 's' : ''}`}
                  value={formatCompactINR(p.value)}
                  sub={`+${formatCompactINR(p.value - result.estimatedValue)}`}
                  icon="trending_up"
                />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Panel title="How We Got Here" icon="calculate" subtitle="Every factor applied to the base rate">
                {result.adjustments.map((a) => (
                  <DataRow key={a.label} label={a.label} value={a.value} />
                ))}
                <DataRow
                  label="Final rate / sq.ft."
                  value={formatINR(result.ratePerSqft)}
                  bold
                  tone="text-secondary"
                />
              </Panel>

              <Panel title="Locality Snapshot" icon="insights">
                <DataRow label="Micro-market" value={result.locality.name} />
                <DataRow
                  label="Prevailing rate"
                  value={`${formatINR(result.locality.baseRate)}/sq.ft.`}
                />
                <DataRow label="YoY appreciation" value={`${result.locality.growth}%`} tone="text-emerald-600" />
                <DataRow label="Gross rental yield" value={`${result.locality.rentalYield}%`} />
                <DataRow
                  label="Your rate vs locality"
                  value={`${result.ratePerSqft >= result.locality.baseRate ? '+' : ''}${(
                    ((result.ratePerSqft - result.locality.baseRate) / result.locality.baseRate) *
                    100
                  ).toFixed(1)}%`}
                  tone={
                    result.ratePerSqft >= result.locality.baseRate
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }
                  bold
                />
              </Panel>
            </div>

            {/* Detailed report CTA */}
            <Panel title="Want a Signed Valuation Report?" icon="description">
              {submitted ? (
                <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <span className="material-symbols-outlined text-emerald-600">check_circle</span>
                  <div>
                    <p className="font-bold text-sm text-emerald-800">Request noted</p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Head to our contact page and mention this valuation — our team will prepare a
                      detailed comparable-sales report for your property.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:text-secondary mt-2"
                    >
                      Go to Contact
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    This estimate uses locality rate cards. For a bank-grade valuation backed by
                    actual registered comparables in your tower or sector, our advisory team will
                    prepare one free of charge.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(true)}
                    className="w-full bg-secondary text-white py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all shadow-md cursor-pointer"
                  >
                    Request Detailed Report
                  </button>
                </>
              )}
            </Panel>

            <ToolDisclaimer>
              Rates shown are indicative market averages for the selected micro-market and are
              refreshed periodically. Actual transaction value depends on the specific project,
              tower, view, legal title, RERA status and negotiation. This is not a certified
              valuation for loan, tax or legal purposes.
            </ToolDisclaimer>
          </>
        )}
      </div>
    </div>
  );
};

/** Renders a multiplier as a readable +/- percentage. */
const pctLabel = (factor: number): string => {
  const pct = (factor - 1) * 100;
  if (Math.abs(pct) < 0.05) return 'No change';
  return `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`;
};

export default PropertyValuation;
