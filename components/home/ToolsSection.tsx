import React from 'react';
import Link from 'next/link';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import { propertyTools, toolAccentClasses, toolHref } from '@/data/toolsData';

export const ToolsSection: React.FC = () => {
  return (
    <SectionContainer id="tools" bgStyle="bg-white relative overflow-hidden">
      <div
        className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <SectionHeader
          badge="Tools & Calculators"
          title="Decide With Numbers, Not Guesswork"
          subtitle="Five free calculators that answer the questions every buyer, seller and tenant asks before signing. No sign-up, no data stored."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {propertyTools.map((tool) => {
            const accent = toolAccentClasses[tool.accent];
            return (
              <Link
                key={tool.id}
                href={toolHref(tool)}
                className={`group relative flex flex-col bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${accent.ring}`}
              >
                {tool.badge && (
                  <span className="absolute top-5 right-5 text-[9px] font-extrabold uppercase tracking-wider bg-secondary/15 text-secondary px-2 py-0.5 rounded-full">
                    {tool.badge}
                  </span>
                )}

                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${accent.iconBg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <span className={`material-symbols-outlined text-2xl ${accent.iconText}`}>
                    {tool.icon}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-primary group-hover:text-secondary transition-colors leading-snug">
                  {tool.title}
                </h3>
                <p className="text-sm text-secondary font-semibold mt-1.5">{tool.tagline}</p>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-3 flex-grow">
                  {tool.description}
                </p>

                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary group-hover:text-secondary transition-colors mt-5 uppercase tracking-wide">
                  Try It Free
                  <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </span>
              </Link>
            );
          })}

          {/* Sixth slot: link through to the full tools hub */}
          <Link
            href="/tools"
            className="group relative flex flex-col justify-between bg-primary text-white rounded-2xl p-6 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full bg-secondary/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                <span className="material-symbols-outlined text-2xl text-secondary">apps</span>
              </div>
              <h3 className="font-display font-bold text-lg leading-snug">
                All Tools in One Place
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mt-3">
                Browse every calculator, see how each one works, and get an advisor to validate the
                output against live inventory and current bank rates.
              </p>
            </div>
            <span className="relative z-10 inline-flex items-center gap-1.5 text-xs font-extrabold text-secondary mt-5 uppercase tracking-wide">
              Explore All Tools
              <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </span>
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
};

export default ToolsSection;
