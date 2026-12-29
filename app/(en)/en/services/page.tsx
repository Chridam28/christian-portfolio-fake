import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { alternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Services and pricing',
  description: 'Three website packages: €400, €700 and €900. Annual care plan at €350 with every content edit included. First demo within 48 hours.',
  alternates: alternates('/servizi/', '/en/services/', 'en'),
};

export default function Page() {
  return <ServicesPage lang="en" />;
}
