import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Photo Gallery',
  description:
    'View the HHCJ USA Province photo gallery featuring community life, prayer, apostolates, events, and missionary service.',
  path: '/photo-gallery',
  keywords: ['HHCJ gallery', 'Catholic sisters photos', 'mission gallery'],
});

export default function PhotoGalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
