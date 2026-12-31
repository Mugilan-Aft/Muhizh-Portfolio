'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { SiteSettings } from '@/lib/keystatic';
import { getProjectTheme } from '@/lib/themes';
import { PerforatedTag } from '@/components/primitives/PerforatedTag';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { HandwrittenNote } from '@/components/primitives/HandwrittenNote';
import { ProjectDisc3D } from '@/components/three/ProjectDisc3D';
import styles from './GiantPinnedScroll.module.css';

gsap.registerPlugin(ScrollTrigger);

export function GiantPinnedScroll({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const totalScrollX = Math.max(0, track.scrollWidth - window.innerWidth);
      if (totalScrollX <= 0) return;

      const isMobile = window.innerWidth <= 743;
      const dipY = isMobile ? '-18vw' : '-26vw';

      // Path per DESIGN.md §4.5: right -> diagonally down -> right -> diagonally up -> right
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalScrollX + window.innerHeight * 0.6}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: -totalScrollX * 0.24, y: 0, ease: 'none', duration: 0.24 })
        .to(track, { x: -totalScrollX * 0.48, y: dipY, ease: 'none', duration: 0.24 })
        .to(track, { x: -totalScrollX * 0.72, y: dipY, ease: 'none', duration: 0.24 })
        .to(track, { x: -totalScrollX * 0.9, y: 0, ease: 'none', duration: 0.18 })
        .to(track, { x: -totalScrollX, y: 0, ease: 'none', duration: 0.1 });
    },
    { scope: sectionRef }
  );

  const items = settings.giantWords.slice(0, 3);

  return (
    <section ref={sectionRef} className={`${styles.section} paper-texture`}>
      <div className={styles.intro}>
        <PerforatedTag text={settings.giantKicker} bg="var(--ink)" ink="var(--lime)" tiltDeg={0} />
        <h2 className={styles.headline}>{settings.giantHeadline}</h2>
      </div>

      <div ref={trackRef} className={styles.track}>
        {items.map((item, idx) => {
          const theme = getProjectTheme(idx);
          const isMiddle = idx === 1;
          return (
            <div
              key={idx}
              className={`${styles.wordCluster} ${isMiddle ? styles.clusterLower : ''}`}
            >
              <span className={styles.badgeNum}>{idx + 1}</span>

              <span className={styles.giantWord}>
                {item.prefix} {item.word}
              </span>

              <div className={styles.propPhoto}>
                <TapedPhoto
                  src={`/placeholders/project-${idx + 1}.svg`}
                  alt={item.word}
                  tiltDeg={idx % 2 === 0 ? -4 : 6}
                  tapeVariant={idx % 2 === 0 ? 1 : 4}
                  radiusClass="slider"
                />
              </div>

              <div className={styles.propDisc}>
                <ProjectDisc3D
                  faceColor={theme.tagBg}
                  ringColor={theme.ring}
                  edgeColor={theme.bg}
                />
              </div>

              <HandwrittenNote lines={[item.note]} className={styles.propNote} />

              {idx < items.length - 1 && (
                <svg className={styles.arrowSvg} viewBox="0 0 260 120" fill="none" aria-hidden="true">
                  <path
                    d={isMiddle ? 'M12 100 Q130 20 245 36' : 'M12 20 Q140 50 245 104'}
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={isMiddle ? 'M228 24 L247 36 L232 52' : 'M226 102 L247 105 L238 86'}
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
