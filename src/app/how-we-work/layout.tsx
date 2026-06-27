import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Archived Foundation Page',
  description:
    'This archived page is not part of the primary HHCJ USA Province search experience.',
  path: '/how-we-work',
  noIndex: true,
});

export default function HowWeWorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
