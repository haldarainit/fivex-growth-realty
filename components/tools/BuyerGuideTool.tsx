'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Panel, ToolDisclaimer } from '@/components/tools/ToolControls';

interface GuideStage {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  tasks: { id: string; label: string; desc: string; important?: boolean }[];
  keyTip: string;
  dangerAlert?: string;
}

const BUYER_STAGES: GuideStage[] = [
  {
    id: 1,
    title: 'Financial Planning & True Budgeting',
    subtitle: 'Determine your realistic affordability before talking to brokers',
    icon: 'savings',
    tasks: [
      { id: 't1', label: 'Calculate all-in budget (Price + 7% Stamp Duty + 5% GST + Interiors)', desc: 'Ensure you have at least 25% liquid funds for down payment and registration.', important: true },
      { id: 't2', label: 'Stress-test EMI against FOIR (<40% of net take-home salary)', desc: 'Do not commit to an EMI that prevents ongoing retirement savings or emergency reserves.' },
      { id: 't3', label: 'Ring-fence 6-month emergency reserve', desc: 'Keep 6 months of household expenses and EMIs untouched in liquid instruments.' },
      { id: 't4', label: 'Check CIBIL score (>750 for best bank interest rates)', desc: 'Clear outstanding credit card balances to boost your score before applying.' },
    ],
    keyTip: 'Banks will sanction up to 55% FOIR, but financial planners recommend capping EMIs at 40% of net monthly income.',
  },
  {
    id: 2,
    title: 'Locality & Micro-Market Due Diligence',
    subtitle: 'Evaluate live livability and infrastructure catalysts',
    icon: 'location_city',
    tasks: [
      { id: 't5', label: 'Inspect water supply, electricity feeder, and sewage infrastructure', desc: 'Verify groundwater quality, RO necessity, and DG power backup provisions.', important: true },
      { id: 't6', label: 'Conduct peak-hour commute trial to work/schools', desc: 'Test traffic congestion between 8:30 AM and 10:00 AM on weekdays.' },
      { id: 't7', label: 'Review master plan zoning for future high-rises or industrial buffers', desc: 'Check master plan road widths and adjoining green buffers.' },
    ],
    keyTip: 'Visit the locality at night and during monsoons to check street lighting and waterlogging history.',
  },
  {
    id: 3,
    title: 'Builder Track Record & RERA Scrutiny',
    subtitle: 'Audit promoter solvency and past delivery track record',
    icon: 'verified_user',
    tasks: [
      { id: 't8', label: 'Search project on State RERA portal (UP-RERA / HRERA)', desc: 'Confirm registration status, sanctioned floor count, and promoter bank details.', important: true },
      { id: 't9', label: 'Inspect quarterly progress reports (QPR) on RERA', desc: 'Verify actual physical completion percentage vs timeline commitments.' },
      { id: 't10', label: 'Check past delivered societies by the same developer', desc: 'Speak to existing residents about maintenance quality and lift/fire NOC compliance.' },
    ],
    keyTip: 'Never buy in a "pre-launch" or "soft-launch" project that lacks an active RERA registration number.',
    dangerAlert: 'Marketing unapproved real estate projects without RERA is illegal under Section 3 of RERA Act 2016.',
  },
  {
    id: 4,
    title: 'Legal Title & Document Audit',
    subtitle: '30-year chain of title and authority approvals',
    icon: 'policy',
    tasks: [
      { id: 't11', label: 'Obtain 30-year chain of title deeds and Mother Deed', desc: 'Ensure continuous chain of ownership without gaps or unregistered GPAs.', important: true },
      { id: 't12', label: 'Verify Encumbrance Certificate (Form 15) from Sub-Registrar', desc: 'Ensure property is free from court attachments or undisclosed bank mortgages.' },
      { id: 't13', label: 'Inspect Sanctioned Building Plan & Fire / Airport NOCs', desc: 'Verify that the unit you are purchasing is on an officially sanctioned floor.' },
      { id: 't14', label: 'Check Bank Approval (APF Code)', desc: 'Confirm that leading PSU banks (SBI, PNB) have approved the project.' },
    ],
    keyTip: 'Engage an independent advocate to issue a formal Title Search Report rather than relying solely on bank empanelled lawyers.',
  },
  {
    id: 5,
    title: 'Payment Plan Selection & Negotiation',
    subtitle: 'Structure cash flows and protect against construction halts',
    icon: 'payments',
    tasks: [
      { id: 't15', label: 'Opt for Construction-Linked Plan (CLP) over upfront payment', desc: 'Disbursements are released strictly as structural milestones are achieved.', important: true },
      { id: 't16', label: 'Negotiate waivers on PLC (Preferential Location Charges) or parking', desc: 'Developers often discount club memberships or covered car parking during closing.' },
      { id: 't17', label: 'Clarify IFMS (Interest Free Maintenance Security) & dual meter costs', desc: 'Get written clarity on all one-time possession charges.' },
    ],
    keyTip: 'In a CLP plan, the bank will not disburse payments unless the project architect certifies milestone completion.',
  },
  {
    id: 6,
    title: 'Home Loan Approval & Sanction',
    subtitle: 'Secure low-cost repo-rate linked financing',
    icon: 'account_balance',
    tasks: [
      { id: 't18', label: 'Compare floating repo-rate home loan quotes across 3 banks', desc: 'Look for low processing fees, zero prepayment penalty, and smooth digital sanction.' },
      { id: 't19', label: 'Add spouse as co-applicant for higher sanction & double tax relief', desc: 'Both co-borrowers can claim separate deductions under Sec 24(b) and 80C.' },
      { id: 't20', label: 'Get formal loan sanction letter before paying 10% booking token', desc: 'Prevents losing token money if loan eligibility falls short.' },
    ],
    keyTip: 'Female primary borrowers receive an automatic 5 to 10 bps interest rate concession from top banks.',
  },
  {
    id: 7,
    title: 'Agreement to Sale (ATS) Scrutiny',
    subtitle: 'Level the legal playing field in the Builder-Buyer Agreement',
    icon: 'gavel',
    tasks: [
      { id: 't21', label: 'Scrutinize delay compensation clause (equal interest rate mandated by RERA)', desc: 'Ensure builder pays the exact same penalty rate they charge for buyer delay.', important: true },
      { id: 't22', label: 'Verify carpet area measurement definition', desc: 'Ensure price is pegged to RERA Carpet Area with clear tolerance limits.' },
      { id: 't23', label: 'Register the Agreement to Sale at the Sub-Registrar', desc: 'Under RERA, any agreement where builder accepts >10% advance must be registered.' },
    ],
    keyTip: 'Never sign an ATS that grants the developer unilateral power to alter building floor plans or amenities.',
  },
  {
    id: 8,
    title: 'Snagging, Registration & Handover',
    subtitle: 'Possession audit, defect inspection, and final Sale Deed registry',
    icon: 'key',
    tasks: [
      { id: 't24', label: 'Conduct 30-point pre-possession snagging audit', desc: 'Check tile hollow sounds, plumbing pressure, electrical earthing, and window seals.', important: true },
      { id: 't25', label: 'Insist on Occupancy Certificate (OC) before taking possession', desc: 'Never accept key handover on fit-out without an official OC from the authority.' },
      { id: 't26', label: 'Execute and Register the Conveyance / Sale Deed at SRO', desc: 'Pay stamp duty, appear with two witnesses, and collect the registered title deed.' },
      { id: 't27', label: 'Apply for Property Mutation (Khata Transfer)', desc: 'Update your name in municipal revenue records for property tax billing.' },
    ],
    keyTip: 'Under Section 14(3) of RERA, developers are legally obligated to rectify structural and workmanship defects free of charge for 5 years from possession.',
  },
];

