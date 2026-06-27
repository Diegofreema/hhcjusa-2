import type { Metadata } from 'next';
import { DonatePageContent } from '@/features/donate/components/donate-page-content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Donate',
  description:
    'Support the mission of HHCJ USA Province through secure giving that helps fund education, outreach, healthcare, and pastoral care.',
  path: '/donate',
});

export default function DonatePage() {
  return <DonatePageContent />;
}
