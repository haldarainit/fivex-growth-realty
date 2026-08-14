'use client';

import React, { useMemo, useState } from 'react';
import {
  Panel,
  AmountField,
  UnitField,
  SegmentedField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { calculateEMI, formatCompactINR, formatINR, loanFromEMI } from '@/lib/finance';

const STAMP_DUTY_PCT = 0.07;

/**
 * Fixed Obligation to Income Ratio — the share of income a lender will let you
 * commit to EMIs. Banks allow a higher ratio as income rises.
 */
const autoFoir = (monthlyIncome: number): number => {
  if (monthlyIncome < 30000) return 40;
  if (monthlyIncome < 60000) return 45;
  if (monthlyIncome < 120000) return 50;
  return 55;
};

/** Loan-to-value caps follow the RBI slabs on property value. */
const ltvForPrice = (price: number): number => {
  if (price <= 3000000) return 0.9;
  if (price <= 7500000) return 0.8;
  return 0.75;
};

export const AffordabilityCalculator: React.FC = () => {
  const [monthlyIncome, setMonthlyIncome] = useState(150000);
  const [otherIncome, setOtherIncome] = useState(0);
  const [existingEMI, setExistingEMI] = useState(0);
  const [savings, setSavings] = useState(2500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [foirMode, setFoirMode] = useState<'auto' | 'custom'>('auto');
  const [customFoir, setCustomFoir] = useState(50);

  const result = useMemo(() => {
    const totalIncome = monthlyIncome + otherIncome;
    const foir = foirMode === 'auto' ? autoFoir(totalIncome) : customFoir;

    const maxEMI = Math.max(0, (totalIncome * foir) / 100 - existingEMI);
    const eligibleLoan = loanFromEMI(maxEMI, interestRate, tenure);

    // Price, LTV and the savings requirement are interdependent, so settle them
    // over a few passes until the LTV slab stops changing.
    let ltv = 0.8;
    let price = 0;
    let limitedBy: 'income' | 'savings' = 'income';

    for (let pass = 0; pass < 6; pass += 1) {
      const byLoan = ltv > 0 ? eligibleLoan / ltv : 0;
      const bySavings = savings / (1 - ltv + STAMP_DUTY_PCT);
      price = Math.min(byLoan, bySavings);
      limitedBy = bySavings < byLoan ? 'savings' : 'income';

      const nextLtv = ltvForPrice(price);
      if (nextLtv === ltv) break;
      ltv = nextLtv;
    }

    const loanAmount = Math.min(eligibleLoan, price * ltv);
    const downPayment = Math.max(0, price - loanAmount);
    const stampDuty = price * STAMP_DUTY_PCT;
    const upfrontNeeded = downPayment + stampDuty;
    const actualEMI = calculateEMI(loanAmount, interestRate, tenure);
    const months = tenure * 12;
    const totalPayable = actualEMI * months;
    const totalInterest = Math.max(0, totalPayable - loanAmount);
    const emiShare = totalIncome > 0 ? (actualEMI / totalIncome) * 100 : 0;
    const surplus = totalIncome - actualEMI - existingEMI;

    return {
      totalIncome,
      foir,
      maxEMI,
      eligibleLoan,
      price,
      ltv,
      loanAmount,
      downPayment,
      stampDuty,
      upfrontNeeded,
      actualEMI,
      totalPayable,
      totalInterest,
      emiShare,
      surplus,
      limitedBy,
      savingsShortfall: Math.max(0, upfrontNeeded - savings),
    };
  }, [monthlyIncome, otherIncome, existingEMI, savings, interestRate, tenure, foirMode, customFoir]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* ─── Inputs ─────────────────────────────────────────────────────── */}
      <div className="lg:col-span-5 space-y-6">
        <Panel title="Your Income" icon="account_balance_wallet">
          <AmountField
            label="Net Monthly Take-Home"
            hint="after tax & PF"
            value={monthlyIncome}
            onChange={setMonthlyIncome}
            min={15000}
            max={2000000}
            step={5000}
          />
          <AmountField
            label="Other Monthly Income"
            hint="co-applicant, rent"
            value={otherIncome}
            onChange={setOtherIncome}
            min={0}
            max={1000000}
            step={5000}
          />
          <AmountField
            label="Existing EMIs"
            hint="car, personal, card"
            value={existingEMI}
            onChange={setExistingEMI}
            min={0}
            max={500000}
            step={1000}
          />
        </Panel>

        <Panel title="Your Savings" icon="savings">
          <AmountField
            label="Cash Available for Purchase"
            hint="down payment + charges"
            value={savings}
            onChange={setSavings}
            min={0}
            max={50000000}
            step={100000}
          />
          <ToolDisclaimer>
            Remember to keep an emergency fund aside. This figure should be money you are genuinely
            willing to put into the property, and it must cover stamp duty and registration —
            budgeted here at {STAMP_DUTY_PCT * 100}% of property value — on top of the down payment.
          </ToolDisclaimer>
        </Panel>

        <Panel title="Loan Terms" icon="percent">
          <UnitField
            label="Interest Rate"
            value={interestRate}
            onChange={setInterestRate}
            min={6}
            max={15}
            step={0.05}
            suffix="%"
            decimals={2}
          />
          <UnitField
            label="Loan Tenure"
            value={tenure}
            onChange={setTenure}
            min={5}
            max={30}
            step={1}
            suffix="yrs"
            decimals={0}
          />

          <SegmentedField
            label="FOIR (share of income allowed for EMIs)"
            value={foirMode}
            onChange={(v) => setFoirMode(v as 'auto' | 'custom')}
            options={[
              { value: 'auto', label: `Bank Standard (${autoFoir(result.totalIncome)}%)` },
              { value: 'custom', label: 'Set My Own' },
            ]}
            columns="grid-cols-2"
            className="mb-4"
          />

          {foirMode === 'custom' && (
            <UnitField
              label="Custom FOIR"
              value={customFoir}
              onChange={setCustomFoir}
              min={20}
              max={70}
              step={1}
              suffix="%"
              decimals={0}
            />
          )}
        </Panel>
      </div>

      {/* ─── Results ────────────────────────────────────────────────────── */}
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl bg-primary text-white p-6 sm:p-7 relative overflow-hidden">
          <div
            className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-secondary/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/60">
              You Can Comfortably Afford a Home Worth
            </p>
            <p className="font-display font-extrabold text-3xl sm:text-4xl mt-2 text-secondary">
              {formatCompactINR(result.price)}
            </p>
            <p className="text-sm text-white/75 mt-2 leading-relaxed">
              {result.limitedBy === 'savings' ? (
                <>
                  Your <strong className="text-white">upfront cash</strong> is the limiting factor
                  here — your income supports a loan of up to{' '}
                  {formatCompactINR(result.eligibleLoan)}.
                </>
              ) : (
                <>
                  Your <strong className="text-white">income</strong> is the limiting factor — banks
                  will sanction around {formatCompactINR(result.eligibleLoan)} at {interestRate}%
                  over {tenure} years.
                </>
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          <StatTile
            label="Eligible Loan"
            value={formatCompactINR(result.loanAmount)}
            sub={`${(result.ltv * 100).toFixed(0)}% LTV cap applied`}
            tone="gold"
            icon="account_balance"
          />
          <StatTile
            label="Monthly EMI"
            value={formatINR(result.actualEMI)}
            sub={`${result.emiShare.toFixed(0)}% of your income`}
            tone="dark"
            icon="payments"
          />
          <StatTile
            label="Cash Needed Upfront"
            value={formatCompactINR(result.upfrontNeeded)}
            sub="down payment + stamp duty"
            tone={result.savingsShortfall > 0 ? 'negative' : 'positive'}
            icon="wallet"
          />
          <StatTile
            label="Down Payment"
            value={formatCompactINR(result.downPayment)}
            sub={`${result.price > 0 ? ((result.downPayment / result.price) * 100).toFixed(0) : 0}% of value`}
            icon="percent"
          />
          <StatTile
            label="Total Interest"
            value={formatCompactINR(result.totalInterest)}
            sub={`over ${tenure} years`}
            icon="trending_down"
          />
          <StatTile
            label="Left After EMIs"
            value={formatINR(result.surplus)}
            sub="monthly, for everything else"
            tone={result.surplus < result.totalIncome * 0.3 ? 'negative' : 'positive'}
            icon="savings"
          />
        </div>

        {/* Income allocation bar */}
        <Panel title="Where Your Monthly Income Goes" icon="donut_small">
          <IncomeBar
            income={result.totalIncome}
            homeEMI={result.actualEMI}
            otherEMI={existingEMI}
          />
        </Panel>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Panel title="Upfront Cash Breakdown" icon="receipt_long">
            <DataRow label="Property value" value={formatINR(result.price)} />
            <DataRow label="Bank loan" value={formatINR(result.loanAmount)} tone="text-emerald-600" />
            <DataRow label="Down payment" value={formatINR(result.downPayment)} />
            <DataRow
              label={`Stamp duty & registration (${STAMP_DUTY_PCT * 100}%)`}
              value={formatINR(result.stampDuty)}
            />
            <DataRow label="Total cash required" value={formatINR(result.upfrontNeeded)} bold />
            <DataRow label="Your available cash" value={formatINR(savings)} />
            <DataRow
              label={result.savingsShortfall > 0 ? 'Shortfall' : 'Cash left over'}
              value={formatINR(
                result.savingsShortfall > 0
                  ? result.savingsShortfall
                  : savings - result.upfrontNeeded
              )}
              bold
              tone={result.savingsShortfall > 0 ? 'text-red-600' : 'text-emerald-600'}
            />
          </Panel>

          <Panel title="Loan Summary" icon="request_quote">
            <DataRow label="Loan amount" value={formatINR(result.loanAmount)} />
            <DataRow label="Interest rate" value={`${interestRate}% p.a.`} />
            <DataRow label="Tenure" value={`${tenure} years (${tenure * 12} EMIs)`} />
            <DataRow label="Monthly EMI" value={formatINR(result.actualEMI)} bold />
            <DataRow label="Total interest" value={formatINR(result.totalInterest)} tone="text-red-600" />
            <DataRow label="Total repayment" value={formatINR(result.totalPayable)} bold />
            <DataRow
              label="FOIR applied"
              value={`${result.foir}%`}
              tone="text-secondary"
            />
            <DataRow label="Max EMI banks allow" value={formatINR(result.maxEMI)} />
          </Panel>
        </div>

        {result.emiShare > 45 && (
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <span className="material-symbols-outlined text-amber-600 flex-shrink-0">warning</span>
            <div>
              <p className="text-sm font-bold text-amber-800">This EMI is on the heavy side</p>
              <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                At {result.emiShare.toFixed(0)}% of your income, this leaves limited room for
                savings, emergencies and lifestyle. Most advisors suggest keeping total EMIs under
                40% of take-home pay. Consider a longer tenure, a larger down payment, or a slightly
                smaller property.
              </p>
            </div>
          </div>
        )}

        <ToolDisclaimer>
          Eligibility shown here follows standard FOIR and LTV norms and is indicative only. Actual
          sanction depends on your credit score, employer category, job stability, age, co-applicant
          profile and the lender&apos;s internal policy. Stamp duty varies by state and by the
          gender of the buyer — several states offer a 1–2% concession to women purchasers.
        </ToolDisclaimer>
      </div>
    </div>
  );
};

// ─── Income allocation bar ───────────────────────────────────────────────────

const IncomeBar: React.FC<{ income: number; homeEMI: number; otherEMI: number }> = ({
  income,
  homeEMI,
  otherEMI,
}) => {
  const safeIncome = Math.max(income, 1);
  const homePct = Math.min(100, (homeEMI / safeIncome) * 100);
  const otherPct = Math.min(100 - homePct, (otherEMI / safeIncome) * 100);
  const freePct = Math.max(0, 100 - homePct - otherPct);

  const segments = [
    { label: 'Home Loan EMI', pct: homePct, value: homeEMI, color: 'bg-primary' },
    { label: 'Existing EMIs', pct: otherPct, value: otherEMI, color: 'bg-secondary' },
    { label: 'Available to You', pct: freePct, value: income - homeEMI - otherEMI, color: 'bg-emerald-light' },
  ].filter((s) => s.pct > 0.5);

  return (
    <>
      <div className="flex h-4 rounded-full overflow-hidden bg-surface-container-high">
        {segments.map((s) => (
          <div
            key={s.label}
            className={`${s.color} transition-all duration-500`}
            style={{ width: `${s.pct}%` }}
            title={`${s.label}: ${s.pct.toFixed(0)}%`}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
        {segments.map((s) => (
          <div key={s.label} className="flex items-start gap-2">
            <span className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 ${s.color}`} />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wide text-on-surface-variant">
                {s.label}
              </p>
              <p className="text-sm font-extrabold text-primary tabular-nums">
                {formatINR(s.value)}{' '}
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  ({s.pct.toFixed(0)}%)
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AffordabilityCalculator;
