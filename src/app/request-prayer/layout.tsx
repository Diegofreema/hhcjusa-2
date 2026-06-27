import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Prayer Requests',
  description:
    'Submit a prayer request to the Handmaids of the Holy Child Jesus USA Province and let our sisters pray with you and for you.',
  path: '/request-prayer',
  keywords: ['prayer request', 'Catholic prayer support', 'HHCJ prayer intentions'],
});

export default function RequestPrayerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
