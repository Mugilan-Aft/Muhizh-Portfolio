import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getSiteSettings } from '@/lib/keystatic';
import { BlogArticleView } from '@/components/sections/BlogArticleView';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, post, allPosts] = await Promise.all([
    getSiteSettings(),
    getPostBySlug(slug),
    getAllPosts(),
  ]);

  if (!settings.blogEnabled || !post) notFound();

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return <BlogArticleView settings={settings} post={post} related={related} />;
}
