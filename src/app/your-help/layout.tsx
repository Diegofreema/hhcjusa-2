import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Support and Contact Information',
  description:
    'Find key HHCJ USA Province contact details for mission support, vocation enquiries, and community assistance.',
  path: '/your-help',
  keywords: ['support HHCJ', 'vocation contact', 'mission office contact'],
});

export default function YourHelpLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
