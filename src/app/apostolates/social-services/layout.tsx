import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Social Services Apostolate',
  description:
    'Explore the HHCJ social services apostolate and how the sisters support communities through outreach, compassion, and advocacy.',
  path: '/apostolates/social-services',
  keywords: ['social services apostolate', 'Catholic outreach', 'HHCJ social ministry'],
});

export default function ApostolateSocialServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
