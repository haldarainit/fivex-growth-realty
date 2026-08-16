import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import PropertyRatesTool from '@/components/tools/PropertyRatesTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('property-rates')!;

export const metadata: Metadata = {
  title: 'Property Rates & Price Trends in Noida, Gurugram, Delhi NCR | FiveX Growth Realty',
  description:
    'Explore live per sq.ft real estate prices, 1Y, 3Y, 5Y CAGR price trends, rental yields and top project rates across Noida, Greater Noida, Yamuna Expressway & Gurugram.',
};

export default function PropertyRatesPage() {
  return (
    <ToolPageShell tool={tool}>
      <PropertyRatesTool />
    </ToolPageShell>
  );
}