export const BuyerGuideTool: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [viewTab, setViewTab] = useState<'journey' | 'documents' | 'redflags'>('journey');

  const totalTasksCount = BUYER_STAGES.reduce((acc, stage) => acc + stage.tasks.length, 0);
  const progressPercent = Math.round((completedTasks.length / totalTasksCount) * 100);

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const activeStage = BUYER_STAGES.find((s) => s.id === activeStageId) || BUYER_STAGES[0];

  return (
    <div className="space-y-8">
      {/* Progress & Navigation Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-secondary bg-secondary/15 px-2.5 py-1 rounded-full">
              Interactive Due Diligence Tracker
            </span>
            <h2 className="font-display font-bold text-lg sm:text-2xl text-primary mt-1.5">
              Home Buyer Master Roadmap &amp; Checklist
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              8-stage sequential guide from budgeting to Sub-Registrar conveyance deed execution.
            </p>
          </div>

          {/* Progress bar card */}
          <div className="bg-surface-container-low p-4 rounded-2xl border border-gray-200 min-w-[220px]">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-primary">Your Due Diligence:</span>
              <span className="text-secondary font-display text-sm">{progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mb-1">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-on-surface-variant text-right">
              {completedTasks.length} of {totalTasksCount} milestones checked
            </p>
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-2 border-t border-gray-100 pt-4 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setViewTab('journey')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewTab === 'journey'
                ? 'bg-primary text-white shadow-md'
                : 'bg-surface-container-low text-primary/70 hover:text-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-sm">alt_route</span>
            8-Stage Step-by-Step Roadmap
          </button>
          <button
            type="button"
            onClick={() => setViewTab('documents')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewTab === 'documents'
                ? 'bg-primary text-white shadow-md'
                : 'bg-surface-container-low text-primary/70 hover:text-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-sm">checklist</span>
            Document Verification Checklist
          </button>
          <button
            type="button"
            onClick={() => setViewTab('redflags')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewTab === 'redflags'
                ? 'bg-primary text-white shadow-md'
                : 'bg-surface-container-low text-primary/70 hover:text-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-sm">warning</span>
            Red Flags &amp; Builder Traps
          </button>
        </div>
      </div>

      {viewTab === 'journey' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Stage Sidebar Selector (Col 4) */}
          <div className="lg:col-span-4 space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant px-1 mb-2">
              Buyer Journey Stages (1–8)
            </p>
            {BUYER_STAGES.map((stg) => {
              const isSelected = stg.id === activeStageId;
              const stageTasks = stg.tasks.map((t) => t.id);
              const completedCount = stageTasks.filter((id) => completedTasks.includes(id)).length;
              const isStageComplete = completedCount === stageTasks.length && stageTasks.length > 0;

              return (
                <button
                  key={stg.id}
                  type="button"
                  onClick={() => setActiveStageId(stg.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-white text-primary/80 border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isSelected
                          ? 'bg-secondary text-white'
                          : isStageComplete
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {isStageComplete ? (
                        <span className="material-symbols-outlined text-base">check</span>
                      ) : (
                        stg.id
                      )}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-xs font-bold truncate leading-tight ${
                          isSelected ? 'text-white' : 'text-primary'
                        }`}
                      >
                        {stg.title}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 truncate ${
                          isSelected ? 'text-white/70' : 'text-on-surface-variant'
                        }`}
                      >
                        {completedCount}/{stageTasks.length} tasks completed
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-sm flex-shrink-0 ${
                      isSelected ? 'text-secondary' : 'text-gray-400'
                    }`}
                  >
                    chevron_right
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            <Panel
              title={`Stage ${activeStage.id}: ${activeStage.title}`}
              icon={activeStage.icon}
              subtitle={activeStage.subtitle}
            >
              {/* Danger alert if exists */}
              {activeStage.dangerAlert && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-red-600 text-lg flex-shrink-0 mt-0.5">
                    dangerous
                  </span>
                  <p className="text-xs text-red-900 font-semibold leading-relaxed">
                    {activeStage.dangerAlert}
                  </p>
                </div>
              )}

              {/* Action checklist */}
              <div className="space-y-3 mb-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                  Actionable Checklist for Stage {activeStage.id}:
                </p>
                {activeStage.tasks.map((task) => {
                  const isChecked = completedTasks.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-surface-container-low/60 border-gray-100 hover:border-secondary/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}} // handled by parent div click
                        className="mt-1 w-4 h-4 accent-secondary rounded cursor-pointer flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p
                            className={`text-xs font-bold leading-snug ${
                              isChecked ? 'text-emerald-950 line-through' : 'text-primary'
                            }`}
                          >
                            {task.label}
                          </p>
                          {task.important && (
                            <span className="text-[9px] font-extrabold uppercase bg-red-100 text-red-700 px-1.5 py-0.2 rounded">
                              Critical
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">
                          {task.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Expert Tip Box */}
              <div className="bg-secondary/10 border border-secondary/30 rounded-xl p-4 mb-6 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-xl flex-shrink-0 mt-0.5">
                  lightbulb
                </span>
                <div>
                  <p className="font-display font-bold text-xs text-primary">Advisor Tip:</p>
                  <p className="text-xs text-primary/90 mt-0.5 leading-relaxed">
                    {activeStage.keyTip}
                  </p>
                </div>
              </div>

              {/* Navigation Between Stages */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  type="button"
                  disabled={activeStage.id === 1}
                  onClick={() => setActiveStageId((prev) => Math.max(1, prev - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-gray-200 text-primary disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  ← Previous Stage
                </button>
                <button
                  type="button"
                  disabled={activeStage.id === 8}
                  onClick={() => setActiveStageId((prev) => Math.min(8, prev + 1))}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-secondary transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Stage →
                </button>
              </div>
            </Panel>
          </div>
        </div>
      )}

      {viewTab === 'documents' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="font-display font-bold text-lg text-primary">
              Master Real Estate Document Audit Checklist
            </h3>
            <p className="text-xs text-on-surface-variant mt-1">
              Verify these 8 mandatory legal documents before executing an agreement or issuing
              advances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: '1. RERA Registration Certificate', desc: 'Validates that the project is registered with State RERA authority (UP-RERA/HRERA) and authorized to accept funds.' },
              { title: '2. 30-Year Mother Deed & Chain of Title', desc: 'Traces unbroken succession of ownership and confirms original developer land allotment from NOIDA/YEIDA/DDA.' },
              { title: '3. Sanctioned Master Building Plan', desc: 'Approved structural layout showing tower heights, floor FAR limits, and green space reservations.' },
              { title: '4. Encumbrance Certificate (EC Form 15)', desc: 'Official certificate from the Sub-Registrar proving property is free from court attachments and bank mortgages.' },
              { title: '5. Occupancy Certificate (OC)', desc: 'Civic authority certificate confirming building is completed per safety norms and fit for human habitation.' },
              { title: '6. No Objection Certificates (Fire & Airport)', desc: 'Mandatory environmental and fire department safety clearances for multi-story buildings.' },
              { title: '7. Bank APF (Approved Project Financial) Code', desc: 'Confirmation that leading banks (SBI, HDFC, ICICI) have conducted legal due diligence.' },
              { title: '8. No Dues Certificate from Builder / RWA', desc: 'For resale properties, confirms all past maintenance, electricity, and society charges are cleared.' },
            ].map((doc) => (
              <div key={doc.title} className="p-4 rounded-xl border border-gray-100 bg-surface-container-low/60">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-lg">verified</span>
                  <h4 className="font-display font-bold text-xs text-primary">{doc.title}</h4>
                </div>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {viewTab === 'redflags' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="font-display font-bold text-lg text-primary">
              Top 6 Builder Traps &amp; How to Avoid Them
            </h3>
            <p className="text-xs text-on-surface-variant mt-1">
              Common deceptive practices in real estate contracts and how RERA protects you.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { trap: '1. Soft Launches & Pre-Bookings without RERA', danger: 'Developers collect 10%–20% token money before receiving RERA approval. If project gets stuck, recovering money takes years.', solution: 'Rule: Never write a cheque to a project without verifying the RERA number on the official state portal.' },
              { trap: '2. Unilateral Layout Changes & Reduced Carpet Area', danger: 'Contract clauses allowing builder to modify master plan or reduce room dimensions without buyer notice.', solution: 'RERA Section 14 mandates that no layout change can occur without written consent of 2/3rd of allottees.' },
              { trap: '3. Asymmetrical Delayed Payment Penalties', danger: 'Agreement charges buyer 18% p.a. for late installment, but offers only ₹5/sq.ft (~2%) to buyer for delivery delay.', solution: 'RERA mandates that delay interest charged by builder and delay penalty paid by builder must be equal.' },
              { trap: '4. Fit-Out Possession without Occupancy Certificate (OC)', danger: 'Builder hands over keys for "fit-outs" while OC is pending. Property cannot be legally registered.', solution: 'Refuse final disbursement until the official OC issued by local development authority is presented.' },
            ].map((rf) => (
              <div key={rf.trap} className="p-4 rounded-xl border border-red-100 bg-red-50/40 space-y-2">
                <p className="font-display font-bold text-xs text-red-950 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-red-600 text-sm">warning</span>
                  {rf.trap}
                </p>
                <p className="text-xs text-red-900/90 leading-relaxed"><strong className="text-red-950">The Danger:</strong> {rf.danger}</p>
                <p className="text-xs text-emerald-900 bg-emerald-50 p-2 rounded-lg border border-emerald-200 leading-relaxed"><strong className="text-emerald-950">How to Protect Yourself:</strong> {rf.solution}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerGuideTool;
