import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Missionary Apostolate',
  description:
    'Read about the HHCJ missionary apostolate and how the congregation brings the Gospel to communities in need.',
  path: '/apostolates/missionary-apostolate',
  keywords: ['missionary apostolate', 'Catholic missionary sisters', 'HHCJ missions'],
});

export default function ApostolateMissionaryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
