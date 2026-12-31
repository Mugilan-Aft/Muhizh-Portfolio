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
  const scopeRef = useRef<HTMLElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const photo1Ref = useRef<HTMLDivElement>(null);
  const photo2Ref = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const activeTl = useRef<gsap.core.Timeline | null>(null);

  const active = projects[activeIdx] ?? projects[0]!;
  const theme = getProjectTheme(active.themeSlot || activeIdx);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (projects.length === 0) return;
      const wrapped = ((nextIdx % projects.length) + projects.length) % projects.length;
      if (wrapped === activeIdx && !activeTl.current) return;

      // Finish any in-progress change cleanly before starting the new one
      if (activeTl.current) {
        activeTl.current.progress(1).kill();
        activeTl.current = null;
      }

      const nextProject = projects[wrapped]!;
      const nextTheme = getProjectTheme(nextProject.themeSlot || wrapped);
      soundController.play('slideChange');

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setActiveIdx(wrapped);
        setWipeColor(null);
        return;
      }

      setWipeColor(nextTheme.bg);

      const tl = gsap.timeline({
        onComplete: () => {
          setWipeColor(null);
          activeTl.current = null;
        },
      });
      activeTl.current = tl;

      // 0s: Old ring shrinks (.46s back.in(.9))
      if (ringRef.current) {
        tl.to(ringRef.current, { scale: 0, duration: 0.46, ease: 'back.in(0.9)' }, 0);
      }

      // .12s: Tags slide out left (.34s, .07s apart)
      const tagEls = tagsRef.current ? Array.from(tagsRef.current.children) : [];
      if (tagEls.length) {
        tl.to(tagEls, { x: -40, opacity: 0, duration: 0.34, stagger: 0.07, ease: 'power2.in' }, 0.12);
      }

      // .18s: Photos flip 0->90deg (.39s), swap, -90->0deg (.39s), photo 2 +.26s
      if (photo1Ref.current) {
        tl.to(photo1Ref.current, { rotateY: 90, duration: 0.39, ease: 'power2.in' }, 0.18)
          .set(photo1Ref.current, { rotateY: -90 }, 0.57)
          .to(photo1Ref.current, { rotateY: 0, duration: 0.39, ease: 'power2.out' }, 0.57);
      }
      if (photo2Ref.current) {
        tl.to(photo2Ref.current, { rotateY: 90, duration: 0.39, ease: 'power2.in' }, 0.44)
          .set(photo2Ref.current, { rotateY: -90 }, 0.83)
          .to(photo2Ref.current, { rotateY: 0, duration: 0.39, ease: 'power2.out' }, 0.83);
      }

      // Swap state at .75s as the curved colour wipe drops
      tl.add(() => setActiveIdx(wrapped), 0.75);

      // .75s: New colour drops from top (.85s power2.out) + new ring pops (.55s back.out(1.6))
      if (wipeRef.current) {
        tl.fromTo(
          wipeRef.current,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.85, ease: 'power2.out' },
          0.75
        );
      }
      if (ringRef.current) {
        tl.fromTo(
          ringRef.current,
          { scale: 0 },
          { scale: 1, duration: 0.55, ease: 'back.out(1.6)' },
          0.95
        );
      }

      // Title dip (.32s) & rise (.42s) as colour passes
      if (wordRef.current) {
        tl.to(wordRef.current, { y: '2vw', opacity: 0.35, duration: 0.32, ease: 'power2.in' }, 0.65)
          .to(wordRef.current, { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }, 0.97);
      }

      // ~1.55s: New tags slide in (.5s power3.out)
      if (tagEls.length) {
        tl.fromTo(
          tagEls,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' },
          1.45
        );
      }
    },
    [activeIdx, projects]
  );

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
      ref={scopeRef}
      className={`${styles.slider} paper-texture paper-curve-bottom`}
      style={{ backgroundColor: theme.bg, color: theme.ink }}
      aria-label="Featured Projects"
    >
      <div
        ref={wipeRef}
        className={`${styles.wipe} paper-texture paper-curve-bottom`}
        style={{
          backgroundColor: wipeColor ?? 'transparent',
          visibility: wipeColor ? 'visible' : 'hidden',
        }}
        aria-hidden="true"
      />

      <div className={styles.inner}>
        <div className={styles.topTag}>
          <PerforatedTag text="SELECTED WORK" bg={theme.tagBg} ink={theme.tagInk} tiltDeg={0} />
        </div>

        <div className={styles.leftCol}>
          <div ref={tagsRef} className={styles.tags}>
            <PerforatedTag text={active.role} bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2} />
            {active.tools.slice(0, 2).map((tool, i) => (
              <PerforatedTag
                key={tool}
                text={tool}
                bg={theme.tagBg}
                ink={theme.tagInk}
                tiltDeg={i % 2 === 0 ? 1.8 : -1.5}
              />
            ))}
            <PerforatedTag text={active.year} bg={theme.tagBg} ink={theme.tagInk} tiltDeg={1.2} />
          </div>

          <p className={styles.copy}>{active.summary}</p>
        </div>

        <div className={styles.centerStage}>
          <div ref={wordRef} className={styles.wordStack} style={{ color: theme.word }}>
            <span className={styles.theWord}>THE</span>
            <ArcHeading
              text={active.describingWord}
              preset="sliderWord"
              as="h2"
              revealMode="none"
              className={styles.describingWord}
            />
          </div>

          <div ref={ringRef} className={styles.ringHalo} style={{ borderColor: theme.ring }} aria-hidden="true" />

          <div ref={photo1Ref} className={styles.photoLeft} style={{ perspective: 900 }}>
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

          <div ref={photo2Ref} className={styles.photoRight} style={{ perspective: 900 }}>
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
