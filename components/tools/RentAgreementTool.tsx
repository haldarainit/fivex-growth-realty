'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Panel,
  TextField,
  TextAreaField,
  SelectField,
  SegmentedField,
  StatTile,
  DataRow,
  ToolDisclaimer,
} from '@/components/tools/ToolControls';
import {
  rentStateRules,
  agreementClauses,
  maintenancePayerOptions,
  purposeOptions,
} from '@/data/rentAgreementData';
import { formatINR, numberToWords, parseAmount } from '@/lib/finance';

// ─── Date helpers ────────────────────────────────────────────────────────────

const toISO = (d: Date) => d.toISOString().slice(0, 10);

const addMonths = (iso: string, months: number): string => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  const target = new Date(d);
  target.setMonth(target.getMonth() + months);
  target.setDate(target.getDate() - 1);
  return toISO(target);
};

const formatLongDate = (iso: string): string => {
  if (!iso) return '____________';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '____________';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
};

const ordinal = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] ?? s[v] ?? s[0]}`;
};

// ─── Component ───────────────────────────────────────────────────────────────

const blank = '____________';
const fallback = (v: string) => (v.trim() ? v.trim() : blank);

export const RentAgreementTool: React.FC = () => {
  const [tab, setTab] = useState<'draft' | 'stamp'>('draft');

  // Parties
  const [landlordName, setLandlordName] = useState('');
  const [landlordParentage, setLandlordParentage] = useState('');
  const [landlordAddress, setLandlordAddress] = useState('');
  const [tenantName, setTenantName] = useState('');
  const [tenantParentage, setTenantParentage] = useState('');
  const [tenantAddress, setTenantAddress] = useState('');

  // Property
  const [propertyAddress, setPropertyAddress] = useState('');
  const [city, setCity] = useState('Noida');
  const [stateId, setStateId] = useState('up');
  const [propertyDetails, setPropertyDetails] = useState('');
  const [fixtures, setFixtures] = useState('');

  // Terms
  const [rent, setRent] = useState(25000);
  const [deposit, setDeposit] = useState(50000);
  const [startDate, setStartDate] = useState('');
  const [tenureMonths, setTenureMonths] = useState(11);
  const [lockIn, setLockIn] = useState(6);
  const [noticePeriod, setNoticePeriod] = useState(2);
  const [rentDueDay, setRentDueDay] = useState(5);
  const [escalation, setEscalation] = useState(5);
  const [maintenancePayer, setMaintenancePayer] = useState('Tenant');
  const [purpose, setPurpose] = useState('residential');

  const [enabledClauses, setEnabledClauses] = useState<string[]>(
    agreementClauses.filter((c) => !c.optional || c.defaultOn).map((c) => c.id)
  );

  const previewRef = useRef<HTMLDivElement>(null);

  // Deliberately not pre-filled with today — the commencement date of a legal
  // document should be a conscious choice, not a silent default.
  const endDate = useMemo(() => addMonths(startDate, tenureMonths), [startDate, tenureMonths]);

  const toggleClause = (id: string) =>
    setEnabledClauses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );

  // ─── Stamp duty ────────────────────────────────────────────────────────
  const stamp = useMemo(() => {
    const rule = rentStateRules.find((r) => r.id === stateId) ?? rentStateRules[0];
    const totalRent = rent * tenureMonths;
    const annualRent = rent * 12;

    let base = annualRent;
    let baseLabel = 'Annual rent';
    if (rule.base === 'total-rent') {
      base = totalRent;
      baseLabel = `Total rent for ${tenureMonths} months`;
    } else if (rule.base === 'total-rent-plus-deposit') {
      base = totalRent + deposit;
      baseLabel = 'Total rent + security deposit';
    } else if (rule.base === 'total-rent-plus-10pct-deposit') {
      base = totalRent + deposit * 0.1;
      baseLabel = 'Total rent + 10% of deposit';
    }

    let duty = (base * rule.stampPercent) / 100;
    if (rule.stampMin) duty = Math.max(duty, rule.stampMin);
    if (rule.stampMax) duty = Math.min(duty, rule.stampMax);

    const registration = rule.registrationFee;

    return { rule, base, baseLabel, duty, registration, total: duty + registration };
  }, [stateId, rent, tenureMonths, deposit]);

  // ─── Document body ─────────────────────────────────────────────────────
  const clauses = useMemo(() => {
    const tokens: Record<string, string> = {
      startDate: formatLongDate(startDate),
      endDate: formatLongDate(endDate),
      tenureMonths: String(tenureMonths),
      escalation: String(escalation),
      rent: rent.toLocaleString('en-IN'),
      rentWords: `${numberToWords(rent)} Rupees Only`,
      rentDueDay: ordinal(rentDueDay),
      deposit: deposit.toLocaleString('en-IN'),
      depositWords: `${numberToWords(deposit)} Rupees Only`,
      maintenancePayer: maintenancePayer,
      purpose,
      noticePeriod: String(noticePeriod),
      lockIn: String(lockIn),
      city: fallback(city),
    };

    return agreementClauses
      .filter((c) => enabledClauses.includes(c.id))
      .map((c) => ({
        ...c,
        text: c.body.replace(/\{\{(\w+)\}\}/g, (_, key: string) => tokens[key] ?? blank),
      }));
  }, [
    startDate,
    endDate,
    tenureMonths,
    escalation,
    rent,
    rentDueDay,
    deposit,
    maintenancePayer,
    purpose,
    noticePeriod,
    lockIn,
    city,
    enabledClauses,
  ]);

  const documentHTML = () => previewRef.current?.innerHTML ?? '';

  const wrapDocument = (inner: string) => `<!DOCTYPE html>
