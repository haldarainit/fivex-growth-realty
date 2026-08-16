'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  AmountField,
  SegmentedField,
  SelectField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { formatCompactINR, formatINR } from '@/lib/finance';
import { STATE_STAMP_DUTY_CONFIGS } from '@/data/stampDutyData';

export const StampDutyCalculator: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('up');
  const [gender, setGender] = useState<'male' | 'female' | 'joint'>('male');
  const [calculationMode, setCalculationMode] = useState<'value' | 'circlerate'>('value');
  const [propertyValue, setPropertyValue] = useState<number>(7500000); // 75 Lakhs default
  const [carpetAreaSqFt, setCarpetAreaSqFt] = useState<number>(1200);
  const [circleRatePerSqFt, setCircleRatePerSqFt] = useState<number>(5500);

  const stateConfig = STATE_STAMP_DUTY_CONFIGS[selectedState] || STATE_STAMP_DUTY_CONFIGS.up;

  // Effective property valuation
  const effectiveValue = useMemo(() => {
    if (calculationMode === 'circlerate') {
      const circleVal = carpetAreaSqFt * circleRatePerSqFt;
      return Math.max(propertyValue, circleVal);
    }
    return propertyValue;
  }, [calculationMode, propertyValue, carpetAreaSqFt, circleRatePerSqFt]);

  // Stamp Duty Rate
  const stampDutyRate = useMemo(() => {
    if (gender === 'female') return stateConfig.femaleRate;
    if (gender === 'joint') return stateConfig.jointRate;
    return stateConfig.maleRate;
  }, [gender, stateConfig]);

  // Stamp Duty Amount
  const stampDutyAmount = useMemo(() => {
    let baseDuty = (effectiveValue * stampDutyRate) / 100;
    if (stateConfig.cessOrSurchargePercent) {
      baseDuty += (baseDuty * stateConfig.cessOrSurchargePercent) / 100;
    }
    return Math.round(baseDuty);
  }, [effectiveValue, stampDutyRate, stateConfig]);

  // Male equivalent duty to calculate female savings
  const maleStampDutyAmount = useMemo(() => {
    let maleDuty = (effectiveValue * stateConfig.maleRate) / 100;
    if (stateConfig.cessOrSurchargePercent) {
      maleDuty += (maleDuty * stateConfig.cessOrSurchargePercent) / 100;
    }
    return Math.round(maleDuty);
  }, [effectiveValue, stateConfig]);

  const femaleSavings = Math.max(0, maleStampDutyAmount - stampDutyAmount);

  // Registration Fee Amount
  const registrationFeeAmount = useMemo(() => {
    // Gujarat special case: 0% registration fee for women
    if (selectedState === 'gujarat' && gender === 'female') {
      return 0;
    }

    if (stateConfig.regFeeType === 'fixed') {
      return Math.min(stateConfig.regFeeRate, effectiveValue * 0.01);
    }
    let fee = (effectiveValue * stateConfig.regFeeRate) / 100;
    if (stateConfig.regFeeCap && fee > stateConfig.regFeeCap) {
      fee = stateConfig.regFeeCap;
    }
    return Math.round(fee);
  }, [effectiveValue, stateConfig, selectedState, gender]);

  // Total Government Outlay
  const totalTaxOutlay = stampDutyAmount + registrationFeeAmount;
  const totalTaxPercent = effectiveValue > 0 ? (totalTaxOutlay / effectiveValue) * 100 : 0;

  const stateSelectOptions = Object.values(STATE_STAMP_DUTY_CONFIGS).map((s) => ({
    value: s.id,
    label: s.shortName,
  }));

  return (
    <div className="space-y-8">
      {/* Main interactive split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Controls Panel */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Property & Buyer Details"
            icon="tune"
            subtitle="Select the jurisdiction and ownership structure to apply exact statutory rates."
          >
            {/* State selection */}
            <SelectField
              label="State / Union Territory"
              value={selectedState}
              onChange={setSelectedState}
              options={stateSelectOptions}
              className="mb-5"
            />

            {/* Ownership / Gender */}
            <SegmentedField
              label="Buyer / Ownership Category"
              value={gender}
              onChange={(v) => setGender(v as 'male' | 'female' | 'joint')}
              options={[
                { value: 'male', label: 'Male Buyer' },
                { value: 'female', label: 'Female Buyer' },
                { value: 'joint', label: 'Joint (M+F)' },
              ]}
              className="mb-6"
            />

            {/* Valuation method */}
            <SegmentedField
              label="Valuation Method"
              value={calculationMode}
              onChange={(v) => setCalculationMode(v as 'value' | 'circlerate')}
              options={[
                { value: 'value', label: 'Total Agreed Price' },
                { value: 'circlerate', label: 'Area × Circle Rate' },
              ]}
              columns="grid-cols-2"
              className="mb-5"
            />

            {calculationMode === 'value' ? (
              <AmountField
                label="Property Agreement Value"
                hint="Total purchase price on ATS"
                value={propertyValue}
                onChange={setPropertyValue}
                min={1000000}
                max={100000000}
                step={250000}
              />
            ) : (
              <div className="space-y-4 mb-5">
                <AmountField
                  label="Agreed Sale Consideration"
                  hint="Price agreed with builder/seller"
                  value={propertyValue}
                  onChange={setPropertyValue}
                  min={1000000}
                  max={100000000}
                  step={250000}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AmountField
                    label="Super / Carpet Area"
                    hint="In sq.ft"
                    value={carpetAreaSqFt}
                    onChange={setCarpetAreaSqFt}
                    min={300}
                    max={10000}
                    step={50}
                  />
                  <AmountField
                    label="Govt Circle Rate"
                    hint="₹ per sq.ft"
                    value={circleRatePerSqFt}
                    onChange={setCircleRatePerSqFt}
                    min={1500}
                    max={50000}
                    step={250}
                  />
                </div>
                <div className="bg-surface-container-low p-3 rounded-xl border border-gray-100 text-xs text-on-surface-variant flex justify-between items-center">
                  <span>Circle Rate Valuation:</span>
                  <span className="font-bold text-primary">
                    {formatINR(carpetAreaSqFt * circleRatePerSqFt)}
                  </span>
                </div>
              </div>
            )}

            <ToolDisclaimer>
              {stateConfig.notes} Under Indian tax laws, stamp duty is payable on whichever is higher
              between the agreed value and the government circle rate.
            </ToolDisclaimer>
          </Panel>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Stamp Duty & Fee Breakdown"
            icon="account_balance_wallet"
            subtitle={`Official statutory charges for ${stateConfig.shortName}`}
          >
            {/* Top Stat Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <StatTile
                label="Total Govt. Charges"
                value={formatINR(totalTaxOutlay)}
                sub={`${totalTaxPercent.toFixed(2)}% of Property Value`}
                tone="dark"
                icon="payments"
              />
              <StatTile
                label="Effective Stamp Duty"
                value={formatINR(stampDutyAmount)}
                sub={`${stampDutyRate}% Base Rate`}
                tone="gold"
                icon="receipt"
              />
            </div>

            {/* Female Buyer Savings Alert */}
            {femaleSavings > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-5 flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-700 text-xl flex-shrink-0 mt-0.5">
                  savings
                </span>
                <div>
                  <p className="font-display font-bold text-xs sm:text-sm text-emerald-900">
                    Female Buyer Concession: {formatINR(femaleSavings)} Saved!
                  </p>
                  <p className="text-[11px] text-emerald-800/90 mt-0.5 leading-relaxed">
                    By registering the property in a woman’s name in {stateConfig.shortName}, you
                    save an immediate {formatINR(femaleSavings)} in statutory stamp duty.
                  </p>
                </div>
              </div>
            )}

            {/* Line by line breakdown */}
            <div className="space-y-1 bg-surface-container-low/60 rounded-xl p-4 border border-gray-100 mb-6">
              <DataRow
                label="Taxable Property Consideration"
                value={formatINR(effectiveValue)}
                bold
              />
              <DataRow
                label={`Stamp Duty (${stampDutyRate}%)`}
                value={formatINR(stampDutyAmount)}
                tone="text-primary font-bold"
              />
              <DataRow
                label={`Registration Fee (${stateConfig.regFeeType === 'fixed' ? 'Fixed Tier' : `${stateConfig.regFeeRate}%`})`}
                value={formatINR(registrationFeeAmount)}
                tone="text-primary font-bold"
              />
              {stateConfig.cessOrSurchargePercent && (
                <DataRow
                  label={`State Cess & Infrastructure Surcharge (${stateConfig.cessOrSurchargePercent}%)`}
                  value="Included in Stamp Duty"
                  tone="text-on-surface-variant font-medium"
                />
              )}
              <DataRow
                label="Total Upfront Legal Outlay"
                value={formatINR(totalTaxOutlay)}
                bold
                tone="text-secondary text-base sm:text-lg"
              />
            </div>

            {/* Section 80C Tax Deduction Tile */}
            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-primary">Eligible for Sec 80C Tax Deduction</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">
                  Claim up to ₹1,50,000 under Old Tax Regime in the year of registration.
                </p>
              </div>
              <span className="text-xs font-extrabold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                Max ₹1.5 Lakh
              </span>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/tools/property-legal-services"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-colors text-center"
              >
                Draft Sale Deed
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 bg-secondary/15 text-secondary border border-secondary/40 py-3 px-5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary/25 transition-colors text-center whitespace-nowrap"
              >
                Speak to Registry Advisor
              </Link>
            </div>
          </Panel>
        </div>
      </div>

      {/* Cross-State Benchmark Matrix */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4 pb-3 border-b border-gray-100">
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-primary">
              State-by-State Stamp Duty Comparison for {formatCompactINR(effectiveValue)} Property
            </h3>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Compare your total registration costs across key Indian states for the same property
              value.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-primary text-white text-[11px] font-extrabold uppercase tracking-wide">
                <th className="px-4 py-3 rounded-l-xl">State / Region</th>
                <th className="px-4 py-3">Male Duty</th>
                <th className="px-4 py-3">Female Duty</th>
                <th className="px-4 py-3">Registration</th>
                <th className="px-4 py-3 rounded-r-xl">Total Outlay (Male)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {Object.values(STATE_STAMP_DUTY_CONFIGS).map((s) => {
                const sMaleDuty = Math.round((effectiveValue * s.maleRate) / 100);
                const sFemaleDuty = Math.round((effectiveValue * s.femaleRate) / 100);
                let sReg =
                  s.regFeeType === 'fixed'
                    ? Math.min(s.regFeeRate, effectiveValue * 0.01)
                    : (effectiveValue * s.regFeeRate) / 100;
                if (s.regFeeCap && sReg > s.regFeeCap) sReg = s.regFeeCap;
                const isCurrent = s.id === selectedState;

                return (
                  <tr
                    key={s.id}
                    className={`hover:bg-surface-container-low/70 transition-colors ${
                      isCurrent ? 'bg-secondary/10 font-bold' : ''
                    }`}
                  >
                    <td className="px-4 py-3 text-primary flex items-center gap-2">
                      {isCurrent && (
                        <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                      )}
                      {s.shortName}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-semibold">
                      {formatINR(sMaleDuty)} ({s.maleRate}%)
                    </td>
                    <td className="px-4 py-3 tabular-nums text-emerald-800 font-semibold">
                      {formatINR(sFemaleDuty)} ({s.femaleRate}%)
                    </td>
                    <td className="px-4 py-3 tabular-nums text-on-surface-variant">
                      {formatINR(Math.round(sReg))}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-bold text-primary">
                      {formatINR(Math.round(sMaleDuty + sReg))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StampDutyCalculator;
