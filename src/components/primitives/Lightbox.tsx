'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import styles from './Lightbox.module.css';

interface LightboxProps {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onChange }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length, onChange, onClose]);

  return (
    <AnimatePresence>
      {activeIndex !== null && images[activeIndex] && (
        <motion.div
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
          >
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close viewer">
              ✕
            </button>
            <Image
              src={images[activeIndex]!}
              alt={`Project media ${activeIndex + 1}`}
              width={1200}
              height={900}
              className={styles.img}
            />
            {images.length > 1 && (
              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => onChange((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                >
                  ←
                </button>
                <span className={styles.counter}>
                  {activeIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => onChange((activeIndex + 1) % images.length)}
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
