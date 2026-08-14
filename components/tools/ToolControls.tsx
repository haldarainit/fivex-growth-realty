'use client';

import React from 'react';
import { formatCompactINR, parseAmount } from '@/lib/finance';

// ─── Panel ───────────────────────────────────────────────────────────────────

export const Panel: React.FC<{
  title?: string;
  icon?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, icon, subtitle, className = '', children }) => (
  <div
    className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 ${className}`}
  >
    {title && (
      <div className="flex items-start gap-3 mb-5 pb-4 border-b border-gray-100">
        {icon && (
          <span className="material-symbols-outlined text-secondary text-xl flex-shrink-0 mt-0.5">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h2 className="font-display font-bold text-base sm:text-lg text-primary">{title}</h2>
          {subtitle && (
            <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{subtitle}</p>
          )}
        </div>
      </div>
    )}
    {children}
  </div>
);

// ─── Field label ─────────────────────────────────────────────────────────────

const FieldLabel: React.FC<{ label: string; hint?: string; value?: string }> = ({
  label,
  hint,
  value,
}) => (
  <div className="flex items-baseline justify-between gap-3 mb-2">
    <label className="text-xs font-bold text-primary/80 uppercase tracking-wide">
      {label}
      {hint && (
        <span className="ml-1.5 normal-case tracking-normal font-medium text-on-surface-variant/70">
          {hint}
        </span>
      )}
    </label>
    {value && <span className="text-sm font-extrabold text-secondary tabular-nums">{value}</span>}
  </div>
);

// ─── Amount field (₹ input + slider) ─────────────────────────────────────────

export const AmountField: React.FC<{
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
}> = ({ label, hint, value, onChange, min, max, step }) => (
  <div className="mb-5">
    <FieldLabel label={label} hint={hint} value={formatCompactINR(value)} />
    <div className="flex items-center gap-2 mb-2.5">
      <span className="text-on-surface-variant font-bold text-sm px-3 py-2.5 bg-surface-container rounded-l-xl border border-r-0 border-outline-variant/60">
        ₹
      </span>
      <input
        type="text"
        inputMode="numeric"
        value={value ? value.toLocaleString('en-IN') : ''}
        onChange={(e) => onChange(parseAmount(e.target.value))}
        className="flex-1 -ml-2 px-3 py-2.5 text-sm font-semibold text-primary bg-white border border-outline-variant/60 rounded-r-xl outline-none focus:border-secondary transition-colors tabular-nums"
      />
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={Math.min(Math.max(value, min), max)}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-secondary cursor-pointer h-1.5"
    />
    <div className="flex justify-between text-[10px] text-on-surface-variant/70 mt-1 font-medium">
      <span>{formatCompactINR(min)}</span>
      <span>{formatCompactINR(max)}</span>
    </div>
  </div>
);

// ─── Numeric field with unit suffix (%, years, etc.) ─────────────────────────

export const UnitField: React.FC<{
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  suffix: string;
  decimals?: number;
}> = ({ label, hint, value, onChange, min, max, step, suffix, decimals = 1 }) => (
  <div className="mb-5">
    <FieldLabel
      label={label}
      hint={hint}
      value={`${Number.isInteger(value) ? value : value.toFixed(decimals)} ${suffix}`}
    />
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={Math.min(Math.max(value, min), max)}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-secondary cursor-pointer h-1.5"
    />
    <div className="flex justify-between text-[10px] text-on-surface-variant/70 mt-1 font-medium">
      <span>
        {min} {suffix}
      </span>
      <span>
        {max} {suffix}
      </span>
    </div>
  </div>
);

// ─── Plain text input ────────────────────────────────────────────────────────

export const TextField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  className?: string;
}> = ({ label, value, onChange, placeholder, type = 'text', required, className = '' }) => (
  <div className={className}>
    <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
      {label}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2.5 text-sm text-primary bg-white border border-outline-variant/60 rounded-xl outline-none focus:border-secondary transition-colors placeholder:text-on-surface-variant/40"
    />
  </div>
);

// ─── Textarea ────────────────────────────────────────────────────────────────

export const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}> = ({ label, value, onChange, placeholder, rows = 3, className = '' }) => (
  <div className={className}>
    <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
      {label}
    </label>
    <textarea
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2.5 text-sm text-primary bg-white border border-outline-variant/60 rounded-xl outline-none focus:border-secondary transition-colors resize-y placeholder:text-on-surface-variant/40"
    />
  </div>
);

// ─── Select ──────────────────────────────────────────────────────────────────

export const SelectField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}> = ({ label, value, onChange, options, className = '' }) => (
  <div className={className}>
    <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none px-3 py-2.5 pr-9 text-sm font-medium text-primary bg-white border border-outline-variant/60 rounded-xl outline-none focus:border-secondary transition-colors cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">
        expand_more
      </span>
    </div>
  </div>
);

// ─── Segmented pill control ──────────────────────────────────────────────────

export const SegmentedField: React.FC<{
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  columns?: string;
  className?: string;
}> = ({ label, value, onChange, options, columns = 'grid-cols-3', className = '' }) => (
  <div className={className}>
    {label && (
      <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-2">
        {label}
      </label>
    )}
    <div className={`grid ${columns} gap-1.5`}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`px-2 py-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
              active
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-white text-primary/70 border-outline-variant/60 hover:border-secondary hover:text-secondary'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  </div>
);

