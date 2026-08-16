import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import StampDutyCalculator from '@/components/tools/StampDutyCalculator';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('stamp-duty-calculator')!;

export const metadata: Metadata = {
  title: 'Stamp Duty Calculator 2025 | State-Wise Registration Fee | FiveX Growth Realty',
  description:
    'Calculate state-wise stamp duty and property registration charges in Uttar Pradesh, Haryana, Delhi, Maharashtra, Karnataka. Check female buyer rebate & circle rates.',
};

export default function StampDutyPage() {
  return (
    <ToolPageShell tool={tool}>
      <StampDutyCalculator />
    </ToolPageShell>
  );
}
