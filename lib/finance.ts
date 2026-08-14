// Shared money maths and Indian-format helpers used by the property tools.

/** ₹1,23,45,678 — Indian digit grouping, rounded to whole rupees. */
export const formatINR = (value: number): string => {
  if (!Number.isFinite(value)) return '₹0';
  const rounded = Math.round(value);
  return `₹${Math.abs(rounded).toLocaleString('en-IN')}`.replace('₹', rounded < 0 ? '-₹' : '₹');
};

/** ₹1.23 Cr / ₹45.6 L / ₹12,345 — compact form for headline figures. */
export const formatCompactINR = (value: number): string => {
  if (!Number.isFinite(value)) return '₹0';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  if (abs >= 1e3) return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
  return `${sign}₹${Math.round(abs)}`;
};

/** "45 Lakh" style label without the rupee sign, for axis ticks and captions. */
export const formatCompactPlain = (value: number): string => {
  const abs = Math.abs(value);
  if (abs >= 1e7) return `${(value / 1e7).toFixed(1)} Cr`;
  if (abs >= 1e5) return `${(value / 1e5).toFixed(1)} L`;
  if (abs >= 1e3) return `${(value / 1e3).toFixed(0)} K`;
  return `${Math.round(value)}`;
};

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const twoDigits = (n: number): string => {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return `${TENS[t]}${o ? ` ${ONES[o]}` : ''}`;
};

/** Rupees in words using the Indian numbering system, for legal documents. */
export const numberToWords = (value: number): string => {
  const n = Math.round(Math.abs(value));
  if (n === 0) return 'Zero';

  const crore = Math.floor(n / 1e7);
  const lakh = Math.floor((n % 1e7) / 1e5);
  const thousand = Math.floor((n % 1e5) / 1e3);
  const hundred = Math.floor((n % 1e3) / 100);
  const rest = n % 100;

  const parts: string[] = [];
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (hundred) parts.push(`${ONES[hundred]} Hundred`);
  if (rest) parts.push(twoDigits(rest));

  return parts.join(' ');
};

/**
 * Equated monthly instalment for a reducing-balance loan.
 * Falls back to simple division when the rate is zero.
 */
export const calculateEMI = (
  principal: number,
  annualRatePercent: number,
  tenureYears: number
): number => {
  const months = Math.max(1, Math.round(tenureYears * 12));
  if (principal <= 0) return 0;
  const r = annualRatePercent / 12 / 100;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
};

/**
 * Largest loan supportable by a given EMI — the inverse of calculateEMI.
 * Used by the affordability calculator.
 */
export const loanFromEMI = (
  emi: number,
  annualRatePercent: number,
  tenureYears: number
): number => {
  const months = Math.max(1, Math.round(tenureYears * 12));
  if (emi <= 0) return 0;
  const r = annualRatePercent / 12 / 100;
  if (r === 0) return emi * months;
  const factor = Math.pow(1 + r, months);
  return (emi * (factor - 1)) / (r * factor);
};

/** Parse a user-typed amount that may contain commas or spaces. */
export const parseAmount = (raw: string): number => {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
};
