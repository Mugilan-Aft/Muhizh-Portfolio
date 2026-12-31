'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './PerforatedTag.module.css';

gsap.registerPlugin(ScrollTrigger);

export function PerforatedTag({
  text,
  bg = 'var(--theme-tag-bg)',
  ink = 'var(--theme-tag-ink)',
  tiltDeg = -2,
  delay = 0,
  className = '',
}: {
  text: string;
  bg?: string;
  ink?: string;
  tiltDeg?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ref.current,
        { rotateY: -100, transformPerspective: 420 },
        {
          rotateY: 0,
          duration: 0.85,
          delay,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <span
      ref={ref}
      className={`${styles.tag} ${className}`}
      style={{ backgroundColor: bg, color: ink, transform: `rotate(${tiltDeg}deg)` }}
    >
      <span className={styles.dots} aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
