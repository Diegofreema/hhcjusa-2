import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Mission',
  description:
    'Read the mission of HHCJ USA Province and how the congregation serves through Gospel witness, community life, and apostolic ministry.',
  path: '/about/mission',
  keywords: ['HHCJ mission', 'Catholic mission', 'apostolic ministry'],
});

export default function AboutMissionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