<html><head><meta charset="utf-8" /><title>Rent Agreement</title>
<style>
  body { font-family: 'Times New Roman', Times, serif; line-height: 1.7; color: #111; max-width: 780px; margin: 40px auto; padding: 0 24px; }
  h1 { text-align: center; font-size: 20px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
  h2 { font-size: 14px; margin: 22px 0 6px; text-transform: uppercase; }
  p { margin: 10px 0; text-align: justify; }
  ol { padding-left: 22px; }
  li { margin-bottom: 12px; text-align: justify; }
  .meta { text-align: center; font-size: 12px; margin-bottom: 24px; }
  .sign { display: flex; justify-content: space-between; margin-top: 60px; }
  .sign div { width: 45%; border-top: 1px solid #111; padding-top: 6px; font-size: 13px; }
  .witness { margin-top: 46px; font-size: 13px; }
</style></head><body>${inner}</body></html>`;

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=900,height=700');
    if (!win) return;
    win.document.write(wrapDocument(documentHTML()));
    win.document.close();
    win.focus();
    win.print();
  };

  const handleDownload = () => {
    const blob = new Blob([wrapDocument(documentHTML())], {
      type: 'application/msword;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rent-Agreement-${(tenantName || 'draft').replace(/\s+/g, '-')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 bg-surface-container p-1.5 rounded-2xl w-full sm:w-fit">
        {([
          { id: 'draft', label: 'Create Agreement', icon: 'edit_document' },
          { id: 'stamp', label: 'Stamp Duty Calculator', icon: 'payments' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide transition-all cursor-pointer ${
              tab === t.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-base">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'stamp' ? (
        <StampDutyPanel
          stateId={stateId}
          setStateId={setStateId}
          rent={rent}
          setRent={setRent}
          deposit={deposit}
          setDeposit={setDeposit}
          tenureMonths={tenureMonths}
          setTenureMonths={setTenureMonths}
          stamp={stamp}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ─── Form ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-5 space-y-6">
            <Panel title="Landlord (Lessor)" icon="person">
              <div className="space-y-4">
                <TextField
                  label="Full Name"
                  value={landlordName}
                  onChange={setLandlordName}
                  placeholder="e.g. Rajesh Kumar Sharma"
                  required
                />
                <TextField
                  label="S/o · W/o · D/o"
                  value={landlordParentage}
                  onChange={setLandlordParentage}
                  placeholder="e.g. S/o Late Ram Prasad Sharma"
                />
                <TextAreaField
                  label="Permanent Address"
                  value={landlordAddress}
                  onChange={setLandlordAddress}
                  placeholder="House no., street, locality, city, PIN"
                  rows={2}
                />
              </div>
            </Panel>

            <Panel title="Tenant (Lessee)" icon="person_add">
              <div className="space-y-4">
                <TextField
                  label="Full Name"
                  value={tenantName}
                  onChange={setTenantName}
                  placeholder="e.g. Ankit Verma"
                  required
                />
                <TextField
                  label="S/o · W/o · D/o"
                  value={tenantParentage}
                  onChange={setTenantParentage}
                  placeholder="e.g. S/o Suresh Verma"
                />
                <TextAreaField
                  label="Permanent Address"
                  value={tenantAddress}
                  onChange={setTenantAddress}
                  placeholder="House no., street, locality, city, PIN"
                  rows={2}
                />
              </div>
            </Panel>

            <Panel title="Property Let Out" icon="home">
              <div className="space-y-4">
                <TextAreaField
                  label="Complete Address of Premises"
                  value={propertyAddress}
                  onChange={setPropertyAddress}
                  placeholder="Flat no., tower, project, sector, city, PIN"
                  rows={2}
                />
                <div className="grid grid-cols-2 gap-3">
                  <TextField label="City" value={city} onChange={setCity} placeholder="Noida" />
                  <SelectField
                    label="State"
                    value={stateId}
                    onChange={setStateId}
                    options={rentStateRules.map((r) => ({ value: r.id, label: r.name }))}
                  />
                </div>
                <TextField
                  label="Property Description"
                  value={propertyDetails}
                  onChange={setPropertyDetails}
                  placeholder="e.g. 3 BHK flat admeasuring 1,450 sq.ft. with 1 covered parking"
                />
                <TextAreaField
                  label="Fixtures & Fittings Handed Over"
                  value={fixtures}
                  onChange={setFixtures}
                  placeholder="e.g. 4 fans, 6 tube lights, 2 ACs, 1 geyser, modular kitchen, 3 wardrobes"
                  rows={2}
                />
              </div>
            </Panel>

            <Panel title="Commercial Terms" icon="handshake">
              <div className="grid grid-cols-2 gap-3">
                <MoneyInput label="Monthly Rent" value={rent} onChange={setRent} />
                <MoneyInput label="Security Deposit" value={deposit} onChange={setDeposit} />
                <TextField
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={setStartDate}
                  required
                />
                <NumberInput
                  label="Tenure (months)"
                  value={tenureMonths}
                  onChange={setTenureMonths}
                  min={1}
                  max={60}
                />
                <NumberInput
                  label="Lock-in (months)"
                  value={lockIn}
                  onChange={setLockIn}
                  min={0}
                  max={36}
                />
                <NumberInput
                  label="Notice (months)"
                  value={noticePeriod}
                  onChange={setNoticePeriod}
                  min={0}
                  max={6}
                />
                <NumberInput
                  label="Rent Due Day"
                  value={rentDueDay}
                  onChange={setRentDueDay}
                  min={1}
                  max={28}
                />
                <NumberInput
                  label="Renewal Hike (%)"
                  value={escalation}
                  onChange={setEscalation}
                  min={0}
                  max={30}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 mt-4">
                <SegmentedField
                  label="Maintenance Paid By"
                  value={maintenancePayer}
                  onChange={setMaintenancePayer}
                  options={maintenancePayerOptions.map((o) => ({ value: o, label: o }))}
                  columns="grid-cols-2"
                />
                <SegmentedField
                  label="Purpose of Use"
                  value={purpose}
                  onChange={setPurpose}
                  options={purposeOptions.map((o) => ({
                    value: o,
                    label: o.charAt(0).toUpperCase() + o.slice(1),
                  }))}
                  columns="grid-cols-3"
                />
              </div>
            </Panel>

            <Panel title="Optional Clauses" icon="rule">
              <div className="space-y-2.5">
                {agreementClauses
                  .filter((c) => c.optional)
                  .map((c) => (
                    <label
                      key={c.id}
                      className="flex items-start gap-2.5 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={enabledClauses.includes(c.id)}
                        onChange={() => toggleClause(c.id)}
                        className="mt-0.5 w-4 h-4 accent-secondary cursor-pointer flex-shrink-0"
                      />
                      <span className="text-xs font-semibold text-primary/80 group-hover:text-primary">
                        {c.title}
                      </span>
                    </label>
                  ))}
              </div>
              <p className="text-[11px] text-on-surface-variant mt-4 leading-relaxed">
                All other clauses — rent, deposit, notice, subletting, repairs and jurisdiction —
                are standard and always included.
              </p>
            </Panel>
          </div>

          {/* ─── Preview ──────────────────────────────────────────────── */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3 justify-between bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-secondary">description</span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-primary">Live Draft Preview</p>
                  <p className="text-[11px] text-on-surface-variant">
                    Updates as you type · {clauses.length} clauses
                  </p>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 bg-primary text-white px-4 py-2.5 rounded-xl font-extrabold text-[11px] uppercase tracking-wider hover:brightness-125 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">print</span>
                  Print
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 bg-secondary text-white px-4 py-2.5 rounded-xl font-extrabold text-[11px] uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  Download
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 max-h-[900px] overflow-y-auto">
              <div ref={previewRef} className="font-[Georgia,serif] text-[13px] leading-[1.85] text-gray-900">
                <h1 className="text-center font-bold text-lg uppercase tracking-wide mb-1">
                  Rent Agreement
                </h1>
                <p className="meta text-center text-[11px] text-gray-600 mb-6">
                  (Leave and Licence · {tenureMonths} Months)
                </p>

                <p>
                  This Rent Agreement is made and executed at{' '}
                  <strong>{fallback(city)}</strong> on this{' '}
                  <strong>{formatLongDate(startDate)}</strong>
                </p>

                <p>
                  <strong>BETWEEN</strong>
                </p>
                <p>
                  <strong>{fallback(landlordName)}</strong>
                  {landlordParentage.trim() ? `, ${landlordParentage.trim()}` : ''}, resident of{' '}
                  {fallback(landlordAddress)} (hereinafter referred to as the{' '}
                  <strong>&ldquo;LANDLORD&rdquo;</strong>, which expression shall, unless repugnant
                  to the context, include their heirs, legal representatives, successors and
                  assigns) of the <strong>FIRST PART</strong>;
                </p>

                <p>
                  <strong>AND</strong>
                </p>
                <p>
                  <strong>{fallback(tenantName)}</strong>
                  {tenantParentage.trim() ? `, ${tenantParentage.trim()}` : ''}, resident of{' '}
                  {fallback(tenantAddress)} (hereinafter referred to as the{' '}
                  <strong>&ldquo;TENANT&rdquo;</strong>, which expression shall, unless repugnant to
                  the context, include their heirs, legal representatives, successors and assigns)
                  of the <strong>SECOND PART</strong>.
                </p>

                <p>
                  <strong>WHEREAS</strong> the Landlord is the absolute and lawful owner of the
                  property situated at <strong>{fallback(propertyAddress)}</strong>
                  {propertyDetails.trim() ? `, being ${propertyDetails.trim()}` : ''} (hereinafter
                  referred to as the <strong>&ldquo;said premises&rdquo;</strong>).
                </p>

                <p>
                  <strong>AND WHEREAS</strong> the Tenant has approached the Landlord to take the
                  said premises on rent, and the Landlord has agreed to let out the same on the
                  terms and conditions hereinafter appearing.
                </p>

                <p>
                  <strong>
                    NOW THIS AGREEMENT WITNESSETH AS UNDER:
                  </strong>
                </p>

                <ol className="list-decimal pl-6 space-y-3">
                  {clauses.map((c) => (
                    <li key={c.id}>
                      <strong>{c.title}:</strong> {c.text}
                    </li>
                  ))}
                  {fixtures.trim() && (
                    <li>
                      <strong>Fixtures &amp; Fittings:</strong> The said premises is handed over
                      along with the following fixtures and fittings in good working condition:{' '}
                      {fixtures.trim()}. The Tenant shall return the same in like condition, normal
                      wear and tear excepted.
                    </li>
                  )}
                </ol>

                <p className="mt-6">
                  <strong>IN WITNESS WHEREOF</strong> the parties hereto have set and subscribed
                  their respective hands to this agreement on the day, month and year first above
                  written, in the presence of the witnesses named below.
                </p>

                <div className="sign flex justify-between gap-8 mt-14">
                  <div className="w-1/2 border-t border-gray-900 pt-2 text-xs">
                    <strong>{fallback(landlordName)}</strong>
                    <br />
                    (LANDLORD)
                  </div>
                  <div className="w-1/2 border-t border-gray-900 pt-2 text-xs">
                    <strong>{fallback(tenantName)}</strong>
                    <br />
                    (TENANT)
                  </div>
                </div>

                <div className="witness mt-12 text-xs">
                  <p>
                    <strong>WITNESSES:</strong>
                  </p>
                  <p className="mt-4">1. Name: ______________________ Signature: ______________</p>
                  <p className="mt-1">&nbsp;&nbsp;&nbsp;&nbsp;Address: _______________________________________</p>
                  <p className="mt-4">2. Name: ______________________ Signature: ______________</p>
                  <p className="mt-1">&nbsp;&nbsp;&nbsp;&nbsp;Address: _______________________________________</p>
                </div>
              </div>
            </div>

            <ToolDisclaimer>
              This is a standard draft for convenience and is not legal advice. Have it reviewed by
              an advocate before signing, execute it on e-stamp paper of the correct value for your
              state, and register it at the sub-registrar&apos;s office where the law requires —
              agreements running 12 months or longer must be registered under Section 17 of the
              Registration Act, 1908.
            </ToolDisclaimer>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Stamp duty tab ──────────────────────────────────────────────────────────

interface StampResult {
  rule: (typeof rentStateRules)[number];
  base: number;
  baseLabel: string;
  duty: number;
  registration: number;
  total: number;
}

const StampDutyPanel: React.FC<{
  stateId: string;
  setStateId: (v: string) => void;
  rent: number;
  setRent: (v: number) => void;
  deposit: number;
  setDeposit: (v: number) => void;
  tenureMonths: number;
  setTenureMonths: (v: number) => void;
  stamp: StampResult;
}> = ({
  stateId,
  setStateId,
  rent,
  setRent,
  deposit,
  setDeposit,
  tenureMonths,
  setTenureMonths,
  stamp,
}) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-5">
      <Panel title="Agreement Details" icon="gavel">
        <div className="space-y-4">
          <SelectField
            label="State"
            value={stateId}
            onChange={setStateId}
            options={rentStateRules.map((r) => ({ value: r.id, label: r.name }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <MoneyInput label="Monthly Rent" value={rent} onChange={setRent} />
            <MoneyInput label="Security Deposit" value={deposit} onChange={setDeposit} />
          </div>
          <NumberInput
            label="Agreement Tenure (months)"
            value={tenureMonths}
            onChange={setTenureMonths}
            min={1}
            max={60}
          />
        </div>
      </Panel>
    </div>

    <div className="lg:col-span-7 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile
          label="Stamp Duty"
          value={formatINR(stamp.duty)}
          sub={`${stamp.rule.stampPercent}% of base`}
          tone="gold"
          icon="approval"
        />
        <StatTile
          label="Registration Fee"
          value={formatINR(stamp.registration)}
          sub="indicative"
          icon="how_to_reg"
        />
        <StatTile
          label="Total Payable"
          value={formatINR(stamp.total)}
          sub="stamp + registration"
          tone="dark"
          icon="account_balance"
        />
      </div>

      <Panel title="How It Is Calculated" icon="calculate">
        <DataRow label="State" value={stamp.rule.name} />
        <DataRow label="Calculation base" value={stamp.baseLabel} />
        <DataRow label="Base amount" value={formatINR(stamp.base)} />
        <DataRow label="Stamp duty rate" value={`${stamp.rule.stampPercent}%`} />
        {stamp.rule.stampMax && (
          <DataRow label="Capped at" value={formatINR(stamp.rule.stampMax)} />
        )}
        <DataRow label="Stamp duty" value={formatINR(stamp.duty)} bold />
        <DataRow label="Registration fee" value={formatINR(stamp.registration)} />
        <DataRow label="Total" value={formatINR(stamp.total)} bold tone="text-secondary" />
      </Panel>

      <div className="flex items-start gap-3 bg-secondary/10 border border-secondary/30 rounded-xl p-4">
        <span className="material-symbols-outlined text-secondary flex-shrink-0">info</span>
        <p className="text-xs text-primary/80 leading-relaxed">{stamp.rule.note}</p>
      </div>

      <ToolDisclaimer>
        Stamp duty and registration charges are revised by state governments from time to time and
        may vary by municipal area, agreement type and whether the deed is registered or merely
        notarised. Treat this as an estimate and confirm the exact payable amount with your
        sub-registrar&apos;s office or an authorised e-stamp vendor before execution.
      </ToolDisclaimer>
    </div>
  </div>
);

// ─── Small inputs ────────────────────────────────────────────────────────────

const MoneyInput: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
}> = ({ label, value, onChange }) => (
  <div>
    <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
      {label}
    </label>
    <div className="flex items-center">
      <span className="text-on-surface-variant font-bold text-sm px-2.5 py-2.5 bg-surface-container rounded-l-xl border border-r-0 border-outline-variant/60">
        ₹
      </span>
      <input
        type="text"
        inputMode="numeric"
        value={value ? value.toLocaleString('en-IN') : ''}
        onChange={(e) => onChange(parseAmount(e.target.value))}
        className="w-full px-3 py-2.5 text-sm font-semibold text-primary bg-white border border-outline-variant/60 rounded-r-xl outline-none focus:border-secondary transition-colors tabular-nums"
      />
    </div>
  </div>
);

const NumberInput: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
}> = ({ label, value, onChange, min, max }) => (
  <div>
    <label className="block text-[11px] font-bold text-primary/80 uppercase tracking-wide mb-1.5">
      {label}
    </label>
    <input
      type="number"
      min={min}
      max={max}
      value={value}
      onChange={(e) => {
        const n = Number(e.target.value);
        onChange(Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min);
      }}
      className="w-full px-3 py-2.5 text-sm font-semibold text-primary bg-white border border-outline-variant/60 rounded-xl outline-none focus:border-secondary transition-colors tabular-nums"
    />
  </div>
);

export default RentAgreementTool;
