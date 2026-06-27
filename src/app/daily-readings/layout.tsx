import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Daily Readings and Catholic Resources',
  description:
    'Access daily Mass readings, Catholic resources, Scripture, liturgy links, and spiritual reading support recommended by HHCJ USA Province.',
  path: '/daily-readings',
  keywords: ['daily readings', 'Catholic resources', 'Mass readings'],
});

export default function DailyReadingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
