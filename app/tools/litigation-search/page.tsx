import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import LitigationSearchTool from '@/components/tools/LitigationSearchTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('litigation-search')!;

export const metadata: Metadata = {
  title: 'Real Estate Litigation Search | RERA, NCLT & Court Cases | FiveX Growth Realty',
  description:
    'Screen builder disputes, stay orders, NCLT insolvency proceedings, and RERA recovery certificates before buying property.',
};

export default function LitigationSearchPage() {
  return (
    <ToolPageShell tool={tool}>
      <LitigationSearchTool />
    </ToolPageShell>
  );
}
