'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { computeArcLetter, shuffledIndices, type ArcPresetKey } from '@/lib/arc';
import { revealedBus } from '@/lib/revealed';

gsap.registerPlugin(ScrollTrigger);

interface ArcHeadingProps {
  text: string;
  preset?: ArcPresetKey;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  revealMode?: 'hero' | 'section' | 'news' | 'none';
  style?: React.CSSProperties;
}

export function ArcHeading({
  text,
  preset = 'none',
  as: Tag = 'h2',
  className = '',
  revealMode = 'section',
  style,
}: ArcHeadingProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 743);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const chars = Array.from(text);
  const order = shuffledIndices(chars.length, text.length * 37 + 13);

  useGSAP(
    () => {
      if (revealMode === 'none') return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const letters = gsap.utils.toArray<HTMLElement>('[data-arc-letter]', rootRef.current);
      if (!letters.length) return;

      const orderedLetters = order.map((idx) => letters[idx]).filter(Boolean) as HTMLElement[];
      gsap.set(orderedLetters, { yPercent: 130 });

      const play = () => {
        const stagger =
          revealMode === 'hero' ? 0.025 : revealMode === 'news' ? 0.04 : 0.014;
        const delay = revealMode === 'hero' || revealMode === 'news' ? 0.3 : 0;

        gsap.to(orderedLetters, {
          yPercent: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger,
          delay,
        });
      };

      if (revealMode === 'hero' || revealMode === 'news') {
        return revealedBus.subscribe(play);
      }

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top 75%',
        once: true,
        onEnter: play,
      });
    },
    { scope: rootRef, dependencies: [text, revealMode] }
  );

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      className={`display-type ${className}`}
      style={{ display: 'inline-block', ...style }}
      aria-label={text}
    >
      {chars.map((ch, idx) => {
        const { yVw, rotateDeg, dxVw } = computeArcLetter(idx, chars.length, preset, isMobile);
        const isSpace = ch === ' ';
        return (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              transform: `translate3d(${dxVw}vw, ${yVw}vw, 0) rotate(${rotateDeg}deg)`,
              transformOrigin: '50% 100%',
              marginRight: isSpace ? '0.22em' : undefined,
            }}
          >
            <span data-arc-letter style={{ display: 'inline-block' }}>
              {isSpace ? '\u00A0' : ch}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
