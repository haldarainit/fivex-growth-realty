import React from 'react';
import Link from 'next/link';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import ToolCard from '@/components/tools/ToolCard';
import ToolInfoSections from '@/components/tools/ToolInfoSections';
import { PropertyTool, propertyTools } from '@/data/toolsData';
import { getToolContent } from '@/data/toolContentData';

const ToolHero: React.FC<{ tool: PropertyTool }> = ({ tool }) => (
  <section className="relative bg-primary text-white overflow-hidden">
    <div className="absolute inset-0 hero-gradient" />
    <div
      className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
      aria-hidden="true"
    />
    <div className="relative z-10 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-12 lg:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[11px] font-semibold text-white/60 mb-5 flex-wrap">
        <Link href="/" className="hover:text-secondary transition-colors">
          Home
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link href="/tools" className="hover:text-secondary transition-colors">
          Tools &amp; Calculators
        </Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-secondary">{tool.shortTitle}</span>
      </nav>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-secondary/20 border border-secondary/30 flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-2xl lg:text-3xl text-secondary">
            {tool.icon}
          </span>
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight">
            {tool.title}
          </h1>
          <p className="text-secondary font-semibold text-sm mt-1.5">{tool.tagline}</p>
        </div>
      </div>

      <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-3xl mt-5">
        {tool.description}
      </p>

      <ul className="flex flex-wrap gap-2 mt-6">
        {tool.highlights.map((h) => (
          <li
            key={h}
            className="flex items-center gap-1.5 text-[11px] font-bold text-white/90 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-sm text-secondary">check</span>
            {h}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const ToolCTA: React.FC = () => (
  <section className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-12">
    <div className="relative overflow-hidden rounded-3xl bg-primary text-white p-7 sm:p-10">
      <div
        className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-secondary/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug">
            Numbers are a starting point. Let&apos;s talk about your actual deal.
          </h2>
          <p className="text-white/75 text-sm mt-2.5 leading-relaxed">
            Our RERA-registered advisors will validate these figures against live inventory,
            developer payment plans and current bank rates — at no cost to you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 flex-shrink-0">
          <Link
            href="/contact"
            className="bg-secondary text-white px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-lg whitespace-nowrap"
          >
            Talk to an Advisor
          </Link>
          <Link
            href="/projects"
            className="bg-white/10 border border-white/20 text-white px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-white/20 active:scale-95 transition-all whitespace-nowrap"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const RelatedTools: React.FC<{ currentSlug: string }> = ({ currentSlug }) => {
  const others = propertyTools.filter((t) => t.slug !== currentSlug);
  return (
    <section className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto pb-4">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="font-display font-bold text-lg sm:text-xl text-primary">
          More Free Tools
        </h2>
        <Link
          href="/tools"
          className="text-xs font-bold text-secondary hover:underline flex items-center gap-1 flex-shrink-0"
        >
          View All
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {others.map((t) => (
          <ToolCard key={t.id} tool={t} compact />
        ))}
      </div>
    </section>
  );
};

/**
 * Shared chrome for every tool page: header, hero, the tool itself,
 * a cross-sell strip and the site footer.
 */
export const ToolPageShell: React.FC<{
  tool: PropertyTool;
  children: React.ReactNode;
}> = ({ tool, children }) => {
  const content = getToolContent(tool.slug);

  return (
    <>
      <Header />
      <main className="flex-grow pt-[72px] sm:pt-[84px]">
        <ToolHero tool={tool} />
        <div className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-8 lg:py-10">
          {children}
        </div>
        {content && <ToolInfoSections content={content} toolTitle={tool.title} />}
        <div className="pt-12">
          <RelatedTools currentSlug={tool.slug} />
        </div>
        <ToolCTA />
      </main>
      <Footer />
    </>
  );
};

export default ToolPageShell;
