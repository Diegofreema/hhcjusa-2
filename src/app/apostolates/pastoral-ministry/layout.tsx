import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Pastoral Ministry Apostolate',
  description:
    'Discover how HHCJ serves through pastoral ministry, sacramental life, accompaniment, and parish outreach.',
  path: '/apostolates/pastoral-ministry',
  keywords: ['pastoral ministry', 'Catholic sisters parish ministry', 'HHCJ pastoral care'],
});

export default function ApostolatePastoralLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