// ─── Checkbox pill grid ──────────────────────────────────────────────────────

export const CheckboxPills: React.FC<{
  label?: string;
  selected: string[];
  onToggle: (id: string) => void;
  options: { value: string; label: string }[];
}> = ({ label, selected, onToggle, options }) => (
  <div>
    {label && (
      <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-2">
        {label}
      </label>
    )}
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const active = selected.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onToggle(o.value)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
              active
                ? 'bg-secondary/15 text-secondary border-secondary/50'
                : 'bg-white text-on-surface-variant border-outline-variant/60 hover:border-secondary/50'
            }`}
          >
            <span className="material-symbols-outlined text-sm">
              {active ? 'check_circle' : 'add_circle'}
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
  </div>
);

// ─── Result tiles ────────────────────────────────────────────────────────────

export const StatTile: React.FC<{
  label: string;
  value: string;
  sub?: string;
  tone?: 'default' | 'gold' | 'dark' | 'positive' | 'negative';
  icon?: string;
}> = ({ label, value, sub, tone = 'default', icon }) => {
  const tones = {
    default: 'bg-surface-container-low border-gray-100 text-primary',
    gold: 'bg-secondary/10 border-secondary/30 text-primary',
    dark: 'bg-primary border-primary text-white',
    positive: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    negative: 'bg-red-50 border-red-200 text-red-800',
  };
  const labelTone = tone === 'dark' ? 'text-white/60' : 'text-on-surface-variant';
  const subTone = tone === 'dark' ? 'text-white/70' : 'text-on-surface-variant';

  return (
    <div className={`rounded-xl border p-3.5 ${tones[tone]}`}>
      <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide ${labelTone}`}>
        {icon && <span className="material-symbols-outlined text-sm">{icon}</span>}
        <span className="truncate">{label}</span>
      </div>
      <p className="font-display font-extrabold text-lg sm:text-xl mt-1 tabular-nums leading-tight">
        {value}
      </p>
      {sub && <p className={`text-[11px] mt-0.5 leading-snug ${subTone}`}>{sub}</p>}
    </div>
  );
};

// ─── Key / value row ─────────────────────────────────────────────────────────

export const DataRow: React.FC<{
  label: string;
  value: string;
  bold?: boolean;
  tone?: string;
}> = ({ label, value, bold, tone }) => (
  <div
    className={`flex items-center justify-between gap-4 py-2.5 border-b border-gray-100 last:border-0 ${
      bold ? 'font-bold' : ''
    }`}
  >
    <span className={`text-xs ${bold ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
    <span className={`text-sm tabular-nums font-bold ${tone || 'text-primary'}`}>{value}</span>
  </div>
);

// ─── Disclaimer ──────────────────────────────────────────────────────────────

export const ToolDisclaimer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start gap-2.5 bg-surface-container rounded-xl p-3.5 border border-outline-variant/40">
    <span className="material-symbols-outlined text-on-surface-variant text-base flex-shrink-0 mt-0.5">
      info
    </span>
    <p className="text-[11px] text-on-surface-variant leading-relaxed">{children}</p>
  </div>
);
