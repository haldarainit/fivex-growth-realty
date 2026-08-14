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

// The five free tools offered under Tools & Calculators.
export const propertyTools: PropertyTool[] = [
  {
    id: 'buy-vs-rent',
    slug: 'buy-vs-rent-calculator',
    title: 'Buy vs Rent Calculator',
    shortTitle: 'Buy vs Rent',
    tagline: 'Should you buy this home or keep renting?',
    description:
      'Compare the true 10-year cost of buying against renting — EMI, stamp duty, maintenance and appreciation on one side, rent hikes and invested savings on the other. Get your break-even year in seconds.',
    icon: 'balance',
    badge: 'Most Used',
    accent: 'green',
    highlights: ['Break-even year', 'Net worth comparison', 'Full EMI schedule'],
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
    id: 'rent-agreement',
    slug: 'rent-agreement',
    title: 'Rent Agreement',
    shortTitle: 'Rent Agreement',
    tagline: 'Draft a rent agreement in 5 minutes.',
    description:
      'Fill in landlord, tenant and property details to generate a ready-to-print 11-month rent agreement with all standard clauses. Also calculates the e-stamp and registration cost for your state.',
    icon: 'contract',
    badge: 'New',
    accent: 'slate',
    highlights: ['Print / download draft', 'State e-stamp cost', 'All standard clauses'],
  },
];

export const getToolBySlug = (slug: string): PropertyTool | undefined =>
  propertyTools.find((tool) => tool.slug === slug);

export const toolHref = (tool: PropertyTool): string => `/tools/${tool.slug}`;

// Tailwind class sets per accent, kept here so cards stay consistent everywhere.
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
    iconBg: 'bg-emerald-light/15',
    iconText: 'text-emerald-light',
    ring: 'hover:border-emerald-light/50',
  },
  slate: {
    iconBg: 'bg-on-surface-variant/10',
    iconText: 'text-on-surface-variant',
    ring: 'hover:border-outline/40',
  },
};
