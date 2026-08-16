'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  AmountField,
  SegmentedField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { formatINR, formatCompactINR } from '@/lib/finance';

export const EscrowServicesTool: React.FC = () => {
  const [dealValue, setDealValue] = useState<number>(12500000); // 1.25 Crore default
  const [tokenPercent, setTokenPercent] = useState<number>(10);
  const [userRole, setUserRole] = useState<'buyer' | 'seller' | 'nri'>('buyer');
  const [escrowType, setEscrowType] = useState<'resale' | 'developer' | 'nri'>('resale');
  const [applicationSubmitted, setApplicationSubmitted] = useState<boolean>(false);

  // Escrow Fee calculation (0.15% with minimum of ₹15,000)
  const escrowFee = useMemo(() => {
    const rawFee = (dealValue * 0.15) / 100;
    return Math.max(15000, Math.round(rawFee));
  }, [dealValue]);

  // Token amount
  const tokenAmount = useMemo(() => {
    return Math.round((dealValue * tokenPercent) / 100);
  }, [dealValue, tokenPercent]);

  // Milestone breakdown
  const milestones = useMemo(() => {
    const m1 = tokenAmount; // Token
    const m2 = Math.round(dealValue * 0.15); // ATS / Bank NOC
    const m3 = Math.round(dealValue * 0.65); // Loan / Registry
    const m4 = Math.max(0, dealValue - (m1 + m2 + m3)); // Final key handover
    return [
      {
        stage: 'Milestone 1: Token Advance',
        amount: m1,
        percent: tokenPercent,
        releaseCondition: 'Released ONLY after 30-Year Title Search Report & Encumbrance Certificate is approved by advocate.',
        icon: 'verified',
      },
      {
        stage: 'Milestone 2: Agreement to Sale (ATS)',
        amount: m2,
        percent: 15,
        releaseCondition: 'Released upon signing registered ATS and procurement of seller’s Bank Foreclosure NOC.',
        icon: 'description',
      },
      {
        stage: 'Milestone 3: Bank Loan & Registry',
        amount: m3,
        percent: 65,
        releaseCondition: 'Released on the day of biometric registration at the Sub-Registrar Office.',
        icon: 'account_balance',
      },
      {
        stage: 'Milestone 4: Handover & Society NOC',
        amount: m4,
        percent: 100 - (tokenPercent + 15 + 65),
        releaseCondition: 'Released upon physical key handover, meter transfer, and RWA No-Dues clearance.',
        icon: 'key',
      },
    ];
  }, [dealValue, tokenAmount, tokenPercent]);

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSubmitted(true);
    setTimeout(() => setApplicationSubmitted(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Main Interactive Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Deal Parameters & Calculator (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Real Estate Escrow Calculator"
            icon="lock"
            subtitle="Calculate milestone release schedule and transparent trustee escrow fees."
          >
            {/* User Role */}
            <SegmentedField
              label="I am a:"
              value={userRole}
              onChange={(v) => setUserRole(v as any)}
              options={[
                { value: 'buyer', label: 'Property Buyer' },
                { value: 'seller', label: 'Property Seller' },
                { value: 'nri', label: 'NRI Buyer/Seller' },
              ]}
              className="mb-5"
            />

            {/* Deal Type */}
            <SegmentedField
              label="Transaction Type"
              value={escrowType}
              onChange={(v) => setEscrowType(v as any)}
              options={[
                { value: 'resale', label: 'Resale Apartment' },
                { value: 'developer', label: 'Builder Unit' },
                { value: 'nri', label: 'Cross-Border / NRI' },
              ]}
              className="mb-5"
            />

            {/* Deal value slider */}
            <AmountField
              label="Total Property Deal Value"
              hint="Agreed sale consideration"
              value={dealValue}
              onChange={setDealValue}
              min={2500000}
              max={200000000}
              step={500000}
            />

            {/* Token percent */}
            <SegmentedField
              label="Advance Token Amount (%)"
              value={String(tokenPercent)}
              onChange={(v) => setTokenPercent(Number(v))}
              options={[
                { value: '5', label: '5% Token' },
                { value: '10', label: '10% (Standard)' },
                { value: '15', label: '15% Token' },
                { value: '20', label: '20% Token' },
              ]}
              columns="grid-cols-4"
              className="mb-5"
            />

            <ToolDisclaimer>
              Funds are maintained in a dedicated RBI-regulated Escrow Trustee account (ICICI / Axis /
              Yes Bank). Neither buyer nor seller can unilaterally withdraw funds without mutual or
              contractual milestone fulfillment.
            </ToolDisclaimer>
          </Panel>
        </div>

        {/* Milestone Schedule & Fee Summary (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Escrow Milestone Release Schedule"
            icon="account_tree"
            subtitle={`Total Protected Consideration: ${formatINR(dealValue)}`}
          >
            {/* Top Stat Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <StatTile
                label="Protected Token Advance"
                value={formatINR(tokenAmount)}
                sub={`${tokenPercent}% Held in Trust`}
                tone="gold"
                icon="shield"
              />
              <StatTile
                label="Transparent Escrow Fee"
                value={formatINR(escrowFee)}
                sub="0.15% (Split 50:50)"
                tone="dark"
                icon="receipt"
              />
            </div>

            {/* Structured Milestones List */}
            <div className="space-y-3 mb-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                Contractual Milestone Disbursements:
              </p>
              {milestones.map((m, idx) => (
                <div
                  key={m.stage}
                  className="p-3.5 rounded-xl border border-gray-100 bg-surface-container-low/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-primary text-white flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </span>
                      <span className="font-display font-bold text-xs text-primary">{m.stage}</span>
                    </div>
                    <span className="font-display font-extrabold text-xs text-secondary tabular-nums">
                      {formatINR(m.amount)} ({m.percent}%)
                    </span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed pl-8">
                    {m.releaseCondition}
                  </p>
                </div>
              ))}
            </div>

            {/* Application / Inquiry Form */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200">
              <h3 className="font-display font-bold text-xs sm:text-sm text-primary mb-1">
                Open Tripartite Real Estate Escrow Account
              </h3>
              <p className="text-[11px] text-on-surface-variant mb-3">
                Digital onboarding with SEBI/RBI regulated trustee bank within 24 hours.
              </p>

              {applicationSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                  <span className="material-symbols-outlined text-emerald-600 text-2xl mb-1">
                    check_circle
                  </span>
                  <p className="font-display font-bold text-xs text-emerald-900">
                    Escrow Application Initiated!
                  </p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">
                    Our Escrow Officer will contact both buyer and seller to execute the digital
                    tripartite agreement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      required
                      type="text"
                      placeholder="Your Full Name"
                      className="px-3 py-2 text-xs bg-surface-container-low border border-gray-200 rounded-xl outline-none focus:border-secondary"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Mobile Number"
                      className="px-3 py-2 text-xs bg-surface-container-low border border-gray-200 rounded-xl outline-none focus:border-secondary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all shadow-md cursor-pointer"
                  >
                    Initiate Escrow Agreement Setup →
                  </button>
                </form>
              )}
            </div>
          </Panel>
        </div>
      </div>

      {/* Tripartite Escrow Flow Diagram */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <h3 className="font-display font-bold text-base sm:text-lg text-primary text-center mb-2">
          How the 3-Way Real Estate Escrow Protects Your Money
        </h3>
        <p className="text-xs text-on-surface-variant text-center max-w-xl mx-auto mb-8">
          Eliminates token forfeit risks for buyers and payment default risks for sellers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center relative">
          {[
            { step: '1', title: 'Buyer Deposits Advance', desc: 'Token amount is deposited into neutral bank-managed Escrow Account.', icon: 'account_balance_wallet' },
            { step: '2', title: 'Legal Due Diligence', desc: 'Independent advocates verify 30-year title and bank clearance NOCs.', icon: 'find_in_page' },
            { step: '3', title: 'Sale Deed Registry', desc: 'Buyer and Seller execute the biometric registered conveyance deed at SRO.', icon: 'how_to_reg' },
            { step: '4', title: 'Instant Fund Release', desc: 'Trustee bank releases funds directly to seller’s verified account.', icon: 'payments' },
          ].map((s) => (
            <div
              key={s.step}
              className="p-4 rounded-2xl bg-surface-container-low border border-gray-100 flex flex-col items-center justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary mb-3">
                <span className="material-symbols-outlined text-xl">{s.icon}</span>
              </div>
              <p className="text-[10px] font-extrabold uppercase text-secondary mb-1">Step {s.step}</p>
              <h4 className="font-display font-bold text-xs text-primary mb-1">{s.title}</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EscrowServicesTool;
