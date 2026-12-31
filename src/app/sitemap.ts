import type { MetadataRoute } from 'next';
import { getAllPosts, getAllProjects, getSiteSettings } from '@/lib/keystatic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, projects, posts] = await Promise.all([
    getSiteSettings(),
    getAllProjects(),
    getAllPosts(),
  ]);

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/work`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
  ];

  const workRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes: MetadataRoute.Sitemap = settings.blogEnabled
    ? [
        { url: `${base}/blog`, lastModified: new Date() },
        ...posts.map((post) => ({
          url: `${base}/blog/${post.slug}`,
          lastModified: new Date(),
        })),
      ]
    : [];

  return [...staticRoutes, ...workRoutes, ...blogRoutes];
}
