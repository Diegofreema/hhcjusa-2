import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Archived Foundation Page',
  description:
    'This archived page is not part of the primary HHCJ USA Province search experience.',
  path: '/what-we-do',
  noIndex: true,
});

export default function WhatWeDoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
