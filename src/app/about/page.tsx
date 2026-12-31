import { getAboutContent, getAllProjects, getSiteSettings } from '@/lib/keystatic';
import { AboutView } from '@/components/sections/AboutView';

export default async function AboutPage() {
  const [settings, about, projects] = await Promise.all([
    getSiteSettings(),
    getAboutContent(),
    getAllProjects(),
  ]);

  return <AboutView settings={settings} about={about} projects={projects} />;
}
