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

interface CheckItem {
  id: string;
  label: string;
  category: 'Critical' | 'High' | 'Moderate';
  weight: number;
  description: string;
}

const TITLE_AUDIT_ITEMS: CheckItem[] = [
  {
    id: 'mother_deed',
    label: 'Original Allotment / Mother Deed Available',
    category: 'Critical',
    weight: 20,
    description: 'Initial allotment letter or conveyance deed from development authority (NOIDA/YEIDA/DDA).',
  },
  {
    id: 'chain_30yr',
    label: 'Unbroken 30-Year Chain of Registered Sale Deeds',
    category: 'Critical',
    weight: 25,
    description: 'Every registered sale, gift, or partition transfer between consecutive owners without missing links.',
  },
  {
    id: 'ec_nil',
    label: 'Nil Encumbrance Certificate (Form 15 & 16)',
    category: 'Critical',
    weight: 20,
    description: 'Official SRO search certificate confirming zero registered mortgages or court attachments.',
  },
  {
    id: 'mortgage_free',
    label: 'Original Title Deeds Free from Bank Lien / Mortgage',
    category: 'Critical',
    weight: 15,
    description: 'Bank NOC / loan closure certificate if previous owner had availed home loan or LAP.',
  },
  {
    id: 'mutation_updated',
    label: 'Updated Mutation / Khata Extract in Seller’s Name',
    category: 'High',
    weight: 10,
    description: 'Local authority records (Jamabandi / Dakhil Kharij) show seller as current assessee.',
  },
  {
    id: 'authority_dues',
    label: 'No Dues Certificate (NDC) from Development Authority / Society',
    category: 'Moderate',
    weight: 10,
    description: 'All ground rent, lease rent, and society maintenance dues are fully paid up to date.',
  },
];

