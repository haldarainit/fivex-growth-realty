export interface StateStampDutyConfig {
  id: string;
  name: string;
  shortName: string;
  maleRate: number; // percentage
  femaleRate: number; // percentage
  jointRate: number; // percentage
  regFeeType: 'percent' | 'fixed';
  regFeeRate: number; // percent or fixed amount in INR
  regFeeCap?: number; // max cap if applicable
  cessOrSurchargePercent?: number;
  notes: string;
  metroCess?: number;
}

export const STATE_STAMP_DUTY_CONFIGS: Record<string, StateStampDutyConfig> = {
  up: {
    id: 'up',
    name: 'Uttar Pradesh (Noida, Greater Noida, Ghaziabad, Lucknow)',
    shortName: 'Uttar Pradesh',
    maleRate: 7.0,
    femaleRate: 6.0, // 1% rebate for women (up to 10L discount cap in circle rate calculation)
    jointRate: 6.5,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    notes: 'In UP, 7% stamp duty applies for males and 6% for female buyers (1% concession). Registration fee is 1% of property value.',
  },
  haryana: {
    id: 'haryana',
    name: 'Haryana (Gurugram, Faridabad, Sonipat, Panchkula)',
    shortName: 'Haryana',
    maleRate: 7.0, // Urban areas
    femaleRate: 5.0, // 2% concession for female buyers in urban areas
    jointRate: 6.0,
    regFeeType: 'fixed',
    regFeeRate: 50000, // Tiered fixed fee up to ₹50,000 for > ₹25 lakh property
    notes: 'In Haryana urban areas (Gurugram/Faridabad), stamp duty is 7% for men and 5% for women. Registration fee is tiered with a max cap of ₹50,000.',
  },
  delhi: {
    id: 'delhi',
    name: 'Delhi (NCT of Delhi)',
    shortName: 'Delhi',
    maleRate: 6.0,
    femaleRate: 4.0, // 2% concession
    jointRate: 5.0,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    notes: 'In Delhi, stamp duty is 6% for male buyers and 4% for female buyers (plus 1% registration fee).',
  },
  maharashtra: {
    id: 'maharashtra',
    name: 'Maharashtra (Mumbai, Pune, Thane, Navi Mumbai)',
    shortName: 'Maharashtra',
    maleRate: 6.0, // 5% + 1% metro cess
    femaleRate: 5.0, // 1% concession for female buyers
    jointRate: 5.5,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    regFeeCap: 30000, // Capped at ₹30,000 for properties above ₹30L
    metroCess: 1.0,
    notes: 'In Mumbai/Pune, standard stamp duty is 6% (inclusive of 1% Metro Cess/Local Body Tax) for men and 5% for women. Registration is 1% capped at ₹30,000.',
  },
  karnataka: {
    id: 'karnataka',
    name: 'Karnataka (Bengaluru, Mysuru, Mangaluru)',
    shortName: 'Karnataka',
    maleRate: 5.0, // 5% + 10% cess on duty + 2% surcharge (effective ~5.6%)
    femaleRate: 5.0,
    jointRate: 5.0,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    cessOrSurchargePercent: 12.0, // 10% cess + 2% surcharge on stamp duty
    notes: 'In Bengaluru/Karnataka, stamp duty is 5% plus a 10% cess and 2% surcharge on the duty amount, plus 1% registration fee.',
  },
  telangana: {
    id: 'telangana',
    name: 'Telangana (Hyderabad, Cyberabad, Warangal)',
    shortName: 'Telangana',
    maleRate: 6.0, // 4% stamp duty + 1.5% transfer duty + 0.5%
    femaleRate: 6.0,
    jointRate: 6.0,
    regFeeType: 'percent',
    regFeeRate: 0.5,
    notes: 'In Telangana, total stamp and transfer duty is 6% plus 0.5% registration fee, bringing total government charges to 6.5% of market value.',
  },
  tamilnadu: {
    id: 'tamilnadu',
    name: 'Tamil Nadu (Chennai, Coimbatore, Madurai)',
    shortName: 'Tamil Nadu',
    maleRate: 7.0,
    femaleRate: 7.0,
    jointRate: 7.0,
    regFeeType: 'percent',
    regFeeRate: 2.0, // Reduced from 4% recently
    notes: 'In Tamil Nadu, stamp duty is 7% and registration fee is 2%, totaling 9% across all transactions.',
  },
  rajasthan: {
    id: 'rajasthan',
    name: 'Rajasthan (Jaipur, Jodhpur, Udaipur, Bhiwadi)',
    shortName: 'Rajasthan',
    maleRate: 6.0,
    femaleRate: 5.0, // 1% concession
    jointRate: 5.5,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    regFeeCap: 400000,
    cessOrSurchargePercent: 20.0, // Surcharge on stamp duty for gaushala/infrastructure
    notes: 'In Rajasthan, 6% duty for males and 5% for females, plus a 20% surcharge on stamp duty and 1% registration fee.',
  },
  westbengal: {
    id: 'westbengal',
    name: 'West Bengal (Kolkata, Howrah, Siliguri)',
    shortName: 'West Bengal',
    maleRate: 6.0, // 6% urban for > ₹1 crore, 5% for <= ₹1 crore
    femaleRate: 6.0,
    jointRate: 6.0,
    regFeeType: 'percent',
    regFeeRate: 1.0,
    notes: 'In Kolkata/West Bengal urban areas, stamp duty is 6% for properties over ₹1 crore (5% below ₹1 crore) plus 1% registration fee.',
  },
  gujarat: {
    id: 'gujarat',
    name: 'Gujarat (Ahmedabad, Surat, Vadodara, GIFT City)',
    shortName: 'Gujarat',
    maleRate: 4.9,
    femaleRate: 4.9, // 100% registration fee exemption for female buyers
    jointRate: 4.9,
    regFeeType: 'percent',
    regFeeRate: 1.0, // 0% for women
    notes: 'In Gujarat, basic stamp duty is 4.9%. Male buyers pay 1% registration fee, while female buyers are 100% exempt from registration fees.',
  },
};
