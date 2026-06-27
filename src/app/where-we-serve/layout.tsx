import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Where We Serve',
  description:
    'Explore HHCJ USA Province communities in Texas, Florida, Washington, DC, and Maryland, and learn how the sisters serve through evangelization, healthcare, and pastoral ministry.',
  path: '/where-we-serve',
  keywords: ['HHCJ communities', 'Catholic sisters in Texas', 'where HHCJ serves'],
});

export default function WhereWeServeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
