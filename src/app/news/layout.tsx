import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Archived News Page',
  description:
    'This page is excluded from indexing while HHCJ news content is being refreshed.',
  path: '/news',
  noIndex: true,
});

export default function NewsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
