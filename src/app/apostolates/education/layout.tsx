import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Education Apostolate',
  description:
    'See how HHCJ serves through education ministry, faith formation, and lifelong learning across schools and communities.',
  path: '/apostolates/education',
  keywords: ['education apostolate', 'Catholic education ministry', 'HHCJ schools'],
});

export default function ApostolateEducationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
