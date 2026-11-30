import type { MetadataRoute } from 'next';
import { publicRoutes, siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  return publicRoutes.map(route => ({ url: `${origin}${route}`, changeFrequency: 'monthly', priority: route === '/' ? 1 : 0.6 }));
}
