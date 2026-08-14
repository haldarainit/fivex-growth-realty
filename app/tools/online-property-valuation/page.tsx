import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import PropertyValuation from '@/components/tools/PropertyValuation';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('online-property-valuation')!;

export const metadata: Metadata = {
  title: 'Online Property Valuation | FiveX Growth Realty',
  description:
    'Find out what your property is worth today. Instant indicative valuation across Delhi NCR, Noida, Greater Noida, Yamuna Expressway and Gurugram, based on locality rates, age, floor and facing.',
};

export default function PropertyValuationPage() {
  return (
    <ToolPageShell tool={tool}>
      <PropertyValuation />
    </ToolPageShell>
  );
}
