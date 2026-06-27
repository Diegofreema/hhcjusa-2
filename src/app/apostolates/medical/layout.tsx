import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Medical Apostolate',
  description:
    'Learn about the HHCJ medical apostolate and the congregation’s healing ministry through healthcare service and compassion.',
  path: '/apostolates/medical',
  keywords: ['medical apostolate', 'Catholic healthcare ministry', 'HHCJ medical service'],
});

export default function ApostolateMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
