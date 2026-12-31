'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { shuffledIndices } from '@/lib/arc';
import { useReducedMotion } from '@/lib/hooks';

interface RiseTextProps {
  text: string;
  mode?: 'letters' | 'lines';
  replayKey?: number;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function RiseText({
  text,
  mode = 'letters',
  replayKey = 0,
  className = '',
  stagger,
  delay = 0,
}: RiseTextProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const items = gsap.utils.toArray<HTMLElement>('[data-rise-unit]', rootRef.current);
      if (!items.length) return;

      if (mode === 'lines') {
        gsap.fromTo(
          items,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.72, stagger: stagger ?? 0.09, delay, ease: 'power3.out' }
        );
      } else {
        const order = shuffledIndices(items.length, text.length * 19 + 7);
        const ordered = order.map((i) => items[i]).filter(Boolean) as HTMLElement[];
        gsap.fromTo(
          ordered,
          { yPercent: 130 },
          { yPercent: 0, duration: 0.6, stagger: stagger ?? 0.025, delay, ease: 'power3.out' }
        );
      }
    },
    { scope: rootRef, dependencies: [text, mode, replayKey, reduced] }
  );

  if (mode === 'lines') {
    const lines = text.split('\n');
    return (
      <div ref={rootRef} className={className}>
        {lines.map((line, i) => (
          <div key={i} style={{ overflow: 'hidden' }}>
            <span data-rise-unit style={{ display: 'inline-block' }}>
              {line}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={`display-type ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ display: 'inline-block', overflow: 'hidden' }}>
          <span data-rise-unit style={{ display: 'inline-block' }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        </span>
      ))}
    </div>
  );
}
