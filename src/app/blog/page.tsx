import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getAllPosts, getSiteSettings } from '@/lib/keystatic';
import { BlogIndexView } from '@/components/sections/BlogIndexView';

export default async function BlogPage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getAllPosts()]);
  if (!settings.blogEnabled) notFound();
  return (
    <Suspense fallback={null}>
      <BlogIndexView settings={settings} posts={posts} />
    </Suspense>
  );
}
