import type { Metadata } from 'next';
import { ContactPageContent } from '@/features/contact/components/contact-page-content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Contact HHCJ USA Province',
  description:
    'Contact the Handmaids of the Holy Child Jesus USA Province for mission information, vocations, prayer support, and community inquiries.',
  path: '/contact',
  keywords: [
    'contact HHCJ',
    'Handmaids of the Holy Child Jesus contact',
    'Catholic sisters contact Texas',
  ],
});

export default function ContactPage() {
  return <ContactPageContent />;
}
