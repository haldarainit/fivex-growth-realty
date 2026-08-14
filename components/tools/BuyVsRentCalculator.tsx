'use client';

import React, { useMemo, useState } from 'react';
import {
  Panel,
  AmountField,
  UnitField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { calculateEMI, formatCompactINR, formatCompactPlain, formatINR } from '@/lib/finance';

interface YearPoint {
  year: number;
  homeValue: number;
  loanBalance: number;
  buyNetWorth: number;
  rentNetWorth: number;
  cumulativeRent: number;
  cumulativeBuyOutflow: number;
}

const DEFAULTS = {
  propertyCost: 8000000,
  downPaymentPct: 20,
  interestRate: 8.5,
  loanTenure: 20,
  monthlyRent: 25000,
  rentIncrease: 7,
  appreciation: 7,
  investmentReturn: 10,
  horizon: 10,
  maintenance: 3500,
  propertyTax: 12000,
  stampDutyPct: 7,
  sellingCostPct: 1.5,
};

export const BuyVsRentCalculator: React.FC = () => {
  const [propertyCost, setPropertyCost] = useState(DEFAULTS.propertyCost);
  const [downPaymentPct, setDownPaymentPct] = useState(DEFAULTS.downPaymentPct);
  const [interestRate, setInterestRate] = useState(DEFAULTS.interestRate);
  const [loanTenure, setLoanTenure] = useState(DEFAULTS.loanTenure);
  const [monthlyRent, setMonthlyRent] = useState(DEFAULTS.monthlyRent);
  const [rentIncrease, setRentIncrease] = useState(DEFAULTS.rentIncrease);
  const [appreciation, setAppreciation] = useState(DEFAULTS.appreciation);
  const [investmentReturn, setInvestmentReturn] = useState(DEFAULTS.investmentReturn);
  const [horizon, setHorizon] = useState(DEFAULTS.horizon);
  const [maintenance, setMaintenance] = useState(DEFAULTS.maintenance);
  const [propertyTax, setPropertyTax] = useState(DEFAULTS.propertyTax);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const result = useMemo(() => {
    const downPayment = (propertyCost * downPaymentPct) / 100;
    const stampDuty = (propertyCost * DEFAULTS.stampDutyPct) / 100;
    const loanAmount = Math.max(0, propertyCost - downPayment);
    const emi = calculateEMI(loanAmount, interestRate, loanTenure);
    const loanMonths = Math.round(loanTenure * 12);
    const horizonMonths = Math.round(horizon * 12);
    const monthlyRate = interestRate / 12 / 100;
    const monthlyReturn = investmentReturn / 12 / 100;

    // The renter invests the money a buyer would have locked into the house.
    let rentPortfolio = downPayment + stampDuty;
    // In months where renting costs more than owning, the buyer invests the gap.
    let buyerPortfolio = 0;

    let loanBalance = loanAmount;
    let currentRent = monthlyRent;
    let currentMaintenance = maintenance;
    let currentTaxMonthly = propertyTax / 12;

    let totalRentPaid = 0;
    let totalEmiPaid = 0;
    let totalInterestPaid = 0;
    let totalMaintenancePaid = 0;
    let totalTaxPaid = 0;

    const series: YearPoint[] = [];

    for (let month = 1; month <= horizonMonths; month += 1) {
      const emiThisMonth = month <= loanMonths && loanBalance > 0 ? emi : 0;

      if (emiThisMonth > 0) {
        const interestPortion = loanBalance * monthlyRate;
        const principalPortion = Math.min(emiThisMonth - interestPortion, loanBalance);
        loanBalance = Math.max(0, loanBalance - principalPortion);
        totalInterestPaid += interestPortion;
        totalEmiPaid += emiThisMonth;
      }

      const buyOutflow = emiThisMonth + currentMaintenance + currentTaxMonthly;
      const rentOutflow = currentRent;

      totalRentPaid += currentRent;
      totalMaintenancePaid += currentMaintenance;
      totalTaxPaid += currentTaxMonthly;

      const gap = buyOutflow - rentOutflow;
      rentPortfolio = rentPortfolio * (1 + monthlyReturn) + Math.max(gap, 0);
      buyerPortfolio = buyerPortfolio * (1 + monthlyReturn) + Math.max(-gap, 0);

      if (month % 12 === 0) {
        const year = month / 12;
        const homeValue = propertyCost * Math.pow(1 + appreciation / 100, year);
        const netSaleProceeds = homeValue * (1 - DEFAULTS.sellingCostPct / 100);

        series.push({
          year,
          homeValue,
          loanBalance,
          buyNetWorth: netSaleProceeds - loanBalance + buyerPortfolio,
          rentNetWorth: rentPortfolio,
          cumulativeRent: totalRentPaid,
          cumulativeBuyOutflow:
            downPayment + stampDuty + totalEmiPaid + totalMaintenancePaid + totalTaxPaid,
        });

        // Annual escalations applied after the year closes.
        currentRent *= 1 + rentIncrease / 100;
        currentMaintenance *= 1.06;
        currentTaxMonthly *= 1.05;
      }
    }

    const final = series[series.length - 1];
    const advantage = final ? final.buyNetWorth - final.rentNetWorth : 0;
    const breakEven = series.find((p) => p.buyNetWorth >= p.rentNetWorth)?.year ?? null;

    return {
      downPayment,
      stampDuty,
      loanAmount,
      emi,
      series,
      final,
      advantage,
      breakEven,
      totalRentPaid,
      totalEmiPaid,
      totalInterestPaid,
      totalMaintenancePaid,
      totalTaxPaid,
      totalBuyOutflow:
        downPayment + stampDuty + totalEmiPaid + totalMaintenancePaid + totalTaxPaid,
      rentPortfolio,
      buyerPortfolio,
    };
  }, [
    propertyCost,
    downPaymentPct,
    interestRate,
    loanTenure,
    monthlyRent,
    rentIncrease,
    appreciation,
    investmentReturn,
    horizon,
    maintenance,
    propertyTax,
  ]);

  const buyingWins = result.advantage >= 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* ─── Inputs ─────────────────────────────────────────────────────── */}
      <div className="lg:col-span-5 space-y-6">
        <Panel title="If You Buy" icon="home_work">
          <AmountField
            label="Property Cost"
            value={propertyCost}
            onChange={setPropertyCost}
            min={1000000}
            max={100000000}
            step={100000}
          />
          <UnitField
            label="Down Payment"
            hint={`(${formatCompactINR(result.downPayment)})`}
            value={downPaymentPct}
            onChange={setDownPaymentPct}
            min={10}
            max={100}
            step={1}
            suffix="%"
            decimals={0}
          />
          <UnitField
            label="Home Loan Interest Rate"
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
            value={loanTenure}
            onChange={setLoanTenure}
            min={5}
            max={30}
            step={1}
            suffix="yrs"
            decimals={0}
          />
        </Panel>

        <Panel title="If You Rent" icon="apartment">
          <AmountField
            label="Current Monthly Rent"
            value={monthlyRent}
            onChange={setMonthlyRent}
            min={5000}
            max={500000}
            step={1000}
          />
          <UnitField
            label="Annual Rent Increase"
            value={rentIncrease}
            onChange={setRentIncrease}
            min={0}
            max={15}
            step={0.5}
            suffix="%"
          />
          <UnitField
            label="Return on Invested Savings"
            hint="what your down payment earns instead"
            value={investmentReturn}
            onChange={setInvestmentReturn}
            min={4}
            max={18}
            step={0.5}
            suffix="%"
          />
        </Panel>

        <Panel title="Assumptions" icon="tune">
          <UnitField
            label="Comparison Period"
            value={horizon}
            onChange={setHorizon}
            min={3}
            max={30}
            step={1}
            suffix="yrs"
            decimals={0}
          />
          <UnitField
            label="Property Appreciation"
            value={appreciation}
            onChange={setAppreciation}
            min={0}
            max={20}
            step={0.5}
            suffix="%"
          />

          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className="flex items-center gap-1 text-xs font-bold text-secondary hover:underline cursor-pointer mb-4"
          >
            {showAdvanced ? 'Hide' : 'Show'} ownership costs
            <span
              className={`material-symbols-outlined text-sm transition-transform ${
                showAdvanced ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </button>

          {showAdvanced && (
            <>
              <AmountField
                label="Monthly Maintenance"
                value={maintenance}
                onChange={setMaintenance}
                min={0}
                max={50000}
                step={500}
              />
              <AmountField
                label="Annual Property Tax"
                value={propertyTax}
                onChange={setPropertyTax}
                min={0}
                max={200000}
                step={1000}
              />
            </>
          )}

          <ToolDisclaimer>
            Stamp duty and registration are taken at {DEFAULTS.stampDutyPct}% of property cost, and
            a {DEFAULTS.sellingCostPct}% brokerage is deducted when the home is notionally sold at
            the end of the period. Maintenance is inflated 6% a year, property tax 5%.
          </ToolDisclaimer>
        </Panel>
      </div>

      {/* ─── Results ────────────────────────────────────────────────────── */}
      <div className="lg:col-span-7 space-y-6">
        {/* Verdict */}
        <div
          className={`rounded-2xl p-6 border-2 ${
            buyingWins
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-secondary/10 border-secondary/40'
          }`}
        >
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">
            Verdict after {horizon} years
          </p>
          <h2
            className={`font-display font-extrabold text-2xl sm:text-3xl mt-1.5 leading-tight ${
              buyingWins ? 'text-emerald-700' : 'text-primary'
            }`}
          >
            {buyingWins ? 'Buying' : 'Renting'} leaves you better off
          </h2>
          <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
            by{' '}
            <span className="font-extrabold text-primary">
              {formatCompactINR(Math.abs(result.advantage))}
            </span>{' '}
            in net worth.{' '}
            {result.breakEven
              ? `Buying overtakes renting in year ${result.breakEven}.`
              : `Buying does not overtake renting within ${horizon} years — try a longer horizon.`}
          </p>
        </div>

        {/* Headline numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          <StatTile
            label="Monthly EMI"
            value={formatINR(result.emi)}
            sub={`on a ${formatCompactINR(result.loanAmount)} loan`}
            tone="dark"
            icon="payments"
          />
          <StatTile
            label="Net Worth if You Buy"
            value={formatCompactINR(result.final?.buyNetWorth ?? 0)}
            sub="home equity + investments"
            tone={buyingWins ? 'positive' : 'default'}
            icon="home"
          />
          <StatTile
            label="Net Worth if You Rent"
            value={formatCompactINR(result.final?.rentNetWorth ?? 0)}
            sub="invested savings"
            tone={!buyingWins ? 'positive' : 'default'}
            icon="trending_up"
          />
          <StatTile
            label="Upfront to Buy"
            value={formatCompactINR(result.downPayment + result.stampDuty)}
            sub="down payment + stamp duty"
            icon="account_balance_wallet"
          />
          <StatTile
            label="Total Rent Paid"
            value={formatCompactINR(result.totalRentPaid)}
            sub={`over ${horizon} years`}
            icon="receipt_long"
          />
          <StatTile
            label="Break-even Year"
            value={result.breakEven ? `Year ${result.breakEven}` : `> ${horizon} yrs`}
            sub="buying pulls ahead"
            tone="gold"
            icon="flag"
          />
        </div>

        {/* Net worth chart */}
        <Panel title="Net Worth Over Time" icon="show_chart" subtitle="Buying vs renting, year by year">
          <NetWorthChart series={result.series} />
          <div className="flex items-center gap-5 justify-center mt-3">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-primary">
              <span className="w-3 h-1 rounded-full bg-primary inline-block" /> If You Buy
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-secondary">
              <span className="w-3 h-1 rounded-full bg-secondary inline-block" /> If You Rent
            </span>
          </div>
        </Panel>

        {/* Cost breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Panel title="Cost of Buying" icon="home_work">
            <DataRow label="Down payment" value={formatINR(result.downPayment)} />
            <DataRow label="Stamp duty & registration" value={formatINR(result.stampDuty)} />
            <DataRow label="EMIs paid" value={formatINR(result.totalEmiPaid)} />
            <DataRow
              label="— of which interest"
              value={formatINR(result.totalInterestPaid)}
              tone="text-red-600"
            />
            <DataRow label="Maintenance" value={formatINR(result.totalMaintenancePaid)} />
            <DataRow label="Property tax" value={formatINR(result.totalTaxPaid)} />
            <DataRow label="Total outflow" value={formatINR(result.totalBuyOutflow)} bold />
            <DataRow
              label={`Home value in year ${horizon}`}
              value={formatINR(result.final?.homeValue ?? 0)}
              tone="text-emerald-600"
              bold
            />
            <DataRow
              label="Loan still outstanding"
              value={formatINR(result.final?.loanBalance ?? 0)}
            />
          </Panel>

          <Panel title="Cost of Renting" icon="apartment">
            <DataRow label="Rent paid" value={formatINR(result.totalRentPaid)} />
            <DataRow
              label="Starting monthly rent"
              value={formatINR(monthlyRent)}
            />
            <DataRow
              label={`Monthly rent in year ${horizon}`}
              value={formatINR(monthlyRent * Math.pow(1 + rentIncrease / 100, horizon - 1))}
              tone="text-red-600"
            />
            <DataRow
              label="Savings invested upfront"
              value={formatINR(result.downPayment + result.stampDuty)}
            />
            <DataRow
              label={`Portfolio value in year ${horizon}`}
              value={formatINR(result.rentPortfolio)}
              tone="text-emerald-600"
              bold
            />
            <DataRow label="Stamp duty paid" value="₹0" />
            <DataRow label="Maintenance paid" value="₹0" />
            <DataRow label="Property tax paid" value="₹0" />
          </Panel>
        </div>

        <ToolDisclaimer>
          This comparison assumes the renter disciplinedly invests both the down payment and every
          rupee saved each month at {investmentReturn}% a year, which is the fairest way to compare
          the two options. Results are indicative and do not account for tax deductions under
          Sections 24(b) and 80C, HRA exemption, or prepayment. Speak to our advisors for a
          personalised assessment.
        </ToolDisclaimer>
      </div>
    </div>
  );
};

// ─── Inline SVG line chart ───────────────────────────────────────────────────

const NetWorthChart: React.FC<{ series: YearPoint[] }> = ({ series }) => {
  if (series.length < 2) {
    return (
      <p className="text-xs text-on-surface-variant text-center py-10">
        Increase the comparison period to at least 2 years to see the trend.
      </p>
    );
  }

  const W = 640;
  const H = 260;
  const padL = 56;
  const padR = 16;
  const padT = 16;
  const padB = 34;

  const values = series.flatMap((p) => [p.buyNetWorth, p.rentNetWorth]);
  const rawMax = Math.max(...values);
  const rawMin = Math.min(...values, 0);
  const span = rawMax - rawMin || 1;
  const maxV = rawMax + span * 0.08;
  const minV = rawMin - span * 0.04;

  const x = (i: number) => padL + (i / (series.length - 1)) * (W - padL - padR);
  const y = (v: number) => padT + ((maxV - v) / (maxV - minV)) * (H - padT - padB);

  const toPath = (key: 'buyNetWorth' | 'rentNetWorth') =>
    series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(p[key]).toFixed(1)}`).join(' ');

  const ticks = 4;
  const gridValues = Array.from(
    { length: ticks + 1 },
    (_, i) => minV + ((maxV - minV) * i) / ticks
  );

  // Label at most 8 years on the x-axis so ticks never collide.
  const labelEvery = Math.max(1, Math.ceil(series.length / 8));

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto min-w-[320px]" role="img"
        aria-label="Line chart comparing net worth when buying versus renting over time">
        {gridValues.map((v) => (
          <g key={v}>
            <line
              x1={padL}
              x2={W - padR}
              y1={y(v)}
              y2={y(v)}
              stroke="#e9ecef"
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={y(v) + 3.5}
              textAnchor="end"
              className="fill-current text-on-surface-variant"
              fontSize="10"
              fontWeight="600"
            >
              {formatCompactPlain(v)}
            </text>
          </g>
        ))}

        {series.map((p, i) =>
          i % labelEvery === 0 || i === series.length - 1 ? (
            <text
              key={p.year}
              x={x(i)}
              y={H - padB + 16}
              textAnchor="middle"
              className="fill-current text-on-surface-variant"
              fontSize="10"
              fontWeight="600"
            >
              Yr {p.year}
            </text>
          ) : null
        )}

        <path d={toPath('rentNetWorth')} fill="none" stroke="#D4AF37" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d={toPath('buyNetWorth')} fill="none" stroke="#0B3C26" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />

        {series.map((p, i) => (
          <g key={`dots-${p.year}`}>
            <circle cx={x(i)} cy={y(p.rentNetWorth)} r="2.5" fill="#D4AF37" />
            <circle cx={x(i)} cy={y(p.buyNetWorth)} r="2.5" fill="#0B3C26" />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default BuyVsRentCalculator;
