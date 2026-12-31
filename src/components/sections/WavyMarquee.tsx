'use client';

import { useEffect, useRef } from 'react';
import styles from './WavyMarquee.module.css';

export function WavyMarquee({ text }: { text: string }) {
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let offset = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-4, Math.min(5, 0.9 + 0.5 * (dy * 0.15)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const speed = Math.abs(scrollBoost) > 0.05 ? scrollBoost : 0.9;
      scrollBoost *= 0.92;

      offset = (offset + 120 * speed * dt) % 1400;
      if (offset < 0) offset += 1400;

      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${-offset}`);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const repeated = `${text}  •  ${text}  •  ${text}  •  ${text}  •  `;

  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 1600 220" preserveAspectRatio="none">
        <path
          id="ribbonWave"
          d="M-200 110 Q200 20 600 110 T1400 110 T2200 110"
          fill="none"
          stroke="var(--lime)"
          strokeWidth="128"
        />
        <text className={styles.text}>
          <textPath ref={textPathRef} href="#ribbonWave" dominantBaseline="central">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
