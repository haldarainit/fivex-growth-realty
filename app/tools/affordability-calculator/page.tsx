import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import AffordabilityCalculator from '@/components/tools/AffordabilityCalculator';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('affordability-calculator')!;

export const metadata: Metadata = {
  title: 'Home Affordability Calculator | FiveX Growth Realty',
  description:
    'How much home can you actually afford? Enter your income, existing EMIs and savings to see your realistic budget, eligible loan amount and monthly EMI using bank FOIR and RBI LTV norms.',
};

export default function AffordabilityPage() {
  return (
    <ToolPageShell tool={tool}>
      <AffordabilityCalculator />
    </ToolPageShell>
  );
}
