'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './TapedPhoto.module.css';

gsap.registerPlugin(ScrollTrigger);

interface TapedPhotoProps {
  src: string;
  alt: string;
  tiltDeg?: number;
  tapeVariant?: 1 | 2 | 4;
  radiusClass?: 'large' | 'slider' | 'index';
  className?: string;
  onClick?: () => void;
  priority?: boolean;
}

export function TapedPhoto({
  src,
  alt,
  tiltDeg = -3,
  tapeVariant = 1,
  radiusClass = 'slider',
  className = '',
  onClick,
  priority = false,
}: TapedPhotoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !wrapRef.current) return;

      gsap.fromTo(
        wrapRef.current,
        { '--peel': 0.35 } as gsap.TweenVars,
        {
          '--peel': 0,
          duration: 0.68,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 82%',
            once: true,
          },
        } as gsap.TweenVars
      );
    },
    { scope: wrapRef }
  );

  const radiusCss =
    radiusClass === 'large'
      ? 'var(--radius-photo-lg)'
      : radiusClass === 'index'
        ? 'var(--radius-index)'
        : 'var(--radius-slider)';

  return (
    <div
      ref={wrapRef}
      className={`${styles.wrap} ${className}`}
      style={{ transform: `rotate(${tiltDeg}deg)` }}
      onClick={onClick}
      data-cursor={onClick ? 'hand' : undefined}
    >
      {/* Two stacked tape copies driven by --peel (0 to 1) */}
      <div className={styles.tapeSlot} aria-hidden="true">
        <img
          src={`/textures/tape-${tapeVariant}.svg`}
          alt=""
          className={styles.tapeFace}
        />
        <div className={styles.tapeFlap} />
      </div>

      <div className={styles.frame} style={{ borderRadius: radiusCss }}>
        <Image
          src={src}
          alt={alt}
          width={800}
          height={800}
          className={styles.img}
          priority={priority}
        />
      </div>
    </div>
  );
}
