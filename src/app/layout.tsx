import type { Metadata } from 'next';
import '@fontsource-variable/inter-tight';
import { Barlow_Condensed, Nothing_You_Could_Do } from 'next/font/google';
import { getAllProjects, getSiteSettings } from '@/lib/keystatic';
import { LenisProvider } from '@/components/chrome/LenisProvider';
import { Preloader } from '@/components/chrome/Preloader';
import { PageTransition } from '@/components/chrome/PageTransition';
import { PullTabMenu } from '@/components/chrome/PullTabMenu';
import { CustomCursor } from '@/components/chrome/CustomCursor';
import { SoundToggle } from '@/components/chrome/SoundToggle';
import { FooterPhysics } from '@/components/chrome/FooterPhysics';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  weight: ['700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const nothingYouCouldDo = Nothing_You_Could_Do({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-nothing-you-could-do',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings.seoTitle,
    description: settings.seoDescription,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, projects] = await Promise.all([getSiteSettings(), getAllProjects()]);
  const adobeKitId = process.env.NEXT_PUBLIC_ADOBE_KIT_ID;
  const projectThemeMap = Object.fromEntries(projects.map((p) => [p.slug, p.themeSlot]));

  return (
    <html lang="en" className={`${barlowCondensed.variable} ${nothingYouCouldDo.variable}`}>
      <head>
        {adobeKitId ? (
          <link rel="stylesheet" href={`https://use.typekit.net/${adobeKitId}.css`} />
        ) : null}
      </head>
      <body>
        <LenisProvider>
          <Preloader brandName={settings.name} />
          <PageTransition projectThemes={projectThemeMap} />
          <PullTabMenu blogEnabled={settings.blogEnabled} />
          <CustomCursor />
          <SoundToggle />
          <main id="main-content">{children}</main>
          <FooterPhysics settings={settings} projects={projects} />
        </LenisProvider>
      </body>
    </html>
  );
}
