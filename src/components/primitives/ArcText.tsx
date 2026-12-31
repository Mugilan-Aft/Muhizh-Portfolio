'use client';

import { useEffect, useState } from 'react';
import { computeArcLetter, type ArcPresetKey } from '@/lib/arc';

export interface LetterCorrection {
  dx?: number;
  dy?: number;
  dr?: number;
}

interface ArcTextProps {
  text: string;
  preset?: ArcPresetKey;
  corrections?: Record<number, LetterCorrection>;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  style?: React.CSSProperties;
}

export function ArcText({
  text,
  preset = 'homeHero',
  corrections,
  as: Tag = 'h2',
  className = '',
  style,
}: ArcTextProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 743);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const chars = Array.from(text);

  return (
    <Tag
      className={`display-type ${className}`}
      style={{ display: 'inline-block', ...style }}
      aria-label={text}
    >
      {chars.map((ch, idx) => {
        const { yVw, rotateDeg, dxVw } = computeArcLetter(
          idx,
          chars.length,
          preset,
          isMobile,
          corrections?.[idx]
        );
        const isSpace = ch === ' ';
        return (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              display: 'inline-block',
              transform: `translate3d(${dxVw}vw, ${yVw}vw, 0) rotate(${rotateDeg}deg)`,
              transformOrigin: '50% 100%',
              marginRight: isSpace ? '0.22em' : undefined,
            }}
          >
            {isSpace ? '\u00A0' : ch}
          </span>
        );
      })}
    </Tag>
  );
}
