import type { MetadataRoute } from 'next';
import { navItems } from '@/data/navigation';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mdrakibhossen.com';
  const lastUpdated = new Date('2026-12-19T00:00:00.000Z');

  const sectionRoutes: MetadataRoute.Sitemap = navItems.map((item) => ({
    url: item.href === '/' ? baseUrl : `${baseUrl}${item.href}`,
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: item.href === '/' ? 1.0 : 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: lastUpdated,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...sectionRoutes, ...projectRoutes];
}
