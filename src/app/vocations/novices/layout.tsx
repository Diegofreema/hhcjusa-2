import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Novices',
  description:
    'Discover novitiate formation with the Handmaids of the Holy Child Jesus and learn about the path toward religious profession.',
  path: '/vocations/novices',
  keywords: ['novitiate', 'Catholic novices', 'religious life formation'],
});

export default function NovicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
