'use client';

import { useEffect, useRef } from 'react';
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
  const clusterRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const clusters = clusterRefs.current.filter(Boolean) as HTMLDivElement[];
      if (clusters.length < 2) return;

      // Compute waypoints from real element positions and rebuild on invalidate/resize
      const getWaypoints = () => {
        const vw = window.innerWidth;
        const baseTop = clusters[0]?.offsetTop ?? 0;
        const c1 = clusters[0]!;
        const c2 = clusters[1]!;
        const c3 = clusters[2] ?? clusters[1]!;

        const x1End = -(c1.offsetLeft + c1.offsetWidth * 0.55 - vw * 0.5);
        const x2Center = -(c2.offsetLeft + c2.offsetWidth * 0.45 - vw * 0.5);
        const y2Offset = -(c2.offsetTop - baseTop);
        const x3End = -(track.scrollWidth - vw + vw * 0.08);
        const y3Offset = -(c3.offsetTop - baseTop);

        return { x1End, x2Center, y2Offset, x3End, y3Offset };
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(1200, track.scrollWidth - window.innerWidth + window.innerHeight * 0.5)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, {
        x: () => getWaypoints().x1End,
        y: 0,
        ease: 'none',
        duration: 0.25,
      })
        .to(track, {
          x: () => getWaypoints().x2Center,
          y: () => getWaypoints().y2Offset,
          ease: 'none',
          duration: 0.25,
        })
        .to(track, {
          x: () => getWaypoints().x2Center - window.innerWidth * 0.35,
          y: () => getWaypoints().y2Offset,
          ease: 'none',
          duration: 0.2,
        })
        .to(track, {
          x: () => getWaypoints().x3End,
          y: () => getWaypoints().y3Offset,
          ease: 'none',
          duration: 0.3,
        });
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
              ref={(el) => {
                clusterRefs.current[idx] = el;
              }}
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
