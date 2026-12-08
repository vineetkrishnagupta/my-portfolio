import type { MetadataRoute } from 'next';
import { PERSON } from '@/data/portfolio';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} | ${PERSON.jobTitle}`,
    short_name: PERSON.shortName,
    description: PERSON.summary,
    start_url: '/',
    display: 'standalone',
    background_color: '#030712',
    theme_color: '#4f46e5',
    icons: [
      {
        src: '/icon.png',
        sizes: '256x256',
        type: 'image/png',
      },
    ],
  };
}
