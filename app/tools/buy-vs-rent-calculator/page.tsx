import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import BuyVsRentCalculator from '@/components/tools/BuyVsRentCalculator';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('buy-vs-rent-calculator')!;

export const metadata: Metadata = {
  title: 'Buy vs Rent Calculator | FiveX Growth Realty',
  description:
    'Should you buy a home or keep renting? Compare EMI, stamp duty, maintenance and appreciation against rent and invested savings. Find your break-even year instantly.',
};

export default function BuyVsRentPage() {
  return (
    <ToolPageShell tool={tool}>
      <BuyVsRentCalculator />
    </ToolPageShell>
  );
}
