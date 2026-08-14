import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import RentAgreementTool from '@/components/tools/RentAgreementTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('rent-agreement')!;

export const metadata: Metadata = {
  title: 'Rent Agreement Generator & Stamp Duty Calculator | FiveX Growth Realty',
  description:
    'Create a ready-to-print 11-month rent agreement in minutes with all standard clauses, and calculate the e-stamp duty and registration cost for your state.',
};

export default function RentAgreementPage() {
  return (
    <ToolPageShell tool={tool}>
      <RentAgreementTool />
    </ToolPageShell>
  );
}
