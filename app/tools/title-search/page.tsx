import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import TitleSearchTool from '@/components/tools/TitleSearchTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('title-search')!;

export const metadata: Metadata = {
  title: 'Property Title Search & 30-Year Encumbrance Audit | FiveX Growth Realty',
  description:
    'Verify 30-year property title chain, Mother Deed authenticity, Encumbrance Certificate (EC), and bank mortgages with senior real estate advocates.',
};

export default function TitleSearchPage() {
  return (
    <ToolPageShell tool={tool}>
      <TitleSearchTool />
    </ToolPageShell>
  );
}
