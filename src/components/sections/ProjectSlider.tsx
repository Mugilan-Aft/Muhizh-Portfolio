'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ProjectItem } from '@/lib/keystatic';
import { getProjectTheme } from '@/lib/themes';
import { soundController } from '@/lib/sound';
import { PerforatedTag } from '@/components/primitives/PerforatedTag';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { TapedPhoto } from '@/components/primitives/TapedPhoto';
import { ExploreBadge } from '@/components/primitives/ExploreBadge';
import { ProjectDisc3D } from '@/components/three/ProjectDisc3D';
import styles from './ProjectSlider.module.css';

export function ProjectSlider({ projects }: { projects: ProjectItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [wipeColor, setWipeColor] = useState<string | null>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  const active = projects[activeIdx] ?? projects[0]!;
  const theme = getProjectTheme(active.themeSlot || activeIdx);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (isAnimating.current || nextIdx === activeIdx || projects.length === 0) return;
      const wrapped = ((nextIdx % projects.length) + projects.length) % projects.length;
      const nextProject = projects[wrapped]!;
      const nextTheme = getProjectTheme(nextProject.themeSlot || wrapped);

      isAnimating.current = true;
      soundController.play('slideChange');
      setWipeColor(nextTheme.bg);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setActiveIdx(wrapped);
        setWipeColor(null);
        isAnimating.current = false;
        return;
      }

      // Drop new color from top with curved edge (.85s power2.out)
      if (wipeRef.current) {
        gsap.fromTo(
          wipeRef.current,
          { yPercent: -100 },
          {
            yPercent: 0,
            duration: 0.85,
            ease: 'power2.out',
            onComplete: () => {
              setActiveIdx(wrapped);
              setWipeColor(null);
              isAnimating.current = false;
            },
          }
        );
      } else {
        setActiveIdx(wrapped);
        setWipeColor(null);
        isAnimating.current = false;
      }
    },
    [activeIdx, projects]
  );

  // Left & right arrow keys
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(activeIdx + 1);
      if (e.key === 'ArrowLeft') goTo(activeIdx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, goTo]);

  return (
    <section
      className={`${styles.slider} paper-texture paper-curve-bottom`}
      style={{ backgroundColor: theme.bg, color: theme.ink }}
      aria-label="Featured Projects"
    >
      {wipeColor && (
        <div
          ref={wipeRef}
          className={`${styles.wipe} paper-texture paper-curve-bottom`}
          style={{ backgroundColor: wipeColor }}
          aria-hidden="true"
        />
      )}

      <div className={styles.inner}>
        <div className={styles.topTag}>
          <PerforatedTag text="SELECTED WORK" bg={theme.tagBg} ink={theme.tagInk} tiltDeg={0} />
        </div>

        {/* Left column: tags & summary */}
        <div className={styles.leftCol}>
          <div className={styles.tags}>
            <PerforatedTag text={active.role} bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2} />
            {active.tools.slice(0, 2).map((tool, i) => (
              <PerforatedTag
                key={tool}
                text={tool}
                bg={theme.tagBg}
                ink={theme.tagInk}
                tiltDeg={i % 2 === 0 ? 1.8 : -1.5}
                delay={0.08 * (i + 1)}
              />
            ))}
            <PerforatedTag text={active.year} bg={theme.tagBg} ink={theme.tagInk} tiltDeg={1.2} delay={0.24} />
          </div>

          <p className={styles.copy}>{active.summary}</p>
        </div>

        {/* Center stage: THE + arched word behind 3D disc + two taped photos + Explore */}
        <div className={styles.centerStage}>
          <div className={styles.wordStack} style={{ color: theme.word }}>
            <span className={styles.theWord}>THE</span>
            <ArcHeading
              text={active.describingWord}
              preset="sliderWord"
              as="h2"
              revealMode="none"
              className={styles.describingWord}
            />
          </div>

          <div className={styles.ringHalo} style={{ borderColor: theme.ring }} aria-hidden="true" />

          <div className={styles.photoLeft}>
            <TapedPhoto
              src={active.squareImages[0] ?? active.coverImage}
              alt={`${active.name} preview 1`}
              tiltDeg={-9}
              tapeVariant={1}
              radiusClass="slider"
            />
          </div>

          <div className={styles.discSlot}>
            <ProjectDisc3D
              className={styles.discCanvas}
              faceColor={theme.tagBg}
              ringColor={theme.ring}
              edgeColor={theme.bg}
              flipKey={active.slug}
            />
          </div>

          <div className={styles.photoRight}>
            <TapedPhoto
              src={active.squareImages[1] ?? active.coverImage}
              alt={`${active.name} preview 2`}
              tiltDeg={8}
              tapeVariant={2}
              radiusClass="slider"
            />
          </div>

          <div className={styles.exploreWrap}>
            <ExploreBadge href={`/work/${active.slug}`} />
          </div>

          <p className={styles.projectTitle}>{active.name}</p>
        </div>

        {/* Right edge rotating wheel (desktop) */}
        <div className={styles.wheelWrap} aria-label="Choose project">
          <div
            className={styles.wheel}
            style={{ transform: `rotate(${-activeIdx * (360 / Math.max(1, projects.length))}deg)` }}
          >
            {projects.map((p, idx) => {
              const pTheme = getProjectTheme(p.themeSlot || idx);
              const angle = (360 / projects.length) * idx;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`${styles.wheelItem} ${idx === activeIdx ? styles.wheelItemActive : ''}`}
                  style={{
                    transform: `rotate(${angle}deg) translate(9.5vw) rotate(${-angle}deg)`,
                    backgroundColor: pTheme.bg,
                    borderColor: pTheme.ring,
                  }}
                  aria-label={`Select ${p.name}`}
                  aria-current={idx === activeIdx ? 'true' : undefined}
                >
                  <span>{p.name.slice(0, 8)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile arrows at 68vw */}
        <div className={styles.mobileArrows}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => goTo(activeIdx - 1)}
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => goTo(activeIdx + 1)}
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
