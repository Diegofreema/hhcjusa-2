import type { Metadata } from 'next';
import { ComingSoon } from '@/components/coming-soon';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Generalate HHCJ',
  description:
    'Generalate details are being prepared and are not yet ready for indexing.',
  path: '/generalate',
  noIndex: true,
});

export default function GeneralatePage() {
  return <ComingSoon title="Generalate HHCJ" subtitle="Our Mother House" />;
}
