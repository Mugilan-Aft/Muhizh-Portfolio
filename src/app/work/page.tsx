import { getAllProjects, getSiteSettings } from '@/lib/keystatic';
import { WorkIndexView } from '@/components/sections/WorkIndexView';

export default async function WorkIndexPage() {
  const [settings, projects] = await Promise.all([getSiteSettings(), getAllProjects()]);
  return <WorkIndexView settings={settings} projects={projects} />;
}