export const TitleSearchTool: React.FC = () => {
  const [state, setState] = useState<string>('up');
  const [city, setCity] = useState<string>('Noida');
  const [propertyType, setPropertyType] = useState<string>('apartment');
  const [sectorOrLocality, setSectorOrLocality] = useState<string>('Sector 150');
  const [flatOrPlotNumber, setFlatOrPlotNumber] = useState<string>('Flat 804, Tower B');
  const [authority, setAuthority] = useState<string>('noida');
  const [checkedItems, setCheckedItems] = useState<string[]>([
    'mother_deed',
    'chain_30yr',
    'ec_nil',
    'mutation_updated',
  ]);
  const [reportRequested, setReportRequested] = useState<boolean>(false);

  const toggleAuditItem = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Title Safety Score calculation
  const titleScore = useMemo(() => {
    return TITLE_AUDIT_ITEMS.reduce((score, item) => {
      return checkedItems.includes(item.id) ? score + item.weight : score;
    }, 0);
  }, [checkedItems]);

  const scoreVerdict = useMemo(() => {
    if (titleScore >= 90) return { tone: 'positive' as const, label: 'Low Risk — High Title Marketability', desc: 'All critical chain documents and encumbrance clearances are verified.' };
    if (titleScore >= 65) return { tone: 'gold' as const, label: 'Moderate Risk — Incomplete Documentation', desc: 'Certain vital documents (like updated mutation or bank NOC) are missing. Complete due diligence before advancing funds.' };
    return { tone: 'negative' as const, label: 'High Risk — Severe Title Defect Potential', desc: 'Missing mother deeds or 30-year chain links pose acute litigation and ownership challenge risks.' };
  }, [titleScore]);

  const handleRequestReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReportRequested(true);
    setTimeout(() => setReportRequested(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Search & Audit Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Search & Due Diligence Details (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Property Identifier & Details"
            icon="search"
            subtitle="Specify the property jurisdiction to initiate a 30-year title audit."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <SelectField
                label="State"
                value={state}
                onChange={setState}
                options={[
                  { value: 'up', label: 'Uttar Pradesh' },
                  { value: 'haryana', label: 'Haryana' },
                  { value: 'delhi', label: 'Delhi (NCT)' },
                  { value: 'maharashtra', label: 'Maharashtra' },
                  { value: 'karnataka', label: 'Karnataka' },
                ]}
              />
              <TextField
                label="City / District"
                value={city}
                onChange={setCity}
                placeholder="e.g. Noida, Gurugram"
              />
            </div>

            <SegmentedField
              label="Property Type"
              value={propertyType}
              onChange={setPropertyType}
              options={[
                { value: 'apartment', label: 'Gated Apartment' },
                { value: 'plot', label: 'Authority Plot' },
                { value: 'floor', label: 'Builder Floor' },
                { value: 'commercial', label: 'Commercial' },
              ]}
              columns="grid-cols-2 sm:grid-cols-4"
              className="mb-4"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <SelectField
                label="Development Authority / Jurisdiction"
                value={authority}
                onChange={setAuthority}
                options={[
                  { value: 'noida', label: 'NOIDA Authority' },
                  { value: 'yeida', label: 'YEIDA (Yamuna Expressway)' },
                  { value: 'gnida', label: 'Greater Noida Authority' },
                  { value: 'dda', label: 'DDA (Delhi)' },
                  { value: 'huda', label: 'HSVP / HUDA (Haryana)' },
                  { value: 'other', label: 'Municipal Corporation' },
                ]}
              />
              <TextField
                label="Sector / Locality"
                value={sectorOrLocality}
                onChange={setSectorOrLocality}
                placeholder="e.g. Sector 150, Golf Course Ext"
              />
            </div>

            <TextField
              label="Unit / Plot / Khasra Identifier"
              value={flatOrPlotNumber}
              onChange={setFlatOrPlotNumber}
              placeholder="e.g. Flat 804, Tower B or Plot 42 Pocket 3"
              className="mb-4"
            />

            {/* Checklist of Title Checks */}
            <div className="space-y-2.5 pt-3 border-t border-gray-100">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                Verify Available Title Documents (Click to toggle):
              </p>
              {TITLE_AUDIT_ITEMS.map((item) => {
                const isChecked = checkedItems.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleAuditItem(item.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-white border-emerald-300 shadow-sm'
                        : 'bg-surface-container-low/60 border-gray-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-0.5 w-4 h-4 accent-secondary rounded cursor-pointer flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold ${
                            isChecked ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                            item.category === 'Critical'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <ToolDisclaimer>
              Title due diligence must examine a minimum of 30 years as per the Limitation Act, 1963
              to protect against historical mortgage claims and adverse possession.
            </ToolDisclaimer>
          </Panel>
        </div>

        {/* Title Score & Legal Report Request (Col 6) */}
        <div className="lg:col-span-6 space-y-6">
          <Panel
            title="Title Risk Evaluation"
            icon="verified"
            subtitle={`${flatOrPlotNumber}, ${sectorOrLocality}, ${city}`}
          >
            {/* Score tile */}
            <div className="mb-6">
              <StatTile
                label="30-Year Title Marketability Score"
                value={`${titleScore} / 100`}
                sub={scoreVerdict.label}
                tone={scoreVerdict.tone}
                icon="shield"
              />
              <p className="text-xs text-on-surface-variant mt-2 px-1 leading-relaxed">
                {scoreVerdict.desc}
              </p>
            </div>

            {/* Missing items warning */}
            {TITLE_AUDIT_ITEMS.filter((i) => !checkedItems.includes(i.id)).length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <p className="font-display font-bold text-xs text-amber-950 flex items-center gap-1.5 mb-1.5">
                  <span className="material-symbols-outlined text-amber-700 text-sm">warning</span>
                  Unverified Title Risks ({TITLE_AUDIT_ITEMS.filter((i) => !checkedItems.includes(i.id)).length} Pending):
                </p>
                <ul className="space-y-1 text-xs text-amber-900">
                  {TITLE_AUDIT_ITEMS.filter((i) => !checkedItems.includes(i.id)).map((item) => (
                    <li key={item.id} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0" />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Certified Title Report Request Box */}
            <div className="bg-surface-container-low rounded-2xl p-5 border border-gray-200">
              <div className="flex items-start gap-3 mb-3">
                <span className="w-9 h-9 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-secondary text-lg">
                    document_scanner
                  </span>
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm text-primary">
                    Order 30-Year Certified Title Search Report
                  </h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Conducted by Senior Property Advocates directly at the Sub-Registrar Office.
                  </p>
                </div>
              </div>

              {reportRequested ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                  <span className="material-symbols-outlined text-emerald-600 text-2xl mb-1">
                    check_circle
                  </span>
                  <p className="font-display font-bold text-xs text-emerald-900">
                    Title Search Request Received!
                  </p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">
                    Our real estate legal team will contact you within 2 hours to initiate the SRO
                    search.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestReport} className="space-y-3 pt-2">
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
                    Request Certified Title Report (3–5 Days Turnaround) →
                  </button>
                </form>
              )}
            </div>

            {/* Quick Link */}
            <div className="pt-2">
              <Link
                href="/tools/litigation-search"
                className="flex items-center justify-center gap-1 text-xs font-bold text-secondary hover:underline"
              >
                Also run a Court &amp; NCLT Litigation Search on this Builder / Property →
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default TitleSearchTool;
