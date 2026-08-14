import React from 'react';
import Link from 'next/link';
import {
  ContentBullet,
  ContentTable,
  ToolContent,
  ToolContentSection,
  ToolFaqItem,
} from '@/data/toolContentData';

// Justified body copy with hyphenation, which keeps the word spacing even
// instead of opening up rivers of white space between words.
const PROSE = 'text-justify hyphens-auto';

// ─── Table ───────────────────────────────────────────────────────────────────

const InfoTable: React.FC<{ table: ContentTable }> = ({ table }) => (
  <figure className="mt-5">
    <div className="overflow-x-auto rounded-xl border border-outline-variant/40">
      <table className="w-full text-left border-collapse min-w-[520px]">
        <thead>
          <tr className="bg-primary text-white">
            {table.headers.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-wide whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr
              key={row[0]}
              className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low/70'}
            >
              {row.map((cell, j) => (
                <td
                  key={`${row[0]}-${j}`}
                  className={`px-4 py-3 text-xs leading-relaxed align-top border-t border-outline-variant/25 ${
                    j === 0 ? 'font-bold text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.caption && (
      <figcaption className="text-[11px] text-on-surface-variant/80 mt-2 italic">
        {table.caption}
      </figcaption>
    )}
  </figure>
);

// ─── Bullet list ─────────────────────────────────────────────────────────────

const BulletList: React.FC<{ bullets: ContentBullet[] }> = ({ bullets }) => (
  <ul className="space-y-4 mt-5">
    {bullets.map((b) => (
      <li key={b.title} className="flex gap-3">
        <span className="material-symbols-outlined text-secondary text-lg flex-shrink-0 mt-0.5">
          check_circle
        </span>
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-primary leading-snug">{b.title}</p>
          <p className={`text-sm text-on-surface-variant leading-relaxed mt-1 ${PROSE}`}>
            {b.body}
          </p>
        </div>
      </li>
    ))}
  </ul>
);

// ─── Single content section ──────────────────────────────────────────────────

const Section: React.FC<{ section: ToolContentSection }> = ({ section }) => (
  <section
    id={section.id}
    className="scroll-mt-28 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8"
  >
    <div className="flex items-start gap-3">
      <span className="w-9 h-9 rounded-xl bg-secondary/12 flex items-center justify-center flex-shrink-0">
        <span className="material-symbols-outlined text-secondary text-lg">{section.icon}</span>
      </span>
      <h3 className="font-display font-bold text-lg sm:text-xl text-primary leading-snug pt-1">
        {section.heading}
      </h3>
    </div>

    {section.paragraphs?.map((p) => (
      <p
        key={p.slice(0, 40)}
        className={`text-sm text-on-surface-variant leading-relaxed mt-4 ${PROSE}`}
      >
        {p}
      </p>
    ))}

    {section.bullets && <BulletList bullets={section.bullets} />}
    {section.table && <InfoTable table={section.table} />}
  </section>
);

// ─── FAQ accordion (native details — no JavaScript required) ─────────────────

const FaqAccordion: React.FC<{ faqs: ToolFaqItem[] }> = ({ faqs }) => (
  <div className="space-y-3">
    {faqs.map((faq) => (
      <details
        key={faq.question}
        className="group bg-white rounded-2xl border border-outline-variant/25 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      >
        <summary className="flex justify-between items-center gap-4 p-5 sm:p-6 cursor-pointer select-none">
          <h3 className="font-display font-bold text-sm sm:text-base text-primary leading-snug">
            {faq.question}
          </h3>
          <span className="material-symbols-outlined text-secondary transition-transform duration-300 expand-icon flex-shrink-0 text-xl">
            expand_more
          </span>
        </summary>
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
          <p
            className={`text-sm text-on-surface-variant leading-relaxed whitespace-pre-line border-t border-outline-variant/25 pt-4 ${PROSE}`}
          >
            {faq.answer}
          </p>
        </div>
      </details>
    ))}
  </div>
);

// ─── Table of contents ───────────────────────────────────────────────────────

/**
 * Sticky sidebar rail. The contents card sits at the top and an advisory
 * panel grows to fill whatever height is left, so the column reads as a
 * deliberate rail rather than a short card stranded above empty space.
 */
const SidebarRail: React.FC<{ sections: ToolContentSection[]; toolTitle: string }> = ({
  sections,
  toolTitle,
}) => (
  <div className="hidden lg:flex flex-col gap-4 sticky top-24 h-[calc(100vh-8rem)]">
    <nav
      aria-label="On this page"
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex-shrink-0 overflow-y-auto"
    >
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-on-surface-variant mb-3">
        On This Page
      </p>
      <ul className="space-y-1">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="flex items-start gap-2 px-2 py-1.5 rounded-lg text-xs font-semibold text-primary/75 hover:text-secondary hover:bg-secondary/5 transition-colors"
            >
              <span className="material-symbols-outlined text-sm text-secondary flex-shrink-0 mt-px">
                {s.icon}
              </span>
              <span className="leading-snug">{s.heading}</span>
            </a>
          </li>
        ))}
        <li className="pt-1 mt-1 border-t border-gray-100">
          <a
            href="#faqs"
            className="flex items-start gap-2 px-2 py-1.5 rounded-lg text-xs font-semibold text-primary/75 hover:text-secondary hover:bg-secondary/5 transition-colors"
          >
            <span className="material-symbols-outlined text-sm text-secondary flex-shrink-0 mt-px">
              quiz
            </span>
            <span className="leading-snug">Frequently Asked Questions</span>
          </a>
        </li>
      </ul>
    </nav>

    {/* Fills the remaining height of the rail */}
    <div className="relative flex-1 min-h-[220px] overflow-hidden rounded-2xl bg-primary text-white p-5 flex flex-col justify-center">
      <div
        className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full bg-secondary/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <span className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-secondary text-xl">support_agent</span>
        </span>
        <p className="font-display font-bold text-base leading-snug">
          Want this checked by an expert?
        </p>
        <p className="text-xs text-white/75 leading-relaxed mt-2">
          Our RERA-registered advisors will validate your {toolTitle.toLowerCase()} result against
          live inventory and current bank rates — at no cost.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 w-full bg-secondary text-white mt-4 py-2.5 rounded-xl font-extrabold text-[11px] uppercase tracking-wider hover:brightness-110 active:scale-[0.98] transition-all"
        >
          Talk to an Advisor
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
    </div>
  </div>
);

// ─── Public component ────────────────────────────────────────────────────────

/**
 * Long-form guidance and FAQs rendered beneath a tool. Emits FAQPage
 * structured data so the questions are eligible for rich results.
 */
export const ToolInfoSections: React.FC<{ content: ToolContent; toolTitle: string }> = ({
  content,
  toolTitle,
}) => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    name: `${toolTitle} — Frequently Asked Questions`,
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <section className="bg-surface-container-low border-t border-gray-100">
      <div className="px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto py-12 lg:py-16">
        {/* Intro — spans the full content width */}
        <header>
          <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px]">
            Guide
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-primary mt-3 leading-tight max-w-4xl">
            {content.intro.heading}
          </h2>
          <div className="w-20 h-1 bg-secondary mt-5 mb-6" />
          {content.intro.paragraphs.map((p) => (
            <p
              key={p.slice(0, 40)}
              className={`text-sm sm:text-base text-on-surface-variant leading-relaxed mb-4 ${PROSE}`}
            >
              {p}
            </p>
          ))}
        </header>

        {/* Content + sticky rail. The grid must stay stretch-aligned: the aside
            needs to be as tall as the content column, or the sticky rail has no
            room to travel and scrolls away with it. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-10">
          <aside className="lg:col-span-3">
            <SidebarRail sections={content.sections} toolTitle={toolTitle} />
          </aside>

          <div className="lg:col-span-9 space-y-5">
            {content.sections.map((section) => (
              <Section key={section.id} section={section} />
            ))}

            {/* FAQs */}
            <div id="faqs" className="scroll-mt-28 pt-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-9 rounded-xl bg-secondary/12 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-secondary text-lg">quiz</span>
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-primary">
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion faqs={content.faqs} />
            </div>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
};

export default ToolInfoSections;
