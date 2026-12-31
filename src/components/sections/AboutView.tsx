'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { AboutPageContent, ProjectItem, SiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { ExploreBadge } from '@/components/primitives/ExploreBadge';
import { ProjectDisc3D } from '@/components/three/ProjectDisc3D';
import styles from './AboutView.module.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutView({
  settings,
  about,
  projects,
}: {
  settings: SiteSettings;
  about: AboutPageContent;
  projects: ProjectItem[];
}) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const waveTextRef = useRef<SVGTextPathElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      if (handRef.current) {
        gsap.fromTo(
          handRef.current,
          { yPercent: 45 },
          {
            yPercent: -15,
            ease: 'none',
            scrollTrigger: {
              trigger: handRef.current,
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: true,
            },
          }
        );
      }

      if (waveTextRef.current) {
        gsap.fromTo(
          waveTextRef.current,
          { attr: { startOffset: '15%' } },
          {
            attr: { startOffset: '-25%' },
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-wave-section]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: scopeRef }
  );

  const featured = projects[0];

  return (
    <div ref={scopeRef}>
      {/* 1. Hero with arched title + taped box & rising hand */}
      <section className={`${styles.hero} paper-texture paper-curve-bottom`}>
        <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />
        <h1 className={styles.heroTitle}>
          <ArcHeading text={about.heroLine1} preset="aboutLine1" as="span" revealMode="hero" className={styles.heroLine} />
          <ArcHeading text={about.heroLine2} preset="aboutLine2" as="span" revealMode="hero" className={styles.heroLine} />
        </h1>
        <div className={styles.boxStage}>
          <div ref={handRef} className={styles.risingBadge}>
            <span>{settings.role}</span>
          </div>
          <Image src="/placeholders/about-box.svg" alt="Studio craft box" width={900} height={720} className={styles.boxImg} priority />
        </div>
      </section>

      {/* 2. Three conveyor rows */}
      <section className={`${styles.conveyorSection} paper-texture`}>
        <div className={styles.conveyorTrack}>
          {projects.map((p, i) => (
            <div key={p.slug} className={styles.pill} style={{ backgroundColor: i % 2 === 0 ? 'var(--lime)' : 'var(--cream)' }}>
              <span>{p.describingWord}</span>
            </div>
          ))}
        </div>
        <div className={`${styles.conveyorTrack} ${styles.conveyorReverse}`}>
          {projects.map((p) => (
            <div key={p.slug} className={styles.pillPhoto}>
              <Image src={p.coverImage} alt={p.name} width={320} height={240} className={styles.pillImg} />
            </div>
          ))}
        </div>
        <div className={styles.conveyorTrack}>
          {['01 SKETCH', '02 PROTOTYPE', '03 MOTION', '04 BUILD', '05 SHIP'].map((step) => (
            <div key={step} className={styles.pillDark}>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Reason sheet */}
      <section className={`${styles.reasonSection} paper-texture paper-curve-bottom`}>
        <ArcHeading text={about.reasonTitle} preset="none" as="h2" className={styles.reasonTitle} />
      </section>

      {/* 4. Torn graph paper */}
      <section className={`${styles.graphSection} paper-texture`}>
        <div className={styles.graphSheet}>
          <p className={styles.graphStatement}>{about.graphStatement}</p>
        </div>
        <div className={styles.graphPhotos}>
          <TapedPhoto src="/placeholders/project-1.svg" alt="Process sketch 1" tiltDeg={-5} tapeVariant={1} className={styles.graphPhoto} />
          <TapedPhoto src="/placeholders/project-2.svg" alt="Process sketch 2" tiltDeg={6} tapeVariant={2} className={styles.graphPhoto} />
        </div>
      </section>

      {/* 5. Wave text + 4 labels */}
      <section data-wave-section className={`${styles.waveSection} paper-texture`}>
        <svg className={styles.waveSvg} viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
          <path id="aboutWave" d="M-100 130 Q360 30 720 130 T1540 130" fill="none" />
          <text className={styles.waveText}>
            <textPath ref={waveTextRef} href="#aboutWave">
              {about.waveText} • {about.waveText}
            </textPath>
          </text>
        </svg>
        <h2 className={styles.waveMobileHeading}>{about.waveText}</h2>
        <div className={styles.waveLabels}>
          {about.waveLabels.slice(0, 4).map((lbl, i) => (
            <span
              key={lbl}
              className={styles.waveLabel}
              style={{ transform: `rotate(${i % 2 === 0 ? -4 : 4}deg) translateY(${(i % 2) * 2}vw)` }}
            >
              {lbl}
            </span>
          ))}
        </div>
      </section>

      {/* 6. Curtain CTA */}
      <section className={`${styles.ctaSection} paper-texture`}>
        <h2 className={styles.ctaTitle}>{about.ctaTitle}</h2>
        <div className={styles.ctaStage}>
          <ExploreBadge href="/work" />
          {featured && (
            <div className={styles.ctaDisc}>
              <ProjectDisc3D />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
