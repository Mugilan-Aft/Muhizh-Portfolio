import { getAllProjects, getSiteSettings } from '@/lib/keystatic';
import { HomeHero } from '@/components/sections/HomeHero';
import { ScrapbookSection } from '@/components/sections/ScrapbookSection';
import { WavyMarquee } from '@/components/sections/WavyMarquee';
import { ProjectSlider } from '@/components/sections/ProjectSlider';
import { GiantPinnedScroll } from '@/components/sections/GiantPinnedScroll';
import { ClosingPair } from '@/components/sections/ClosingPair';

export default async function HomePage() {
  const [settings, projects] = await Promise.all([getSiteSettings(), getAllProjects()]);

  return (
    <>
      <HomeHero settings={settings} />
      <ScrapbookSection statement={settings.scrapbookStatement} projects={projects} />
      <WavyMarquee text={settings.marqueeText} />
      <ProjectSlider projects={projects} />
      <GiantPinnedScroll settings={settings} />
      <ClosingPair headline={settings.closingHeadline} subline={settings.closingSubline} />
    </>
  );
}
