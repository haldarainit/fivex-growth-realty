'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  StatTile,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { formatINR, formatCompactINR } from '@/lib/finance';
import { PROPERTY_LOCALITIES, LocalityData } from '@/data/propertyRatesData';

export const PriceHeatmapTool: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'price' | 'yield' | 'growth'>('price');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'budget' | 'mid' | 'premium' | 'luxury'>('all');
  const [inspectLocality, setInspectLocality] = useState<LocalityData | null>(PROPERTY_LOCALITIES[0]);

  // Filtered heatmap items
  const filteredLocalities = useMemo(() => {
    return PROPERTY_LOCALITIES.filter((loc) => {
      const matchCity = selectedCity === 'all' || loc.cityId === selectedCity;
      let matchBudget = true;
      if (budgetFilter === 'budget') matchBudget = loc.avgPriceSqFt < 7000;
      if (budgetFilter === 'mid') matchBudget = loc.avgPriceSqFt >= 7000 && loc.avgPriceSqFt < 10000;
      if (budgetFilter === 'premium') matchBudget = loc.avgPriceSqFt >= 10000 && loc.avgPriceSqFt < 16000;
      if (budgetFilter === 'luxury') matchBudget = loc.avgPriceSqFt >= 16000;
      return matchCity && matchBudget;
    });
  }, [selectedCity, budgetFilter]);

  // Metric color assignment helper
  const getMetricColor = (loc: LocalityData) => {
    if (activeMetric === 'price') {
      if (loc.avgPriceSqFt >= 18000) return 'bg-purple-900 text-white border-purple-700';
      if (loc.avgPriceSqFt >= 12000) return 'bg-amber-600 text-white border-amber-500';
      if (loc.avgPriceSqFt >= 8000) return 'bg-emerald-700 text-white border-emerald-600';
      return 'bg-teal-600 text-white border-teal-500';
    }
    if (activeMetric === 'yield') {
      if (loc.rentalYieldPercent >= 4.0) return 'bg-emerald-700 text-white border-emerald-600';
      if (loc.rentalYieldPercent >= 3.5) return 'bg-emerald-600 text-white border-emerald-500';
      if (loc.rentalYieldPercent >= 3.0) return 'bg-teal-600 text-white border-teal-500';
      return 'bg-amber-600 text-white border-amber-500';
    }
    // Growth
    if (loc.growth3Y >= 65) return 'bg-indigo-700 text-white border-indigo-600';
    if (loc.growth3Y >= 45) return 'bg-emerald-700 text-white border-emerald-600';
    if (loc.growth3Y >= 35) return 'bg-teal-600 text-white border-teal-500';
    return 'bg-amber-600 text-white border-amber-500';
  };

  const getMetricDisplayValue = (loc: LocalityData) => {
    if (activeMetric === 'price') return `${formatINR(loc.avgPriceSqFt)}/sq.ft`;
    if (activeMetric === 'yield') return `${loc.rentalYieldPercent}% Yield`;
    return `+${loc.growth3Y}% 3Y Growth`;
  };

  return (
    <div className="space-y-8">
      {/* Heatmap Control Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-5 pb-5 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-secondary">
                Live Heatmap Visualization
              </span>
            </div>
            <h2 className="font-display font-bold text-lg sm:text-2xl text-primary">
              NCR Real Estate Intensity Heatmap
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Select visual layers to spot capital appreciation hubs and high-yield cash-flow sectors.
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div className="flex items-center gap-1.5 bg-surface-container-low p-1.5 rounded-2xl border border-gray-200 self-start lg:self-center">
            <button
              type="button"
              onClick={() => setActiveMetric('price')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeMetric === 'price'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-primary/70 hover:text-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-sm">sell</span>
              Capital Value (₹/sqft)
            </button>
            <button
              type="button"
              onClick={() => setActiveMetric('yield')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeMetric === 'yield'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-primary/70 hover:text-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-sm">percent</span>
              Rental Yield (%)
            </button>
            <button
              type="button"
              onClick={() => setActiveMetric('growth')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeMetric === 'growth'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-primary/70 hover:text-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-sm">trending_up</span>
              3-Year Growth (%)
            </button>
          </div>
        </div>

        {/* Filters: City & Budget */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* City filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'all', label: 'All NCR' },
              { id: 'noida', label: 'Noida' },
              { id: 'greater-noida', label: 'Greater Noida' },
              { id: 'yamuna-exp', label: 'Yamuna Exp.' },
              { id: 'gurugram', label: 'Gurugram' },
              { id: 'ghaziabad', label: 'Ghaziabad' },
              { id: 'delhi', label: 'Delhi' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCity(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCity === c.id
                    ? 'bg-secondary text-white font-bold'
                    : 'bg-surface-container-low text-primary/70 hover:bg-gray-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Budget filter */}
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[10px] font-bold uppercase text-on-surface-variant/70 mr-1">
              Budget:
            </span>
            {[
              { id: 'all', label: 'All' },
              { id: 'budget', label: '< ₹7k' },
              { id: 'mid', label: '₹7k–10k' },
              { id: 'premium', label: '₹10k–16k' },
              { id: 'luxury', label: '₹16k+' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBudgetFilter(b.id as any)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  budgetFilter === b.id
                    ? 'bg-primary text-white font-bold'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap Grid & Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Heatmap Tile Matrix */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Sector Heatmap Grid ({filteredLocalities.length} Localities)
            </p>
            <div className="flex items-center gap-2 text-[10px] text-on-surface-variant">
              <span>Color intensity:</span>
              <span className="inline-block w-2.5 h-2.5 rounded-sm bg-teal-600" /> Lower
              <span className="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-700" /> High
              <span className="inline-block w-2.5 h-2.5 rounded-sm bg-purple-900" /> Prime
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {filteredLocalities.map((loc) => {
              const isInspected = inspectLocality?.id === loc.id;
              const colorClass = getMetricColor(loc);
              const displayVal = getMetricDisplayValue(loc);

              return (
                <div
                  key={loc.id}
                  onClick={() => setInspectLocality(loc)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all relative overflow-hidden group ${
                    isInspected
                      ? 'ring-2 ring-secondary shadow-lg scale-[1.02]'
                      : 'hover:shadow-md hover:scale-[1.01]'
                  } ${colorClass}`}
                >
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-85 block truncate">
                        {loc.cityName}
                      </span>
                      <h4 className="font-display font-bold text-sm leading-tight group-hover:underline truncate">
                        {loc.name}
                      </h4>
                    </div>
                    <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {loc.demandRating}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-white/20 mt-3 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] opacity-75 block">Active Layer:</span>
                      <span className="font-display font-extrabold text-base tracking-tight">
                        {displayVal}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-sm opacity-60 group-hover:translate-x-0.5 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Heatmap Inspector Panel (Col 4) */}
        <div className="lg:col-span-4 sticky top-24">
          {inspectLocality ? (
            <Panel
              title={inspectLocality.name}
              icon="pin_drop"
              subtitle={`${inspectLocality.cityName} · ${inspectLocality.subRegion}`}
            >
              <div className="space-y-3 mb-5">
                <StatTile
                  label="Average Price"
                  value={formatINR(inspectLocality.avgPriceSqFt) + '/sq.ft'}
                  sub={`Range: ${formatINR(inspectLocality.minPriceSqFt)} – ${formatINR(inspectLocality.maxPriceSqFt)}`}
                  tone="dark"
                  icon="sell"
                />
                <div className="grid grid-cols-2 gap-2">
                  <StatTile
                    label="3Y Capital Growth"
                    value={`+${inspectLocality.growth3Y}%`}
                    sub={`${inspectLocality.growth1Y}% in 12M`}
                    tone="positive"
                    icon="trending_up"
                  />
                  <StatTile
                    label="Gross Rental Yield"
                    value={`${inspectLocality.rentalYieldPercent}%`}
                    sub={`~${formatINR(inspectLocality.avgMonthlyRent1000SqFt)}/mo`}
                    tone="gold"
                    icon="percent"
                  />
                </div>
              </div>

              {/* Key growth drivers */}
              <div className="mb-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                  Infrastructure Catalysts:
                </p>
                <ul className="space-y-1.5">
                  {inspectLocality.keyDrivers.map((driver) => (
                    <li
                      key={driver}
                      className="text-xs text-on-surface-variant flex items-start gap-1.5"
                    >
                      <span className="material-symbols-outlined text-xs text-secondary flex-shrink-0 mt-0.5">
                        check
                      </span>
                      <span>{driver}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Top Projects */}
              <div className="mb-6 pt-3 border-t border-gray-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                  Top Verified Projects:
                </p>
                <div className="space-y-1.5">
                  {inspectLocality.topProjects.map((p) => (
                    <div
                      key={p.name}
                      className="p-2 rounded-lg bg-surface-container-low text-xs flex justify-between items-center"
                    >
                      <div>
                        <span className="font-bold text-primary block">{p.name}</span>
                        <span className="text-[10px] text-gray-500">{p.developer}</span>
                      </div>
                      <span className="font-bold text-secondary text-[11px]">{p.rate}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href={`/tools/property-rates`}
                  className="block w-full text-center bg-primary text-white py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-colors"
                >
                  View Full Rates Report
                </Link>
                <Link
                  href="/contact"
                  className="block w-full text-center bg-secondary/15 text-secondary border border-secondary/40 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary/25 transition-colors"
                >
                  Schedule Site Tour
                </Link>
              </div>
            </Panel>
          ) : (
            <Panel title="Select a Sector">
              <p className="text-xs text-on-surface-variant">
                Click any sector tile on the heatmap to view in-depth market intelligence.
              </p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
};

export default PriceHeatmapTool;
