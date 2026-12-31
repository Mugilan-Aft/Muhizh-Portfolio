'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PRELOADER_SHEET_COLORS } from '@/lib/themes';
import { revealedBus } from '@/lib/revealed';
import styles from './Preloader.module.css';

export function Preloader({ brandName }: { brandName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        revealedBus.emit();
        setDone(true);
        return;
      }

      const sheets = gsap.utils.toArray<HTMLElement>('[data-preloader-sheet]', containerRef.current);
      const strips = gsap.utils.toArray<HTMLElement>('[data-sticker-strip]', stickerRef.current);

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      // Sticker lands: scale .62, rotateX(-78deg) -> 1, 0 over .92s back.out(2.8)
      tl.fromTo(
        stickerRef.current,
        { scale: 0.62, rotateX: -78, opacity: 0 },
        { scale: 1, rotateX: 0, opacity: 1, duration: 0.92, ease: 'back.out(2.8)' },
        0
      );

      // 64 vertical strips unroll in .74s then settle with elastic.out(1, .42)
      tl.fromTo(
        strips,
        { scaleY: 0.25, opacity: 0.6 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.74,
          stagger: { each: 0.008, from: 'center' },
          ease: 'elastic.out(1, 0.42)',
        },
        0.18
      );

      // Sheen crosses sticker in 1.06s
      tl.fromTo(
        sheenRef.current,
        { xPercent: -130 },
        { xPercent: 180, duration: 1.06, ease: 'power2.inOut' },
        0.75
      );

      // Hold >= 2.9s, then exit sheets upwards
      let emitted = false;
      tl.to(
        sheets,
        {
          yPercent: -100,
          duration: 1.05,
          ease: 'power3.inOut',
          stagger: {
            each: 0.09,
            from: 'start',
          },
          onUpdate: function () {
            if (!emitted && this.progress() >= 0.55) {
              emitted = true;
              revealedBus.emit();
            }
          },
        },
        2.9
      );
    },
    { scope: containerRef }
  );

  if (done) return null;

  return (
    <div ref={containerRef} className={styles.overlay} aria-hidden="true">
      {PRELOADER_SHEET_COLORS.map((color, idx) => {
        const isTop = idx === 0;
        const zIndex = PRELOADER_SHEET_COLORS.length - idx;
        return (
          <div
            key={`${color}-${idx}`}
            data-preloader-sheet
            className={`${styles.sheet} paper-texture paper-curve-bottom`}
            style={{ backgroundColor: color, zIndex }}
          >
            {isTop && (
              <div ref={stickerRef} className={styles.sticker}>
                <div className={styles.strips}>
                  {Array.from({ length: 64 }).map((_, sIdx) => (
                    <span key={sIdx} data-sticker-strip className={styles.strip} />
                  ))}
                </div>
                <div className={styles.stickerLabel}>
                  <span>{brandName}</span>
                </div>
                <div ref={sheenRef} className={styles.sheen} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
