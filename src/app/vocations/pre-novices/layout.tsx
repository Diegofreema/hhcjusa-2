import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Pre-Novices',
  description:
    'Learn about pre-novitiate formation with the Handmaids of the Holy Child Jesus and discern a Catholic vocation in community.',
  path: '/vocations/pre-novices',
  keywords: ['pre-novitiate', 'Catholic vocation', 'religious formation'],
});

export default function PreNovicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
