'use client';

import React, { useMemo, useState } from 'react';
import { Panel, SelectField, ToolDisclaimer } from '@/components/tools/ToolControls';
import {
  Direction,
  directions,
  vastuZones,
  statusMeta,
  scoreVerdict,
  VastuStatus,
} from '@/data/vastuData';

const NOT_APPLICABLE = 'na';

type Answers = Record<string, string>;

const initialAnswers: Answers = vastuZones.reduce((acc, zone) => {
  acc[zone.id] = zone.optional ? NOT_APPLICABLE : zone.ideal[0];
  return acc;
}, {} as Answers);

export const VastuCalculator: React.FC = () => {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);

  const setAnswer = (zoneId: string, value: string) =>
    setAnswers((prev) => ({ ...prev, [zoneId]: value }));

  const result = useMemo(() => {
    const evaluations = vastuZones.map((zone) => {
      const answer = answers[zone.id];
      if (!answer || answer === NOT_APPLICABLE) {
        return { zone, answer: null, status: null as VastuStatus | null, points: 0 };
      }

      const direction = answer as Direction;

      if (zone.ideal.includes(direction)) {
        return { zone, answer: direction, status: 'ideal' as VastuStatus, points: zone.weight };
      }
      if (zone.acceptable.includes(direction)) {
        return {
          zone,
          answer: direction,
          status: 'acceptable' as VastuStatus,
          points: zone.weight * 0.6,
        };
      }
      return { zone, answer: direction, status: 'avoid' as VastuStatus, points: 0 };
    });

    // Unanswered zones are excluded from both sides of the ratio.
    const earned = evaluations.reduce((sum, e) => sum + e.points, 0);
    const possible = evaluations.reduce(
      (sum, e) => (e.status ? sum + e.zone.weight : sum),
      0
    );

    const score = possible > 0 ? Math.round((earned / possible) * 100) : 0;
    const answered = evaluations.filter((e) => e.status !== null);
    const flaws = answered.filter((e) => e.status !== 'ideal');

    return { evaluations, answered, flaws, score, verdict: scoreVerdict(score) };
  }, [answers]);

  const optionsFor = (zoneId: string) => {
    const zone = vastuZones.find((z) => z.id === zoneId)!;
    const dirs = directions.filter((d) => d.id !== 'center' || zone.allowCenter);
    const base = dirs.map((d) => ({ value: d.id, label: d.label }));
    return zone.optional
      ? [{ value: NOT_APPLICABLE, label: "Don't have / Not sure" }, ...base]
      : base;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* ─── Inputs ─────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 space-y-6">
        <Panel
          title="Where Does Each Zone Sit?"
          icon="explore"
          subtitle="Stand in the centre of your home with a compass and note which direction each area falls in."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vastuZones.map((zone) => (
              <div key={zone.id}>
                <SelectField
                  label={zone.label}
                  value={answers[zone.id] ?? NOT_APPLICABLE}
                  onChange={(v) => setAnswer(zone.id, v)}
                  options={optionsFor(zone.id)}
                />
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setAnswers(initialAnswers)}
              className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              Reset to defaults
            </button>
          </div>
        </Panel>

        <Panel title="Direction Reference" icon="navigation">
          <CompassDiagram />
          <p className="text-[11px] text-on-surface-variant leading-relaxed mt-4">
            Face the main entrance from inside your home. Use the compass on your phone to identify
            true North, then map each room to the nearest of the eight directions. The centre of the
            home is called the <strong className="text-primary">Brahmasthan</strong> and is best
            left open.
          </p>
        </Panel>
      </div>

      {/* ─── Results ────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 space-y-6">
        {/* Score */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6">
          <ScoreGauge score={result.score} />
          <div className="text-center sm:text-left min-w-0">
            <h2 className={`font-display font-extrabold text-2xl ${result.verdict.tone}`}>
              {result.verdict.title}
            </h2>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
              {result.verdict.blurb}
            </p>
            <div className="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
              <span className="text-[10px] font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200">
                {result.answered.filter((e) => e.status === 'ideal').length} Ideal
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full border border-amber-200">
                {result.answered.filter((e) => e.status === 'acceptable').length} Acceptable
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide bg-red-50 text-red-700 px-2.5 py-1 rounded-full border border-red-200">
                {result.answered.filter((e) => e.status === 'avoid').length} Need Remedy
              </span>
            </div>
          </div>
        </div>

        {/* Zone by zone */}
        <Panel title="Zone-by-Zone Analysis" icon="fact_check">
          <div className="space-y-3">
            {result.evaluations.map(({ zone, answer, status }) => {
              if (!status || !answer) {
                return (
                  <div
                    key={zone.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-container border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-on-surface-variant/60 text-lg">
                      {zone.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-on-surface-variant">{zone.label}</p>
                      <p className="text-[11px] text-on-surface-variant/70">
                        Not applicable — excluded from your score.
                      </p>
                    </div>
                  </div>
                );
              }

              const meta = statusMeta[status];
              const dirLabel = directions.find((d) => d.id === answer)?.label ?? answer;

              return (
                <div
                  key={zone.id}
                  className={`rounded-xl border p-4 ${meta.bg} ${meta.border}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className={`material-symbols-outlined text-lg flex-shrink-0 ${meta.text}`}>
                        {zone.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-primary leading-tight">{zone.label}</p>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">
                          Currently in the <strong>{dirLabel}</strong>
                          {' · '}
                          Ideal:{' '}
                          {zone.ideal
                            .map((d) => directions.find((o) => o.id === d)?.short)
                            .join(' / ')}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide px-2 py-1 rounded-full bg-white/70 flex-shrink-0 ${meta.text}`}
                    >
                      <span className="material-symbols-outlined text-xs">{meta.icon}</span>
                      {meta.label}
                    </span>
                  </div>

                  <p className="text-[11px] text-on-surface-variant leading-relaxed mt-2.5 pl-7">
                    {status === 'ideal' ? zone.idealNote : zone.remedy}
                  </p>
                </div>
              );
            })}
          </div>
        </Panel>

        {result.flaws.length > 0 && (
          <Panel title="Your Remedy Checklist" icon="checklist">
            <ol className="space-y-3">
              {result.flaws.map(({ zone }, i) => (
                <li key={zone.id} className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary/15 text-secondary text-[10px] font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-primary">{zone.label}</p>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed mt-0.5">
                      {zone.remedy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        )}

        <ToolDisclaimer>
          Vastu Shastra is a traditional architectural practice and its guidance varies between
          schools and practitioners. This score is generated from widely accepted classical
          principles and is offered for guidance only — it is not a substitute for an on-site
          consultation with a qualified Vastu consultant, and should not be the sole basis of a
          purchase decision.
        </ToolDisclaimer>
      </div>
    </div>
  );
};

// ─── Circular score gauge ────────────────────────────────────────────────────

const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
  const size = 132;
  const stroke = 11;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(score, 0), 100) / 100);

  const color = score >= 70 ? '#52B788' : score >= 50 ? '#D4AF37' : '#dc2626';

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e9ecef"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-extrabold text-3xl text-primary tabular-nums">
          {score}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wide text-on-surface-variant">
          out of 100
        </span>
      </div>
    </div>
  );
};

// ─── 3×3 compass reference ───────────────────────────────────────────────────

const COMPASS_GRID: { short: string; label: string; tone: string }[] = [
  { short: 'NW', label: 'North-West', tone: 'bg-surface-container' },
  { short: 'N', label: 'North', tone: 'bg-emerald-50 text-emerald-700' },
  { short: 'NE', label: 'North-East', tone: 'bg-emerald-100 text-emerald-800' },
  { short: 'W', label: 'West', tone: 'bg-surface-container' },
  { short: 'C', label: 'Brahmasthan', tone: 'bg-secondary/15 text-secondary' },
  { short: 'E', label: 'East', tone: 'bg-emerald-50 text-emerald-700' },
  { short: 'SW', label: 'South-West', tone: 'bg-surface-container' },
  { short: 'S', label: 'South', tone: 'bg-surface-container' },
  { short: 'SE', label: 'South-East', tone: 'bg-amber-50 text-amber-700' },
];

const CompassDiagram: React.FC = () => (
  <div className="grid grid-cols-3 gap-1.5 max-w-[280px] mx-auto">
    {COMPASS_GRID.map((cell) => (
      <div
        key={cell.short}
        className={`aspect-square rounded-xl flex flex-col items-center justify-center border border-outline-variant/30 ${cell.tone}`}
      >
        <span className="font-display font-extrabold text-sm">{cell.short}</span>
        <span className="text-[8px] font-semibold uppercase tracking-wide opacity-70 text-center px-1 leading-tight">
          {cell.label}
        </span>
      </div>
    ))}
  </div>
);

export default VastuCalculator;
