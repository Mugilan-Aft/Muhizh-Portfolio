'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { revealedBus } from '@/lib/revealed';
import styles from './HeaderMark.module.css';

export function HeaderMark({
  brandName,
  cornerCaption,
}: {
  brandName: string;
  cornerCaption: string;
}) {
  const scopeRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const unsub = revealedBus.subscribe(() => {
        gsap.fromTo(
          logoRef.current,
          { yPercent: -260 },
          { yPercent: 0, duration: 0.85, delay: 0.45, ease: 'back.out(1.4)' }
        );
        if (captionRef.current) {
          gsap.fromTo(
            captionRef.current,
            { opacity: 0, y: -12 },
            { opacity: 1, y: 0, duration: 0.6, delay: 0.55, ease: 'power3.out' }
          );
        }
      });
      return unsub;
    },
    { scope: scopeRef }
  );

  return (
    <header ref={scopeRef} className={styles.header}>
      <p ref={captionRef} className={styles.caption}>
        {cornerCaption}
      </p>
      <Link ref={logoRef} href="/" className={styles.logo} aria-label={`${brandName} Home`}>
        <span className={styles.badge}>
          <span className={styles.badgeText}>{brandName}</span>
        </span>
      </Link>
    </header>
  );
}
