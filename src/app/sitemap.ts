import type { MetadataRoute } from 'next';
import { eventsData } from '@/features/events/data/events-data';
import { absoluteUrl } from '@/lib/seo';

const staticRoutes = [
  '/',
  '/contact',
  '/where-we-serve',
  '/request-prayer',
  '/daily-readings',
  '/your-help',
  '/events',
  '/photo-gallery',
  '/about/history',
  '/about/mission',
  '/about/heritage',
  '/about/leadership',
  '/about/spirit',
  '/vocations/pre-novices',
  '/vocations/novices',
  '/apostolates/education',
  '/apostolates/medical',
  '/apostolates/social-services',
  '/apostolates/missionary-apostolate',
  '/apostolates/pastoral-ministry',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  })) satisfies MetadataRoute.Sitemap;

  const eventEntries = eventsData.map((event) => ({
    url: absoluteUrl(`/events/${event.slug}`),
    lastModified: new Date(event.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  })) satisfies MetadataRoute.Sitemap[number][];

  return [...staticEntries, ...eventEntries];
}
