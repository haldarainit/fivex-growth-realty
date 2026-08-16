import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import BuyerGuideTool from '@/components/tools/BuyerGuideTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('buyer-guide')!;

export const metadata: Metadata = {
  title: 'Home Buyer Guide & Checklist 2025 | FiveX Growth Realty',
  description:
    'Comprehensive 8-stage interactive guide for Indian home buyers. Learn RERA due diligence, payment plans, document verification checklist, and possession snagging.',
};

export default function BuyerGuidePage() {
  return (
    <ToolPageShell tool={tool}>
      <BuyerGuideTool />
    </ToolPageShell>
  );
}
