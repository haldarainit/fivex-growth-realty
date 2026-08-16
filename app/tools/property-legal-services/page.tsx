import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';
import PropertyLegalServicesTool from '@/components/tools/PropertyLegalServicesTool';
import { getToolBySlug } from '@/data/toolsData';

const tool = getToolBySlug('property-legal-services')!;

export const metadata: Metadata = {
  title: 'Property Legal Services & Agreement Drafting | FiveX Growth Realty',
  description:
    'Expert real estate legal services: Builder-Buyer Agreement (ATS) vetting, Sale Deed drafting, Sub-Registrar registration, mutation, and RERA complaint filing.',
};

export default function PropertyLegalServicesPage() {
  return (
    <ToolPageShell tool={tool}>
      <PropertyLegalServicesTool />
    </ToolPageShell>
  );
}
