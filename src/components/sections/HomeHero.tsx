'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { SiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { TapeRoll3D } from '@/components/three/TapeRoll3D';
import { revealedBus } from '@/lib/revealed';
import styles from './HomeHero.module.css';

export function HomeHero({ settings }: { settings: SiteSettings }) {
  const scopeRef = useRef<HTMLElement>(null);
  const rollWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      return revealedBus.subscribe(() => {
        gsap.fromTo(
          rollWrapRef.current,
          { y: '13vw', scale: 0.82, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'back.out(1.5)' }
        );
      });
    },
    { scope: scopeRef }
  );

  return (
    <section ref={scopeRef} className={`${styles.hero} paper-texture paper-curve-bottom`}>
      <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />

      <div className={styles.kickerRow}>
        <span className={styles.kicker}>{settings.heroKickerLeft}</span>
        <span className={styles.kickerSpacer} aria-hidden="true" />
        <span className={styles.kicker}>{settings.heroKickerRight}</span>
      </div>

      <h1 className={styles.titleBlock}>
        <ArcHeading text={settings.heroLine1} preset="homeHero" as="span" revealMode="hero" className={styles.line} />
        <ArcHeading text={settings.heroLine2} preset="homeHero" as="span" revealMode="hero" className={styles.line} />
      </h1>

      <div ref={rollWrapRef} className={styles.rollSlot}>
        <TapeRoll3D className={styles.rollCanvas} />
      </div>
    </section>
  );
}
