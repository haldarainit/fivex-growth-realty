// Rate cards and adjustment factors powering the Online Property Valuation tool.
// Base rates are indicative ₹ per sq.ft. on super built-up area for the
// micro-markets FiveX Growth Realty operates in, reviewed periodically.

export interface ValuationLocality {
  id: string;
  name: string;
  /** Indicative ₹ / sq.ft. for a mid-segment apartment. */
  baseRate: number;
  /** Observed year-on-year appreciation, %. */
  growth: number;
  /** Gross annual rental yield for residential stock, %. */
  rentalYield: number;
}

export interface ValuationRegion {
  id: string;
  name: string;
  localities: ValuationLocality[];
}

export const valuationRegions: ValuationRegion[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    localities: [
      { id: 'dwarka', name: 'Dwarka', baseRate: 11200, growth: 7.5, rentalYield: 3.1 },
      { id: 'dwarka-expressway', name: 'Dwarka Expressway', baseRate: 12800, growth: 11.2, rentalYield: 2.9 },
      { id: 'rohini', name: 'Rohini', baseRate: 9800, growth: 6.2, rentalYield: 3.3 },
      { id: 'saket', name: 'Saket / South Delhi', baseRate: 24500, growth: 5.8, rentalYield: 2.4 },
      { id: 'vasant-kunj', name: 'Vasant Kunj', baseRate: 21500, growth: 6.0, rentalYield: 2.6 },
    ],
  },
  {
    id: 'noida',
    name: 'Noida',
    localities: [
      { id: 'noida-expressway', name: 'Noida Expressway', baseRate: 9600, growth: 12.5, rentalYield: 3.4 },
      { id: 'sector-150', name: 'Sector 150', baseRate: 12500, growth: 14.0, rentalYield: 3.0 },
      { id: 'sector-137', name: 'Sector 137', baseRate: 9200, growth: 11.0, rentalYield: 3.6 },
      { id: 'sector-93', name: 'Sector 93 / 93A', baseRate: 14200, growth: 8.5, rentalYield: 2.8 },
      { id: 'sector-76', name: 'Sector 76 / 77 / 78', baseRate: 10600, growth: 10.2, rentalYield: 3.5 },
      { id: 'sector-128', name: 'Sector 128 (Jaypee Wish Town)', baseRate: 13800, growth: 9.4, rentalYield: 2.9 },
      { id: 'new-noida', name: 'New Noida (Dadri–Noida–Ghaziabad)', baseRate: 5900, growth: 16.5, rentalYield: 3.2 },
    ],
  },
  {
    id: 'greater-noida',
    name: 'Greater Noida',
    localities: [
      { id: 'noida-extension', name: 'Noida Extension (Greater Noida West)', baseRate: 7600, growth: 15.0, rentalYield: 3.7 },
      { id: 'pari-chowk', name: 'Pari Chowk', baseRate: 7100, growth: 11.8, rentalYield: 3.4 },
      { id: 'knowledge-park', name: 'Knowledge Park', baseRate: 6100, growth: 10.5, rentalYield: 3.8 },
      { id: 'alpha-beta', name: 'Alpha / Beta / Gamma Sectors', baseRate: 6800, growth: 9.6, rentalYield: 3.5 },
      { id: 'greater-noida-central', name: 'Greater Noida Central', baseRate: 6500, growth: 10.0, rentalYield: 3.6 },
    ],
  },
  {
    id: 'yamuna-expressway',
    name: 'Yamuna Expressway & Jewar',
    localities: [
      { id: 'yamuna-sector-18', name: 'YEIDA Sector 18', baseRate: 6900, growth: 19.0, rentalYield: 2.6 },
      { id: 'yamuna-sector-20', name: 'YEIDA Sector 20', baseRate: 6600, growth: 18.4, rentalYield: 2.6 },
      { id: 'yamuna-sector-22d', name: 'YEIDA Sector 22D', baseRate: 6200, growth: 20.5, rentalYield: 2.5 },
      { id: 'jewar', name: 'Jewar', baseRate: 5600, growth: 22.0, rentalYield: 2.4 },
      { id: 'jewar-airport', name: 'Jewar Airport Corridor', baseRate: 6400, growth: 21.0, rentalYield: 2.5 },
    ],
  },
  {
    id: 'ghaziabad',
    name: 'Ghaziabad',
    localities: [
      { id: 'indirapuram', name: 'Indirapuram', baseRate: 8700, growth: 8.8, rentalYield: 3.9 },
      { id: 'rajnagar-extension', name: 'Raj Nagar Extension', baseRate: 5900, growth: 12.0, rentalYield: 4.0 },
      { id: 'vaishali', name: 'Vaishali / Vasundhara', baseRate: 8200, growth: 8.0, rentalYield: 3.8 },
      { id: 'crossings-republik', name: 'Crossings Republik', baseRate: 5400, growth: 9.5, rentalYield: 4.1 },
      { id: 'ghaziabad-central', name: 'Ghaziabad Central', baseRate: 6800, growth: 8.4, rentalYield: 3.7 },
    ],
  },
  {
    id: 'gurugram',
    name: 'Gurugram',
    localities: [
      { id: 'golf-course-road', name: 'Golf Course Road', baseRate: 25500, growth: 9.0, rentalYield: 2.7 },
      { id: 'golf-course-ext', name: 'Golf Course Extension Road', baseRate: 16800, growth: 12.5, rentalYield: 2.9 },
      { id: 'sohna-road', name: 'Sohna Road', baseRate: 11500, growth: 10.0, rentalYield: 3.2 },
      { id: 'new-gurgaon', name: 'New Gurugram (Sector 79–95)', baseRate: 10200, growth: 13.5, rentalYield: 3.1 },
      { id: 'mg-road', name: 'MG Road / DLF Phases', baseRate: 19500, growth: 7.5, rentalYield: 2.8 },
    ],
  },
];

