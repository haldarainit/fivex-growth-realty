export interface PropertyTool {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  badge?: string;
  accent: 'green' | 'gold' | 'emerald' | 'slate';
  highlights: string[];
}

export const propertyTools: PropertyTool[] = [
  // ─── Financial & Decision Calculators ─────────────────────────
  {
    id: 'buy-vs-rent',
    slug: 'buy-vs-rent-calculator',
    title: 'Buy vs Rent Calculator',
    shortTitle: 'Buy vs Rent',
    tagline: 'Should you buy this home or keep renting?',
    description:
      'Compare the true 10-year cost of buying against renting — EMI, stamp duty, maintenance and appreciation on one side, rent hikes and invested savings on the other. Get your break-even year in seconds.',
    icon: 'balance',
    badge: 'Popular',
    accent: 'green',
    highlights: ['Break-even year', 'Net worth comparison', 'Full EMI schedule'],
  },
  {
    id: 'stamp-duty',
    slug: 'stamp-duty-calculator',
    title: 'Stamp Duty Calculator',
    shortTitle: 'Stamp Duty',
    tagline: 'Calculate state-wise stamp duty & registration fees.',
    description:
      'Instantly calculate exact Stamp Duty & Registration charges across Uttar Pradesh, Haryana, Delhi, Maharashtra, Karnataka and more — with female buyer concessions, circle rates, and total tax breakdown.',
    icon: 'receipt_long',
    badge: 'Updated 2025',
    accent: 'gold',
    highlights: ['State-wise official rates', 'Women buyer rebate', 'Circle vs market rate'],
  },
  {
    id: 'affordability',
    slug: 'affordability-calculator',
    title: 'Affordability Calculator',
    shortTitle: 'Affordability',
    tagline: 'How much home can I actually afford?',
    description:
      'Enter your income, existing EMIs and savings. We apply the same FOIR and LTV rules banks use to tell you your realistic home budget, sanctioned loan amount and the EMI you will be paying.',
    icon: 'savings',
    accent: 'green',
    highlights: ['Bank FOIR logic', 'RBI LTV caps', 'Stamp duty included'],
  },
  {
    id: 'property-valuation',
    slug: 'online-property-valuation',
    title: 'Online Property Valuation',
    shortTitle: 'Property Valuation',
    tagline: 'What is my property worth today?',
    description:
      'Get an instant indicative market value for any residential or commercial property across Delhi NCR, Noida, Greater Noida, Yamuna Expressway and Gurugram — based on locality rates, age, floor, facing and furnishing.',
    icon: 'real_estate_agent',
    badge: 'Free Report',
    accent: 'gold',
    highlights: ['Locality rate card', 'Value range ±8%', 'Expected monthly rent'],
  },
  {
    id: 'property-rates',
    slug: 'property-rates',
    title: 'Property Rates & Price Trends',
    shortTitle: 'Property Rates',
    tagline: 'Explore live per sq.ft rates & 5-year price trends.',
    description:
      'Check registered transaction rates, 1-year, 3-year and 5-year CAGR price trends, and rental yields across 50+ micro-markets in Noida, Greater Noida, Yamuna Expressway, Gurugram and Delhi NCR.',
    icon: 'trending_up',
    badge: 'Live Data',
    accent: 'emerald',
    highlights: ['1Y / 3Y / 5Y CAGR Trends', 'Micro-market rate cards', 'Rental yield analysis'],
  },
  {
    id: 'price-heatmap',
    slug: 'price-heatmap',
    title: 'Price Heatmap',
    shortTitle: 'Price Heatmap',
    tagline: 'Visual price & rental yield heatmap of NCR micro-markets.',
    description:
      'Explore an interactive color-coded heatmap comparing capital values (₹/sq.ft), rental yields, and high-growth infrastructure corridors across Noida, Greater Noida, Yamuna Expressway and Gurugram.',
    icon: 'map',
    badge: 'Interactive Map',
    accent: 'emerald',
    highlights: ['Capital value heatmap', 'Rental yield matrix', 'Growth corridor filter'],
  },

  // ─── Legal & Due Diligence ────────────────────────────────────
  {
    id: 'title-search',
    slug: 'title-search',
    title: 'Title Search & Encumbrance Check',
    shortTitle: 'Title Search',
    tagline: 'Verify 30-year property ownership & legal chain of title.',
    description:
      'Conduct complete property title due diligence — check 30-year historical title chain, verify Encumbrance Certificates (EC), detect bank mortgages, and prevent fraudulent duplicate sales.',
    icon: 'search_check',
    badge: 'Legal Due Diligence',
    accent: 'slate',
    highlights: ['30-year chain audit', 'Encumbrance verification', 'Bank mortgage check'],
  },
  {
    id: 'litigation-search',
    slug: 'litigation-search',
    title: 'Litigation Search',
    shortTitle: 'Litigation Search',
    tagline: 'Check court disputes, NCLT insolvency & RERA cases.',
    description:
      'Screen builders, landowners, and properties for pending disputes across High Courts, District Courts, RERA authorities, NCLT insolvency proceedings, and consumer forums before booking.',
    icon: 'gavel',
    badge: 'Risk Protection',
    accent: 'slate',
    highlights: ['RERA & NCLT case scanner', 'Land title dispute check', 'Insolvency risk flag'],
  },
  {
    id: 'property-legal-services',
    slug: 'property-legal-services',
    title: 'Property Legal Services',
    shortTitle: 'Legal Services',
    tagline: 'Agreement drafting, registration assistance & legal vetting.',
    description:
      'Get your Builder-Buyer Agreement, Sale Deed, General Power of Attorney, Relinquishment Deed and Lease Agreement drafted and vetted by expert real estate advocates with guaranteed turnaround.',
    icon: 'policy',
    accent: 'gold',
    highlights: ['ATS / Sale deed vetting', 'Sub-registrar assistance', 'RERA grievance filings'],
  },
  {
    id: 'escrow-services',
    slug: 'escrow-services',
    title: 'Escrow Services',
    shortTitle: 'Escrow Services',
    tagline: 'Secure real estate token & milestone payments in tripartite escrow.',
    description:
      'Safeguard your hard-earned token advance and transaction money with bank-backed tripartite escrow accounts. Funds are only released to the seller upon verified title clearance and registry milestones.',
    icon: 'lock',
    badge: '100% Safe',
    accent: 'emerald',
    highlights: ['Bank-backed trustee account', 'Milestone release logic', 'Zero token forfeit risk'],
  },

  // ─── Guides & Lifestyle ───────────────────────────────────────
  {
    id: 'buyer-guide',
    slug: 'buyer-guide',
    title: 'Home Buyer Guide',
    shortTitle: 'Buyer Guide',
    tagline: 'Step-by-step master guide & checklist for home buyers.',
    description:
      'Your comprehensive 8-stage roadmap to buying property in India — from budget planning, locality selection and RERA verification to bank sanctions, stamp duty payment and possession handover.',
    icon: 'menu_book',
    badge: 'Complete Roadmap',
    accent: 'green',
    highlights: ['8-stage journey checklist', 'Red flag indicators', 'Downloadable checklist'],
  },
  {
    id: 'vastu',
    slug: 'vastu-calculator',
    title: 'Vastu Calculator',
    shortTitle: 'Vastu Calculator',
    tagline: 'How Vastu-compliant is your home?',
    description:
      'Select the direction of your entrance, kitchen, master bedroom, pooja room and more. Get a Vastu score out of 100, a zone-by-zone verdict and practical remedies you can actually apply without breaking walls.',
    icon: 'explore',
    accent: 'emerald',
    highlights: ['Score out of 100', '10 zones checked', 'Remedy for every flaw'],
  },
  {
    id: 'rent-agreement',
    slug: 'rent-agreement',
    title: 'Rent Agreement',
    shortTitle: 'Rent Agreement',
    tagline: 'Draft a rent agreement in 5 minutes.',
    description:
      'Fill in landlord, tenant and property details to generate a ready-to-print 11-month rent agreement with all standard clauses. Also calculates the e-stamp and registration cost for your state.',
    icon: 'contract',
    badge: 'Free Draft',
    accent: 'slate',
    highlights: ['Print / download draft', 'State e-stamp cost', 'All standard clauses'],
  },
];

export const getToolBySlug = (slug: string): PropertyTool | undefined =>
  propertyTools.find((tool) => tool.slug === slug);

export const toolHref = (tool: PropertyTool): string => `/tools/${tool.slug}`;

export const toolAccentClasses: Record<
  PropertyTool['accent'],
  { iconBg: string; iconText: string; ring: string }
> = {
  green: {
    iconBg: 'bg-primary/10',
    iconText: 'text-primary',
    ring: 'hover:border-primary/40',
  },
  gold: {
    iconBg: 'bg-secondary/15',
    iconText: 'text-secondary',
    ring: 'hover:border-secondary/50',
  },
  emerald: {
    iconBg: 'bg-emerald-600/15',
    iconText: 'text-emerald-700',
    ring: 'hover:border-emerald-500/50',
  },
  slate: {
    iconBg: 'bg-on-surface-variant/10',
    iconText: 'text-on-surface-variant',
    ring: 'hover:border-outline/40',
  },
};
