import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import VastuCalculator from '@/components/tools/VastuCalculator';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('vastu-calculator')!;

export const metadata: Metadata = {
  title: 'Vastu Calculator | FiveX Growth Realty',
  description:
    'Check how Vastu-compliant your home is. Select the direction of your entrance, kitchen, bedroom and pooja room to get a Vastu score out of 100 with practical remedies for every flaw.',
};

export default function VastuCalculatorPage() {
  return (
    <ToolPageShell tool={tool}>
      <VastuCalculator />
    </ToolPageShell>
  );
}
