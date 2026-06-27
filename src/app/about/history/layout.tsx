import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'History of the Congregation',
  description:
    'Learn the history of the Handmaids of the Holy Child Jesus, founded by Mother Mary Charles Magdalen Walker in 1931.',
  path: '/about/history',
  keywords: ['HHCJ history', 'Mother Mary Charles Magdalen Walker', 'Catholic congregation history'],
});

export default function AboutHistoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
