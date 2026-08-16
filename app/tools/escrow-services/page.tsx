import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import EscrowServicesTool from '@/components/tools/EscrowServicesTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('escrow-services')!;

export const metadata: Metadata = {
  title: 'Real Estate Digital Escrow Services | Safe Property Payments | FiveX Growth Realty',
  description:
    'Protect token advances and milestone property payments with RBI-regulated tripartite bank escrow accounts. Zero token forfeit risk for buyers and sellers.',
};

export default function EscrowServicesPage() {
  return (
    <ToolPageShell tool={tool}>
      <EscrowServicesTool />
    </ToolPageShell>
  );
}
