import type { MetadataRoute } from 'next';
import { PROJECTS, SITE_URL } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
    images: [`${SITE_URL}/projects/${project.slug}/opengraph-image`],
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${SITE_URL}/opengraph-image`,
        `${SITE_URL}/profile-imgs.png`,
      ],
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
