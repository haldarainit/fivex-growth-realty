'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Panel,
  TextField,
  SelectField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import { formatINR } from '@/lib/finance';

interface LegalPackage {
  id: string;
  name: string;
  shortDesc: string;
  basePrice: number;
  turnaround: string;
  scope: string[];
  deliverable: string;
  popular?: boolean;
}

const LEGAL_PACKAGES: LegalPackage[] = [
  {
    id: 'ats_vetting',
    name: 'Agreement to Sale (ATS) Vetting & Redlining',
    shortDesc: 'Clause-by-clause scrutiny of builder agreement to remove one-sided penalty traps.',
    basePrice: 4999,
    turnaround: '24 – 48 Hours',
    scope: [
      'Comprehensive clause-by-clause scrutiny of Builder-Buyer Agreement / ATS',
      'Removal of asymmetrical late payment penalties and arbitrary layout change clauses',
      'Carpet area definition and tolerance audit under RERA guidelines',
      'Written legal advisory opinion with recommended addendum clauses',
    ],
    deliverable: 'Redlined Draft Agreement + Written Legal Risk Advisory Note',
    popular: true,
  },
  {
    id: 'sale_deed_drafting',
    name: 'Sale Deed Drafting & Sub-Registrar Assistance',
    shortDesc: 'Complete conveyance deed preparation, e-stamp calculation, and SRO registry assistance.',
    basePrice: 9999,
    turnaround: '2 – 3 Working Days',
    scope: [
      'Drafting customized, bulletproof Sale / Conveyance Deed based on 30-year title history',
      'Accurate E-Stamp duty and registration fee computation for your state',
      'Online appointment slot booking at jurisdictional Sub-Registrar Office (SRO)',
      'Physical advocate accompaniment at the Sub-Registrar for biometric registry',
    ],
    deliverable: 'Registered Sale Deed with Encumbrance Archival',
    popular: true,
  },
  {
    id: 'title_search_30yr',
    name: '30-Year Certified Title Search & Encumbrance Audit',
    shortDesc: 'Physical and digital Sub-Registrar records search for 30 years with certified title report.',
    basePrice: 12499,
    turnaround: '3 – 5 Working Days',
    scope: [
      'Search of 30-year registered deeds at jurisdictional Sub-Registrar Office',
      'Procurement and verification of Form 15/16 Encumbrance Certificate',
      'Mutation records (Khata / Jamabandi) and municipal tax receipt verification',
      'Screening for equitable bank mortgages, liens, and court attachment orders',
    ],
    deliverable: 'Certified 30-Year Title Search Report by Senior Property Advocate',
  },
  {
    id: 'mutation_khata',
    name: 'Property Mutation (Khata Transfer / Dakhil Kharij)',
    shortDesc: 'Updating municipal and development authority land records after property registration.',
    basePrice: 7999,
    turnaround: '15 – 25 Working Days',
    scope: [
      'Filing official mutation application with NOIDA/YEIDA/DDA/MCG/MCG authorities',
      'Preparation of required indemnity bonds, affidavits, and publication notices',
      'Liaison with revenue inspector and municipal revenue officers',
      'Collection and handover of final updated Mutation Certificate / Khata Extract',
    ],
    deliverable: 'Official Government Mutation Extract / Updated Property Tax Assessment',
  },
  {
    id: 'gift_relinquishment',
    name: 'Gift Deed / Relinquishment Deed / Family Settlement',
    shortDesc: 'Legally sound family property transfer, succession, and relinquishment documentation.',
    basePrice: 6499,
    turnaround: '2 Working Days',
    scope: [
      'Drafting Gift Deed or Relinquishment Deed reflecting precise co-owner share distribution',
      'State-specific stamp duty optimization (concessional duty for blood relatives in UP/Delhi)',
      'Witness coordination and Sub-Registrar execution scheduling',
    ],
    deliverable: 'Registered Transfer Deed with Immediate Title Conveyance',
  },
  {
    id: 'rera_dispute',
    name: 'RERA Complaint Filing & Representation',
    shortDesc: 'Filing Form M / Form N petitions for delayed possession, refund, and structural defects.',
    basePrice: 18000,
    turnaround: 'Case Dependent',
    scope: [
      'Drafting comprehensive legal notice and formal Form M/N petition under RERA Act',
      'Calculation of statutory compound delay interest as per SBI MCLR + 2% rule',
      'Online filing on state RERA portal with full evidence compilation',
      'Dedicated advocate representation before the RERA Bench and Adjudicating Officer',
    ],
    deliverable: 'Filed RERA Complaint with Advocate Appearance & Interim Relief Advocacy',
  },
];

