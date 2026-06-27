import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { eventsData } from '@/features/events/data/events-data';
import { createMetadata } from '@/lib/seo';

type EventDetailLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
}>;

export async function generateMetadata({
  params,
}: Omit<EventDetailLayoutProps, 'children'>): Promise<Metadata> {
  const { slug } = await params;
  const event = eventsData.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return createMetadata({
    title: event.title,
    description: event.excerpt,
    path: `/events/${event.slug}`,
    type: 'article',
    keywords: ['HHCJ event', 'Catholic gathering', 'community event'],
  });
}

export default function EventDetailLayout({
  children,
}: EventDetailLayoutProps) {
  return children;
}
