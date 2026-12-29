import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { alternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Servizi e prezzi',
  description: 'Tre pacchetti per il tuo sito web: 400, 700 e 900 €. Gestione annuale a 350 € con tutte le modifiche ai contenuti incluse. Prima demo in 48 ore.',
  alternates: alternates('/servizi/', '/en/services/', 'it'),
};

export default function Page() {
  return <ServicesPage lang="it" />;
}