export const PropertyLegalServicesTool: React.FC = () => {
  const [selectedPkgId, setSelectedPkgId] = useState<string>('ats_vetting');
  const [includePhysicalPresence, setIncludePhysicalPresence] = useState<boolean>(true);
  const [expressDelivery, setExpressDelivery] = useState<boolean>(false);
  const [bookingSubmitted, setBookingSubmitted] = useState<boolean>(false);

  const activePackage =
    LEGAL_PACKAGES.find((p) => p.id === selectedPkgId) || LEGAL_PACKAGES[0];

  const totalFee = useMemo(() => {
    let fee = activePackage.basePrice;
    if (includePhysicalPresence && selectedPkgId !== 'sale_deed_drafting') {
      fee += 3000; // physical presence add-on
    }
    if (expressDelivery) {
      fee += 2000; // 24-hr express add-on
    }
    return fee;
  }, [activePackage, includePhysicalPresence, expressDelivery, selectedPkgId]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => setBookingSubmitted(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Service Packages Grid & Interactive Estimator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Packages Selector (Col 7) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1 mb-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Select Legal Service Package:
            </p>
            <span className="text-[11px] text-on-surface-variant font-medium">
              Fixed &amp; Transparent Pricing
            </span>
          </div>

          <div className="space-y-3">
            {LEGAL_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedPkgId;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-secondary shadow-md ring-2 ring-secondary/20'
                      : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-display font-bold text-sm text-primary leading-tight">
                          {pkg.name}
                        </h4>
                        {pkg.popular && (
                          <span className="text-[9px] font-extrabold uppercase bg-secondary text-white px-2 py-0.5 rounded-full">
                            Most Requested
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                        {pkg.shortDesc}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className="font-display font-extrabold text-base text-primary block tabular-nums">
                        {formatINR(pkg.basePrice)}
                      </span>
                      <span className="text-[10px] text-gray-500 font-semibold">
                        ⏱ {pkg.turnaround}
                      </span>
                    </div>
                  </div>

                  {/* Scope bullets when selected */}
                  {isSelected && (
                    <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        Scope of Work &amp; Deliverables:
                      </p>
                      <ul className="space-y-1.5">
                        {pkg.scope.map((item) => (
                          <li
                            key={item}
                            className="text-xs text-on-surface-variant flex items-start gap-2"
                          >
                            <span className="material-symbols-outlined text-xs text-secondary flex-shrink-0 mt-0.5">
                              check_circle
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 bg-surface-container-low p-2.5 rounded-xl text-xs text-primary font-medium flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm text-secondary">
                          inventory_2
                        </span>
                        <span>
                          <strong>Deliverable:</strong> {pkg.deliverable}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Price & Order Checkout Form (Col 5) */}
        <div className="lg:col-span-5 space-y-6 sticky top-24">
          <Panel
            title="Service Summary & Booking"
            icon="receipt_long"
            subtitle="Engage a dedicated property advocate for your deal."
          >
            {/* Active Service Tile */}
            <div className="bg-surface-container-low/70 rounded-2xl p-4 border border-gray-100 mb-5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-secondary">
                Selected Service
              </span>
              <h3 className="font-display font-bold text-sm text-primary mt-0.5">
                {activePackage.name}
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Standard Turnaround: <strong>{activePackage.turnaround}</strong>
              </p>
            </div>

            {/* Add-on options */}
            <div className="space-y-3 mb-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                Optional Add-on Services:
              </p>

              {selectedPkgId !== 'sale_deed_drafting' && (
                <label className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white cursor-pointer hover:border-secondary/30">
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={includePhysicalPresence}
                      onChange={(e) => setIncludePhysicalPresence(e.target.checked)}
                      className="w-4 h-4 accent-secondary rounded"
                    />
                    <span>Physical Advocate Presence at Sub-Registrar</span>
                  </div>
                  <span className="text-xs font-bold text-primary">+₹3,000</span>
                </label>
              )}

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white cursor-pointer hover:border-secondary/30">
                <div className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={expressDelivery}
                    onChange={(e) => setExpressDelivery(e.target.checked)}
                    className="w-4 h-4 accent-secondary rounded"
                  />
                  <span>24-Hour Express Turnaround</span>
                </div>
                <span className="text-xs font-bold text-primary">+₹2,000</span>
              </label>
            </div>

            {/* Total summary */}
            <div className="space-y-1 bg-surface-container-low p-4 rounded-xl border border-gray-100 mb-6">
              <DataRow label="Base Legal Drafting Fee" value={formatINR(activePackage.basePrice)} />
              {includePhysicalPresence && selectedPkgId !== 'sale_deed_drafting' && (
                <DataRow label="Physical Advocate Attendance" value="₹3,000" />
              )}
              {expressDelivery && <DataRow label="24-Hr Express Service" value="₹2,000" />}
              <DataRow
                label="Total Transparent Fee"
                value={formatINR(totalFee)}
                bold
                tone="text-secondary text-lg"
              />
            </div>

            {/* Booking Form */}
            {bookingSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                <span className="material-symbols-outlined text-emerald-600 text-2xl mb-1">
                  check_circle
                </span>
                <p className="font-display font-bold text-xs text-emerald-900">
                  Consultation Request Dispatched!
                </p>
                <p className="text-[11px] text-emerald-800 mt-0.5">
                  Our senior real estate advocate will call you within 1 hour to review your
                  documents.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full px-3 py-2.5 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:border-secondary"
                />
                <input
                  required
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full px-3 py-2.5 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:border-secondary"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary active:scale-[0.99] transition-all shadow-md cursor-pointer"
                >
                  Book Legal Service &amp; Upload Draft →
                </button>
              </form>
            )}

            <ToolDisclaimer>
              All legal services are rendered directly by Bar Council licensed real estate advocates
              with guaranteed confidentiality and verified title scrutiny.
            </ToolDisclaimer>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default PropertyLegalServicesTool;