export interface ValuationOption {
  id: string;
  label: string;
  factor: number;
  note?: string;
}

export const propertyTypeOptions: ValuationOption[] = [
  { id: 'apartment', label: 'Apartment / Flat', factor: 1.0 },
  { id: 'builder-floor', label: 'Independent Builder Floor', factor: 0.96 },
  { id: 'villa', label: 'Villa / Independent House', factor: 1.24 },
  { id: 'plot', label: 'Residential Plot', factor: 0.88, note: 'Valued on plot area' },
  { id: 'office', label: 'Commercial Office', factor: 1.45 },
  { id: 'retail', label: 'Retail Shop / Showroom', factor: 1.85 },
];

export const ageOptions: ValuationOption[] = [
  { id: 'under-construction', label: 'Under Construction', factor: 0.92 },
  { id: 'new', label: 'Newly Built (0–1 yr)', factor: 1.0 },
  { id: '1-5', label: '1–5 years', factor: 0.96 },
  { id: '5-10', label: '5–10 years', factor: 0.89 },
  { id: '10-20', label: '10–20 years', factor: 0.79 },
  { id: '20-plus', label: 'Over 20 years', factor: 0.68 },
];

export const floorOptions: ValuationOption[] = [
  { id: 'ground', label: 'Ground Floor', factor: 0.97 },
  { id: '1-3', label: '1st – 3rd Floor', factor: 1.0 },
  { id: '4-8', label: '4th – 8th Floor', factor: 1.03 },
  { id: '9-15', label: '9th – 15th Floor', factor: 1.05 },
  { id: '15-plus', label: 'Above 15th Floor', factor: 1.07 },
  { id: 'top', label: 'Top Floor', factor: 0.98 },
];

export const furnishingOptions: ValuationOption[] = [
  { id: 'unfurnished', label: 'Unfurnished', factor: 1.0 },
  { id: 'semi', label: 'Semi-Furnished', factor: 1.045 },
  { id: 'full', label: 'Fully Furnished', factor: 1.09 },
];

export const facingOptions: ValuationOption[] = [
  { id: 'north', label: 'North', factor: 1.03 },
  { id: 'east', label: 'East', factor: 1.04 },
  { id: 'north-east', label: 'North-East', factor: 1.06 },
  { id: 'west', label: 'West', factor: 1.0 },
  { id: 'south', label: 'South', factor: 0.98 },
  { id: 'other', label: 'Other / Not Sure', factor: 1.0 },
];

export const premiumFeatures: ValuationOption[] = [
  { id: 'park-facing', label: 'Park Facing', factor: 0.04 },
  { id: 'corner', label: 'Corner Unit', factor: 0.025 },
  { id: 'club', label: 'Club House & Pool', factor: 0.03 },
  { id: 'gated', label: 'Gated Township', factor: 0.025 },
  { id: 'metro', label: 'Within 1 km of Metro', factor: 0.045 },
  { id: 'covered-parking', label: 'Covered Parking', factor: 0.02 },
];

export const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK', 'Not Applicable'];

export const findLocality = (localityId: string): ValuationLocality | undefined => {
  for (const region of valuationRegions) {
    const match = region.localities.find((l) => l.id === localityId);
    if (match) return match;
  }
  return undefined;
};
