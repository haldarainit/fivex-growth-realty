'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import ToolCard from '@/components/tools/ToolCard';
import { propertyTools } from '@/data/toolsData';

const STEPS = [
  {
    icon: 'tune',
    title: 'Enter your numbers',
    body: 'Every tool works instantly in your browser. Nothing is stored, and no sign-up is needed.',
  },
  {
    icon: 'insights',
    title: 'See the full working',
    body: 'We show every assumption and every factor applied, so you can sanity-check the result yourself.',
  },
  {
    icon: 'support_agent',
    title: 'Validate with an advisor',
    body: 'Bring the output to our team and we will pressure-test it against live inventory and current bank rates.',
  },
];

type CategoryFilter = 'all' | 'financial' | 'legal' | 'market' | 'guides';

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTools = useMemo(() => {
    return propertyTools.filter((tool) => {
      // Category filter logic
      let matchesCat = true;
      if (activeCategory === 'financial') {
        matchesCat = ['buy-vs-rent', 'stamp-duty', 'affordability', 'property-valuation'].includes(
          tool.id
        );
      } else if (activeCategory === 'legal') {
        matchesCat = [
          'title-search',
          'litigation-search',
          'property-legal-services',
          'escrow-services',
        ].includes(tool.id);
      } else if (activeCategory === 'market') {
        matchesCat = ['property-rates', 'price-heatmap'].includes(tool.id);
      } else if (activeCategory === 'guides') {
        matchesCat = ['buyer-guide', 'vastu', 'rent-agreement'].includes(tool.id);
      }

      // Search query logic
      const matchesSearch =
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <Header />
      <main className="flex-grow pt-[72px] sm:pt-[84px]">
        {/* Hero */}
        <section className="relative bg-primary text-white overflow-hidden">
          <div className="absolute inset-0 hero-gradient" />
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-14 lg:py-20">
            <span className="inline-block px-4 py-1 bg-secondary/20 border border-secondary/30 text-secondary text-[11px] font-extrabold rounded-full mb-5 uppercase tracking-wider">
              Free · No Sign-up · Complete Suite
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
              Real Estate Tools &amp; Legal Calculators
            </h1>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-2xl mt-5">
              Comprehensive decision tools, rate cards, title verification checklists, and legal
              calculators — built on the exact frameworks used across live real estate transactions
              in Delhi NCR, Noida, Greater Noida, Yamuna Expressway, and Gurugram.
            </p>
            <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-white/15">
              {[
                { value: '13', label: 'Free Working Tools' },
                { value: '50+', label: 'Micro-Markets Covered' },
                { value: '30-Yr', label: 'Title Chain Audit' },
                { value: '0', label: 'Data Stored' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display font-extrabold text-2xl text-secondary">{s.value}</p>
                  <p className="text-[11px] uppercase tracking-wide text-white/60 font-bold mt-0.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filter bar & Search */}
        <section className="bg-surface-container-low border-b border-gray-200">
          <div className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
              {[
                { id: 'all', label: 'All Tools (13)' },
                { id: 'financial', label: 'Financial & Calculators' },
                { id: 'legal', label: 'Legal & Title Due Diligence' },
                { id: 'market', label: 'Rates & Heatmaps' },
                { id: 'guides', label: 'Guides & Vastu' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id as CategoryFilter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    activeCategory === cat.id
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-primary/75 border-gray-200 hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search calculator or tool..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:border-secondary transition-colors"
              />
            </div>
          </div>
        </section>

        {/* Tool grid */}
        <section className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}

            {/* Advisory card */}
            <div className="bg-primary text-white rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute -bottom-16 -right-10 w-52 h-52 rounded-full bg-secondary/15 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl text-secondary">
                    support_agent
                  </span>
                </div>
                <h3 className="font-display font-bold text-base">Need something bespoke?</h3>
                <p className="text-xs text-white/75 leading-relaxed mt-2.5">
                  Rental yield modelling, 30-year title audit, builder payment-plan negotiation, or
                  portfolio review — our RERA-registered advisors will assist at zero cost.
                </p>
              </div>
              <Link
                href="/contact"
                className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-secondary hover:gap-2 transition-all mt-5"
              >
                Talk to an Advisor
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-surface-container-low border-y border-gray-100">
          <div className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-12 lg:py-16">
            <h2 className="font-display font-bold text-2xl text-primary text-center">
              How These Tools Work
            </h2>
            <p className="text-sm text-on-surface-variant text-center max-w-xl mx-auto mt-3">
              No black boxes. Every calculator shows its assumptions and legal references so you can
              verify the results yourself.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
              {STEPS.map((step, i) => (
                <div key={step.title} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-secondary">{step.icon}</span>
                  </div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-secondary mb-1.5">
                    Step {i + 1}
                  </p>
                  <h3 className="font-display font-bold text-sm text-primary">{step.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-2 max-w-xs mx-auto">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
