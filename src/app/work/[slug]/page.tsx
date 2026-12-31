import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug, getSiteSettings } from '@/lib/keystatic';
import { WorkDetailView } from '@/components/sections/WorkDetailView';

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, project, allProjects] = await Promise.all([
    getSiteSettings(),
    getProjectBySlug(slug),
    getAllProjects(),
  ]);

  if (!project) notFound();

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length] ?? project;

  return <WorkDetailView settings={settings} project={project} nextProject={nextProject} />;
}
