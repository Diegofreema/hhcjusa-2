import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Handmaids of the Holy Child Jesus USA Province',
    short_name: 'HHCJ USA',
    description:
      'Catholic sisters serving through prayer, apostolates, vocations, and missionary outreach.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f9ff',
    theme_color: '#0a2255',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  };
}
