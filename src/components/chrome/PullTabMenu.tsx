'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { soundController } from '@/lib/sound';
import { revealedBus } from '@/lib/revealed';
import styles from './PullTabMenu.module.css';

interface MenuItem {
  label: string;
  href: string;
  thumb: string;
}

export function PullTabMenu({ blogEnabled }: { blogEnabled: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);

  const items: MenuItem[] = [
    ...(pathname !== '/' ? [{ label: 'HOME', href: '/', thumb: '/placeholders/project-5.svg' }] : []),
    { label: 'ABOUT', href: '/about', thumb: '/placeholders/about-box.svg' },
    { label: 'WORK', href: '/work', thumb: '/placeholders/project-1.svg' },
    ...(blogEnabled ? [{ label: 'BLOG', href: '/blog', thumb: '/placeholders/project-2.svg' }] : []),
    { label: 'CONTACT', href: '/contact', thumb: '/placeholders/project-3.svg' },
  ];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const unsub = revealedBus.subscribe(() => {
        gsap.fromTo(
          tabRef.current,
          { yPercent: -120 },
          { yPercent: 0, duration: 0.75, delay: 0.7, ease: 'back.out(1.9)' }
        );
      });
      return unsub;
    },
    { scope: wrapperRef }
  );

  // Close on Escape, outside click, or route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  const toggle = () => {
    soundController.play('menuPull');
    setOpen((v) => !v);
  };

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Primary Navigation"
            className={styles.sheet}
            initial={{ height: 0, opacity: 0.95 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.34, 1.35, 0.64, 1] }}
          >
            <ul className={styles.list}>
              {items.map((item, idx) => {
                const isHovered = hoveredHref === item.href;
                return (
                  <motion.li
                    key={item.href}
                    className={styles.row}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.14 + idx * 0.08 }}
                  >
                    <div className={styles.dottedRule} />
                    <Link
                      href={item.href}
                      className={styles.link}
                      onMouseEnter={() => {
                        setHoveredHref(item.href);
                        soundController.play('menuHover');
                      }}
                      onMouseLeave={() => setHoveredHref(null)}
                      onClick={() => setOpen(false)}
                    >
                      <span className={`${styles.thumbWrap} ${isHovered ? styles.thumbOpen : ''}`}>
                        <img src={item.thumb} alt="" className={styles.thumb} />
                      </span>
                      <span className={styles.label}>{item.label}</span>
                      <span className={`${styles.arrowDot} ${isHovered ? styles.arrowActive : ''}`} aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <button
        ref={tabRef}
        type="button"
        onClick={toggle}
        className={styles.tab}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Pull navigation menu'}
      >
        <span className={styles.tabDotted} aria-hidden="true" />
        <span className={styles.tabText}>{open ? 'CLOSE' : 'PULL ME'}</span>
        <svg className={styles.tabNotch} viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H100 V16 L80 6 L50 16 L20 6 L0 16 Z" fill="var(--paper)" />
        </svg>
      </button>
    </div>
  );
}
