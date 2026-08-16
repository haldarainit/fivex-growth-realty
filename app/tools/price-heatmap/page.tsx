import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import PriceHeatmapTool from '@/components/tools/PriceHeatmapTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('price-heatmap')!;

export const metadata: Metadata = {
  title: 'Real Estate Price & Rental Yield Heatmap | Delhi NCR | FiveX Growth Realty',
  description:
    'Visual heatmap comparing property rates, rental yield percentages, and capital growth corridors across Noida, Greater Noida, Yamuna Expressway & Gurugram.',
};

export default function PriceHeatmapPage() {
  return (
    <ToolPageShell tool={tool}>
      <PriceHeatmapTool />
    </ToolPageShell>
  );
}
