// State rules and clause templates for the Rent Agreement tool.
// Stamp duty and registration figures are indicative slabs used for estimation
// only — the sub-registrar's office is the final authority.

export type StampBase =
  | 'annual-rent'
  | 'total-rent'
  | 'total-rent-plus-deposit'
  | 'total-rent-plus-10pct-deposit';

export interface RentStateRule {
  id: string;
  name: string;
  /** Percentage applied to the base below. */
  stampPercent: number;
  base: StampBase;
  stampMin?: number;
  stampMax?: number;
  /** Flat registration fee in ₹. */
  registrationFee: number;
  /** Extra percentage-based registration component, if the state levies one. */
  registrationPercent?: number;
  note: string;
}

export const rentStateRules: RentStateRule[] = [
  {
    id: 'up',
    name: 'Uttar Pradesh (Noida, Ghaziabad, Greater Noida)',
    stampPercent: 2,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 200,
    note: 'For leases up to 11 months, UP levies 2% of the annual rent as stamp duty. Agreements beyond 11 months attract higher slabs and compulsory registration.',
  },
  {
    id: 'delhi',
    name: 'Delhi NCT',
    stampPercent: 2,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 1100,
    note: 'Delhi charges 2% of the average annual rent for leases up to 5 years. An 11-month agreement is commonly e-stamped and notarised rather than registered.',
  },
  {
    id: 'haryana',
    name: 'Haryana (Gurugram, Faridabad)',
    stampPercent: 1.5,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 1000,
    note: 'Haryana levies 1.5% of the average annual rent for leases up to 5 years, plus a registration fee where the deed is registered.',
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra (Mumbai, Pune)',
    stampPercent: 0.25,
    base: 'total-rent-plus-10pct-deposit',
    stampMin: 100,
    registrationFee: 1000,
    note: 'Leave & licence agreements attract 0.25% of the total rent for the term plus 10% of the refundable deposit. Registration is mandatory — ₹1,000 in urban areas, ₹500 in rural.',
  },
  {
    id: 'karnataka',
    name: 'Karnataka (Bengaluru)',
    stampPercent: 0.5,
    base: 'total-rent-plus-deposit',
    stampMin: 100,
    stampMax: 500,
    registrationFee: 500,
    note: 'Karnataka charges 0.5% of the total rent plus deposit, capped at ₹500 for agreements under 11 months.',
  },
  {
    id: 'telangana',
    name: 'Telangana (Hyderabad)',
    stampPercent: 0.5,
    base: 'total-rent',
    stampMin: 100,
    registrationFee: 1000,
    note: 'Telangana levies 0.5% of the total rent payable over the term for leases below one year.',
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu (Chennai)',
    stampPercent: 1,
    base: 'total-rent-plus-deposit',
    stampMin: 100,
    registrationFee: 1000,
    note: 'Tamil Nadu charges 1% of the total rent plus deposit for leases up to 11 months.',
  },
  {
    id: 'gujarat',
    name: 'Gujarat (Ahmedabad, Surat)',
    stampPercent: 1,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 500,
    note: 'Gujarat levies roughly 1% of the annual rent for short-term leases.',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan (Jaipur)',
    stampPercent: 1,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 500,
    note: 'Rajasthan applies about 1% of the annual rent for leases up to 11 months.',
  },
  {
    id: 'west-bengal',
    name: 'West Bengal (Kolkata)',
    stampPercent: 1,
    base: 'annual-rent',
    stampMin: 100,
    registrationFee: 1000,
    note: 'West Bengal levies stamp duty on a slab basis; roughly 1% of annual rent is used here as an estimate.',
  },
];

export interface AgreementClause {
  id: string;
  title: string;
  /** Rendered with {{token}} placeholders filled from the form. */
  body: string;
  /** Clauses the user can switch off. */
  optional?: boolean;
  defaultOn?: boolean;
}

