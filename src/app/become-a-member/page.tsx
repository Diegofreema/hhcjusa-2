import type { Metadata } from 'next';
import { ComingSoon } from '@/components/coming-soon';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Become a Member',
  description:
    'This vocation landing page is still being prepared and is excluded from indexing for now.',
  path: '/become-a-member',
  noIndex: true,
});

export default function BecomeMemberPage() {
  return <ComingSoon title="Become a Member" subtitle="Join Our Community" />;
}
