import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Events',
  description:
    'See upcoming HHCJ USA Province events, gatherings, liturgies, prayer opportunities, and community celebrations.',
  path: '/events',
  keywords: ['HHCJ events', 'Catholic events', 'community gatherings'],
});

export default function EventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
