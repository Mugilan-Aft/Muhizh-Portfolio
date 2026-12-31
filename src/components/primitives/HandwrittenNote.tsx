'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './HandwrittenNote.module.css';

gsap.registerPlugin(ScrollTrigger);

export function HandwrittenNote({
  lines,
  color = 'var(--ink)',
  className = '',
}: {
  lines: string[];
  color?: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const paths = gsap.utils.toArray<SVGPathElement>('[data-cross-line]', rootRef.current);
      const chars = gsap.utils.toArray<HTMLElement>('[data-note-char]', rootRef.current);

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(chars, { opacity: 0 });

      const tl = gsap.timeline({ paused: true });
      tl.to(paths, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 0);
      tl.to(chars, { opacity: 1, duration: 0.01, stagger: 0.06 }, 0.45);

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top 85%',
        end: 'bottom 10%',
        onEnter: () => tl.restart(),
        onEnterBack: () => tl.restart(),
        onLeave: () => tl.pause(0),
        onLeaveBack: () => tl.pause(0),
      });
    },
    { scope: rootRef, dependencies: [lines.join('|')] }
  );

  return (
    <div ref={rootRef} className={`${styles.note} ${className}`} style={{ color }}>
      <svg className={styles.cross} viewBox="0 0 140 80" fill="none" aria-hidden="true">
        <path
          data-cross-line
          d="M8 22 Q68 15 132 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-cross-line
          d="M42 4 Q38 40 44 76"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className={styles.text}>
        {lines.map((line, lIdx) => (
          <div key={lIdx} className={styles.line}>
            {Array.from(line).map((ch, cIdx) => (
              <span key={cIdx} data-note-char>
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
