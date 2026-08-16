'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  TextField,
  SelectField,
  SegmentedField,
  StatTile,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';

interface LitigationCheck {
  id: string;
  tribunal: string;
  checkName: string;
  riskSeverity: 'Critical' | 'High' | 'Moderate';
  description: string;
  isFlagged: boolean;
}

export const LitigationSearchTool: React.FC = () => {
  const [searchType, setSearchType] = useState<'builder' | 'project' | 'owner' | 'khasra'>('builder');
  const [entityName, setEntityName] = useState<string>('Supertech Ltd / ATS Group');
  const [projectName, setProjectName] = useState<string>('Crown Heights');
  const [state, setState] = useState<string>('up');
  const [flaggedRisks, setFlaggedRisks] = useState<string[]>([]);
  const [searchSubmitted, setSearchSubmitted] = useState<boolean>(false);

  const toggleRiskFlag = (id: string) => {
    setFlaggedRisks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const litigationChecks: LitigationCheck[] = [
    {
      id: 'nclt_cirp',
      tribunal: 'NCLT / IBC 2016',
      checkName: 'Insolvency Moratorium / CIRP Petition Admitted',
      riskSeverity: 'Critical',
      description: 'Section 7 / 9 petition admitted under IBC freezing project accounts and halting construction.',
      isFlagged: flaggedRisks.includes('nclt_cirp'),
    },
    {
      id: 'rera_rc',
      tribunal: 'State RERA Bench',
      checkName: 'RERA Recovery Certificate (RC) / Deregistration',
      riskSeverity: 'Critical',
      description: 'Pending money recovery orders issued to District Magistrate or project deregistration.',
      isFlagged: flaggedRisks.includes('rera_rc'),
    },
    {
      id: 'civil_injunction',
      tribunal: 'High Court / Civil Court',
      checkName: 'Stay Order / Injunction on Land Construction',
      riskSeverity: 'High',
      description: 'Pending civil suit challenging land acquisition or farmer compensation disputes.',
      isFlagged: flaggedRisks.includes('civil_injunction'),
    },
    {
      id: 'drt_sarfaesi',
      tribunal: 'DRT (Debt Recovery Tribunal)',
      checkName: 'Bank Loan Default / SARFAESI Notice',
      riskSeverity: 'High',
      description: 'Lender bank has issued Section 13(2) notice to attach or auction project inventory.',
      isFlagged: flaggedRisks.includes('drt_sarfaesi'),
    },
    {
      id: 'consumer_ncdrc',
      tribunal: 'NCDRC / Consumer Forum',
      checkName: 'Multiple Delayed Possession Class Actions',
      riskSeverity: 'Moderate',
      description: 'Mass consumer court petitions filed by buyer associations for refund with interest.',
      isFlagged: flaggedRisks.includes('consumer_ncdrc'),
    },
  ];

  const overallRiskVerdict = useMemo(() => {
    if (flaggedRisks.includes('nclt_cirp') || flaggedRisks.includes('rera_rc')) {
      return { tone: 'negative' as const, label: 'Critical Risk — Deal Stopper', desc: 'Active NCLT insolvency or RERA recovery proceedings pose catastrophic delay and title lock-in risks.' };
    }
    if (flaggedRisks.length > 0) {
      return { tone: 'gold' as const, label: 'Elevated Legal Dispute Risk', desc: 'Pending court stay or DRT recovery notices identified. Independent advocate clearance required.' };
    }
    return { tone: 'positive' as const, label: 'Clean Preliminary Screening', desc: 'No high-severity tribunal or court attachments flagged in preliminary screening.' };
  }, [flaggedRisks]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchSubmitted(true);
    setTimeout(() => setSearchSubmitted(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Search Bar & Due Diligence Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Search Parameters (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Litigation & Dispute Screening"
            icon="gavel"
            subtitle="Search across High Courts, District Courts, RERA authorities, NCLT, and DRT."
          >
            <SegmentedField
              label="Search Category"
              value={searchType}
              onChange={(v) => setSearchType(v as any)}
              options={[
                { value: 'builder', label: 'Builder / Developer' },
                { value: 'project', label: 'Project Name' },
                { value: 'owner', label: 'Landowner / Seller' },
                { value: 'khasra', label: 'Plot / Khasra No.' },
              ]}
              columns="grid-cols-2 sm:grid-cols-4"
              className="mb-4"
            />

            <div className="space-y-4 mb-4">
              <TextField
                label={
                  searchType === 'builder'
                    ? 'Developer Company Name / CIN'
                    : searchType === 'project'
                      ? 'Project / Township Name'
                      : searchType === 'owner'
                        ? 'Seller / Landowner Name'
                        : 'Survey / Khasra / Plot Number'
                }
                value={entityName}
                onChange={setEntityName}
                placeholder="e.g. ATS Infrastructure / Godrej Properties"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectField
                  label="State Jurisdiction"
                  value={state}
                  onChange={setState}
                  options={[
                    { value: 'up', label: 'Uttar Pradesh (UP-RERA)' },
                    { value: 'haryana', label: 'Haryana (HRERA Gurugram)' },
                    { value: 'delhi', label: 'Delhi (Delhi RERA / DDA)' },
                    { value: 'maharashtra', label: 'Maharashtra (MahaRERA)' },
                    { value: 'karnataka', label: 'Karnataka (K-RERA)' },
                  ]}
                />
                <TextField
                  label="Project Name (Optional)"
                  value={projectName}
                  onChange={setProjectName}
                  placeholder="e.g. Le Grandiose"
                />
              </div>
            </div>

            {/* Simulated Case Checklist / Audit */}
            <div className="space-y-2.5 pt-3 border-t border-gray-100">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                Screen Specific Tribunal Case Categories:
              </p>
              {litigationChecks.map((check) => (
                <div
                  key={check.id}
                  onClick={() => toggleRiskFlag(check.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    check.isFlagged
                      ? 'bg-red-50/70 border-red-300 shadow-sm'
                      : 'bg-surface-container-low/60 border-gray-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={check.isFlagged}
                    onChange={() => {}}
                    className="mt-0.5 w-4 h-4 accent-red-600 rounded cursor-pointer flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase bg-primary text-white px-1.5 py-0.2 rounded">
                        {check.tribunal}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          check.isFlagged ? 'text-red-950' : 'text-primary'
                        }`}
                      >
                        {check.checkName}
                      </span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                      {check.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ToolDisclaimer>
              Under Section 52 of the Transfer of Property Act (Doctrine of Lis Pendens), any
              purchase of a property under active litigation is legally subordinate to the final court
              decree.
            </ToolDisclaimer>
          </Panel>
        </div>

        {/* Risk Scanner Result & Advocate Audit Order (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Litigation & Tribunal Risk Assessment"
            icon="security"
            subtitle={`Target: ${entityName} (${projectName})`}
          >
            <div className="mb-6">
              <StatTile
                label="Legal Risk Status"
                value={overallRiskVerdict.label}
                sub={overallRiskVerdict.desc}
                tone={overallRiskVerdict.tone}
                icon="gavel"
              />
            </div>

            {/* Lis Pendens Warning Box */}
            <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 mb-6">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-secondary text-lg flex-shrink-0 mt-0.5">
                  info
                </span>
                <div className="text-xs text-primary leading-relaxed">
                  <p className="font-bold">What is Lis Pendens?</p>
                  <p className="text-on-surface-variant mt-1">
                    If you buy a flat involved in a pending civil or insolvency dispute without court
                    permission, the transaction can be invalidated by the court without refund
                    guarantee.
                  </p>
                </div>
              </div>
            </div>

            {/* Request Full Court Due Diligence Report */}
            <div className="bg-surface-container-low rounded-2xl p-5 border border-gray-200">
              <div className="flex items-start gap-3 mb-3">
                <span className="w-9 h-9 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-secondary text-lg">
                    plagiarism
                  </span>
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm text-primary">
                    Order Comprehensive Litigation Due Diligence
                  </h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Covers High Court, District Court, RERA Bench, NCLT, and NCDRC case records.
                  </p>
                </div>
              </div>

              {searchSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                  <span className="material-symbols-outlined text-emerald-600 text-2xl mb-1">
                    check_circle
                  </span>
                  <p className="font-display font-bold text-xs text-emerald-900">
                    Litigation Search Request Dispatched!
                  </p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">
                    Our real estate advocates will verify e-Courts &amp; RERA records and share the
                    advisory note.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSearchSubmit} className="space-y-3 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      required
                      type="text"
                      placeholder="Your Full Name"
                      className="px-3 py-2 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:border-secondary"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Mobile Number"
                      className="px-3 py-2 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:border-secondary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all shadow-md cursor-pointer"
                  >
                    Run Full Tribunal &amp; Court Search →
                  </button>
                </form>
              )}
            </div>

            <div className="pt-2">
              <Link
                href="/tools/property-legal-services"
                className="flex items-center justify-center gap-1 text-xs font-bold text-secondary hover:underline"
              >
                Need help with a RERA or NCLT dispute filing? View Legal Services →
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default LitigationSearchTool;
