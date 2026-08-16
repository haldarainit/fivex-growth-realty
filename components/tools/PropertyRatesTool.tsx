'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { formatINR } from '@/lib/finance';
import {
  PROPERTY_LOCALITIES,
  CITY_OPTIONS,
  LocalityData,
} from '@/data/propertyRatesData';

export const PropertyRatesTool: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLocalityId, setSelectedLocalityId] = useState<string>('noida-sec-150');
  const [sortBy, setSortBy] = useState<'price' | 'growth' | 'yield'>('growth');

  // Filter localities
  const filteredLocalities = useMemo(() => {
    return PROPERTY_LOCALITIES.filter((loc) => {
      const matchesCity = selectedCity === 'all' || loc.cityId === selectedCity;
      const matchesSearch =
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.cityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.subRegion.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCity && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'growth') return b.growth3Y - a.growth3Y;
      if (sortBy === 'yield') return b.rentalYieldPercent - a.rentalYieldPercent;
      return b.avgPriceSqFt - a.avgPriceSqFt;
    });
  }, [selectedCity, searchQuery, sortBy]);

  // Selected Locality details
  const activeLocality: LocalityData = useMemo(() => {
    return (
      PROPERTY_LOCALITIES.find((l) => l.id === selectedLocalityId) ||
      filteredLocalities[0] ||
      PROPERTY_LOCALITIES[0]
    );
  }, [selectedLocalityId, filteredLocalities]);

  // Max price in quarterly trend to calculate chart bar heights
  const maxTrendRate = useMemo(() => {
    if (!activeLocality.quarterlyTrends?.length) return 15000;
    return Math.max(...activeLocality.quarterlyTrends.map((t) => t.rate)) * 1.15;
  }, [activeLocality]);

  return (
    <div className="space-y-8">
      {/* Header controls & city pills */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-primary">
              Delhi NCR Micro-Market Rate Card
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Live per sq.ft property rates, 3-year capital appreciation, and rental yields.
            </p>
          </div>

          {/* Search box & sort */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sector or corridor..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-surface-container-low border border-gray-200 rounded-xl outline-none focus:border-secondary transition-colors"
              />
            </div>

            <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-xl border border-gray-200 text-xs">
              <span className="text-[10px] font-extrabold uppercase px-2 text-on-surface-variant/70">
                Sort:
              </span>
              <button
                type="button"
                onClick={() => setSortBy('growth')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  sortBy === 'growth'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-primary/70 hover:text-secondary'
                }`}
              >
                Growth
              </button>
              <button
                type="button"
                onClick={() => setSortBy('price')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  sortBy === 'price'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-primary/70 hover:text-secondary'
                }`}
              >
                Price
              </button>
              <button
                type="button"
                onClick={() => setSortBy('yield')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  sortBy === 'yield'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-primary/70 hover:text-secondary'
                }`}
              >
                Yield
              </button>
            </div>
          </div>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CITY_OPTIONS.map((city) => {
            const active = selectedCity === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => setSelectedCity(city.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? 'bg-secondary text-white border-secondary shadow-sm'
                    : 'bg-surface-container-low/80 text-primary/80 border-gray-200 hover:border-secondary hover:text-secondary'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Locality List (Col 5) & Selected Locality Deep Dive (Col 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Locality Selector List */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant px-1 flex items-center justify-between">
            <span>Micro-Markets ({filteredLocalities.length})</span>
            <span className="text-secondary font-bold">Select to inspect</span>
          </p>

          <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredLocalities.map((loc) => {
              const isSelected = loc.id === activeLocality.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLocalityId(loc.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-secondary shadow-md ring-2 ring-secondary/20'
                      : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <h4 className="font-display font-bold text-sm text-primary leading-tight">
                        {loc.name}
                      </h4>
                      <p className="text-[11px] text-on-surface-variant mt-0.5">
                        {loc.cityName} · {loc.subRegion}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide flex-shrink-0 ${
                        loc.priceCategory === 'Ultra Luxury'
                          ? 'bg-purple-100 text-purple-800'
                          : loc.priceCategory === 'Premium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {loc.priceCategory}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <div>
                      <span className="text-on-surface-variant text-[11px]">Avg. Price: </span>
                      <span className="font-bold text-primary font-display">
                        {formatINR(loc.avgPriceSqFt)}/sq.ft
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-700 font-extrabold text-[11px] bg-emerald-50 px-2 py-0.5 rounded-md">
                        +{loc.growth3Y}% (3Y)
                      </span>
                      <span className="text-secondary font-bold text-[11px]">
                        {loc.rentalYieldPercent}% Yield
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Locality Deep Dive */}
        <div className="lg:col-span-7 space-y-6">
          <Panel
            title={`${activeLocality.name} — Market Intelligence`}
            icon="analytics"
            subtitle={`${activeLocality.cityName} · ${activeLocality.subRegion}`}
          >
            {/* Top Stat Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <StatTile
                label="Avg Price"
                value={`${formatINR(activeLocality.avgPriceSqFt)}`}
                sub="Per sq.ft Carpet"
                tone="dark"
                icon="sell"
              />
              <StatTile
                label="3Y Appreciation"
                value={`+${activeLocality.growth3Y}%`}
                sub={`${activeLocality.growth5Y}% 5Y CAGR`}
                tone="positive"
                icon="trending_up"
              />
              <StatTile
                label="Rental Yield"
                value={`${activeLocality.rentalYieldPercent}%`}
                sub="Gross Annual"
                tone="gold"
                icon="percent"
              />
              <StatTile
                label="Avg Rent (1k sqft)"
                value={formatINR(activeLocality.avgMonthlyRent1000SqFt)}
                sub="Per Month"
                tone="default"
                icon="home_work"
              />
            </div>

            {/* Quarterly Price Trajectory Chart */}
            <div className="bg-surface-container-low/70 rounded-2xl p-5 border border-gray-100 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-xs sm:text-sm text-primary">
                    Historical Quarterly Price Movement (₹/sq.ft)
                  </h3>
                  <p className="text-[11px] text-on-surface-variant">
                    Actual registered transaction average over 6 quarters
                  </p>
                </div>
                <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  +{activeLocality.growth1Y}% in last 12M
                </span>
              </div>

              {/* Bar Chart Visualizer */}
              <div className="grid grid-cols-6 gap-2 sm:gap-3 items-end h-40 pt-4 px-2">
                {activeLocality.quarterlyTrends.map((trend) => {
                  const heightPercent = Math.round((trend.rate / maxTrendRate) * 100);
                  return (
                    <div
                      key={trend.quarter}
                      className="flex flex-col items-center justify-end h-full group"
                    >
                      <span className="text-[10px] font-bold text-primary mb-1 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums whitespace-nowrap">
                        {formatINR(trend.rate)}
                      </span>
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500 group-hover:brightness-110 shadow-sm"
                      />
                      <span className="text-[9px] sm:text-[10px] text-on-surface-variant font-semibold mt-2 text-center truncate w-full">
                        {trend.quarter}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Range & Key Drivers */}
            <div className="space-y-4 mb-6">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-secondary">
                    price_change
                  </span>
                  Locality Price Spread
                </h4>
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-on-surface-variant">Entry / Budget:</span>
                  <span className="text-primary font-bold">
                    {formatINR(activeLocality.minPriceSqFt)}/sq.ft
                  </span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-secondary h-full rounded-full w-full" />
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-on-surface-variant">Luxury / High-End:</span>
                  <span className="text-primary font-bold">
                    {formatINR(activeLocality.maxPriceSqFt)}/sq.ft
                  </span>
                </div>
              </div>

              {/* Key Drivers */}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-primary mb-2.5 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-secondary">
                    near_me
                  </span>
                  Key Infrastructure & Growth Drivers
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeLocality.keyDrivers.map((driver) => (
                    <li
                      key={driver}
                      className="flex items-start gap-2 text-xs text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-sm text-secondary flex-shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{driver}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Top Projects in Locality */}
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-secondary">apartment</span>
                Benchmark Projects in {activeLocality.name}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeLocality.topProjects.map((p) => (
                  <div
                    key={p.name}
                    className="bg-surface-container-low/80 p-3 rounded-xl border border-gray-100"
                  >
                    <p className="font-display font-bold text-xs text-primary leading-tight">
                      {p.name}
                    </p>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">{p.developer}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200/60 text-[11px]">
                      <span className="font-bold text-secondary">{p.rate}</span>
                      <span className="text-[10px] text-gray-500">{p.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <Link
                href="/tools/online-property-valuation"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-colors text-center"
              >
                Value Your Property in {activeLocality.name}
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 bg-secondary text-white py-3 px-5 rounded-xl font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center whitespace-nowrap"
              >
                Request Inventory List
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default PropertyRatesTool;
