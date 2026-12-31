'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import styles from './Lightbox.module.css';

export interface LightboxItem {
  src: string;
  caption?: string;
}

interface LightboxProps {
  items: Array<string | LightboxItem>;
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const swipeStartX = useRef<number | null>(null);

  const normalized: LightboxItem[] = items.map((it) =>
    typeof it === 'string' ? { src: it } : it
  );

  useEffect(() => {
    if (activeIndex === null) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const focusTimer = setTimeout(() => {
      const firstBtn = dialogRef.current?.querySelector<HTMLElement>('button');
      firstBtn?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % normalized.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + normalized.length) % normalized.length);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      previousFocus.current?.focus();
    };
  }, [activeIndex, normalized.length, onChange, onClose]);

  const current = activeIndex !== null ? normalized[activeIndex] : null;
  const isVideo = current ? /\.(mp4|webm|mov)$/i.test(current.src) : false;

  return (
    <AnimatePresence>
      {activeIndex !== null && current && (
        <motion.div
          ref={dialogRef}
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Project media viewer"
        >
          <motion.div
            className={styles.stage}
            initial={{ scale: 0.9, rotate: -2 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              swipeStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (swipeStartX.current === null || normalized.length <= 1) return;
              const dx = e.clientX - swipeStartX.current;
              swipeStartX.current = null;
              if (dx < -45) onChange((activeIndex + 1) % normalized.length);
              if (dx > 45) onChange((activeIndex - 1 + normalized.length) % normalized.length);
            }}
          >
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close viewer">
              ✕
            </button>

            {isVideo ? (
              <video src={current.src} controls autoPlay playsInline className={styles.img} />
            ) : (
              <Image
                src={current.src}
                alt={current.caption ?? `Project media ${activeIndex + 1}`}
                width={1200}
                height={900}
                className={styles.img}
              />
            )}

            {current.caption && <p className={styles.caption}>{current.caption}</p>}

            {normalized.length > 1 && (
              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => onChange((activeIndex - 1 + normalized.length) % normalized.length)}
                  aria-label="Previous image"
                >
                  ←
                </button>
                <span className={styles.counter}>
                  {activeIndex + 1} / {normalized.length}
                </span>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => onChange((activeIndex + 1) % normalized.length)}
                  aria-label="Next image"
                >
                  →
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