export const agreementClauses: AgreementClause[] = [
  {
    id: 'term',
    title: 'Term of Tenancy',
    body: 'The tenancy shall commence on {{startDate}} and shall remain valid for a period of {{tenureMonths}} months, expiring on {{endDate}}. The agreement may be renewed thereafter on mutually agreed terms, with the rent revised by {{escalation}}% for each renewed term.',
  },
  {
    id: 'rent',
    title: 'Rent',
    body: 'The Tenant shall pay to the Landlord a monthly rent of ₹{{rent}} ({{rentWords}}), payable in advance on or before the {{rentDueDay}} day of each English calendar month, by bank transfer or any other mode mutually agreed upon.',
  },
  {
    id: 'deposit',
    title: 'Security Deposit',
    body: 'The Tenant has paid to the Landlord an interest-free refundable security deposit of ₹{{deposit}} ({{depositWords}}), the receipt of which the Landlord hereby acknowledges. This deposit shall be refunded to the Tenant at the time of vacating the said premises, after deducting any arrears of rent, unpaid utility bills, or the cost of damage beyond normal wear and tear.',
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Society Charges',
    body: 'The society maintenance charges shall be borne by the {{maintenancePayer}}. Electricity, water, gas, internet and any other utility consumption charges shall be borne by the Tenant and paid directly to the concerned authority before the due date.',
  },
  {
    id: 'use',
    title: 'Use of Premises',
    body: 'The said premises shall be used by the Tenant solely for {{purpose}} purposes. The Tenant shall not carry on any illegal, unlawful, hazardous or objectionable activity in the premises, nor store any inflammable or explosive material therein.',
  },
  {
    id: 'sublet',
    title: 'No Subletting',
    body: 'The Tenant shall not sublet, assign, transfer or part with possession of the said premises or any portion thereof to any third party without the prior written consent of the Landlord.',
  },
  {
    id: 'alterations',
    title: 'Alterations',
    body: 'The Tenant shall not make any structural additions or alterations to the said premises without the prior written consent of the Landlord. Any fixtures installed by the Tenant, if removable, may be taken away at the time of vacating, restoring the premises to its original condition.',
  },
  {
    id: 'repairs',
    title: 'Repairs',
    body: 'Day-to-day minor repairs and replacement of consumables such as bulbs, tubes and tap washers shall be carried out by the Tenant at their own cost. Major structural repairs, and repairs to the plumbing, wiring and seepage, shall be the responsibility of the Landlord.',
  },
  {
    id: 'inspection',
    title: 'Right of Inspection',
    body: 'The Landlord or their authorised representative shall have the right to enter and inspect the said premises at reasonable hours, after giving the Tenant at least 24 hours prior notice.',
  },
  {
    id: 'notice',
    title: 'Termination & Notice Period',
    body: 'Either party may terminate this agreement by serving {{noticePeriod}} months prior written notice to the other party. In the event of the Tenant defaulting on rent for two consecutive months, or breaching any covenant herein, the Landlord shall be entitled to terminate this agreement forthwith and repossess the premises.',
  },
  {
    id: 'lock-in',
    title: 'Lock-in Period',
    optional: true,
    defaultOn: true,
    body: 'This agreement shall carry a lock-in period of {{lockIn}} months from the date of commencement. Should the Tenant vacate before the expiry of the lock-in period, the rent for the balance lock-in period shall become payable to the Landlord and may be adjusted against the security deposit.',
  },
  {
    id: 'possession',
    title: 'Delivery of Possession',
    body: 'Upon expiry or earlier termination of this agreement, the Tenant shall peacefully hand over vacant and physical possession of the said premises to the Landlord, along with all fixtures and fittings in good working condition, normal wear and tear excepted.',
  },
  {
    id: 'painting',
    title: 'Painting Charges',
    optional: true,
    defaultOn: false,
    body: 'The Tenant shall, at the time of vacating the said premises, hand over the premises freshly painted, or alternatively the Landlord shall be entitled to deduct the actual painting cost from the security deposit.',
  },
  {
    id: 'pets',
    title: 'Pets',
    optional: true,
    defaultOn: false,
    body: 'The Tenant is permitted to keep domestic pets in the said premises, provided the Tenant ensures no nuisance is caused to neighbouring occupants and bears the cost of any damage caused by such pets.',
  },
  {
    id: 'jurisdiction',
    title: 'Governing Law & Jurisdiction',
    body: 'This agreement shall be governed by the laws of India, and the courts at {{city}} shall have exclusive jurisdiction over any dispute arising out of or in connection with this agreement.',
  },
];

export const maintenancePayerOptions = ['Landlord', 'Tenant'];
export const purposeOptions = ['residential', 'commercial', 'office'];
