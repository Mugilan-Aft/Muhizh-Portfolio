'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { PROJECT_THEMES, getProjectTheme } from '@/lib/themes';
import { revealedBus } from '@/lib/revealed';
import styles from './PageTransition.module.css';

interface ProjectThemeMap {
  [slug: string]: string;
}

export function PageTransition({ projectThemes }: { projectThemes: ProjectThemeMap }) {
  const router = useRouter();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [sheetColors, setSheetColors] = useState<string[]>(() => PROJECT_THEMES.map((t) => t.bg));
  const isTransitioning = useRef(false);
  const pendingHref = useRef<string | null>(null);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runReveal = () => {
    if (safetyTimer.current) {
      clearTimeout(safetyTimer.current);
      safetyTimer.current = null;
    }
    const sheets = gsap.utils.toArray<HTMLElement>('[data-transition-sheet]', containerRef.current);
    // Front to back upward reveal
    gsap.to(sheets, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power3.inOut',
      stagger: 0.055,
      onComplete: () => {
        isTransitioning.current = false;
        revealedBus.emit();
      },
    });
  };

  useEffect(() => {
    if (pendingHref.current && pathname === pendingHref.current) {
      pendingHref.current = null;
      window.scrollTo(0, 0);
      window.__lenis?.scrollTo(0, { immediate: true });
      const timer = setTimeout(() => {
        runReveal();
      }, 100);
      return () => clearTimeout(timer);
    }
    // Ensure browser back/forward always leaves the page revealed with native scroll restoration
    if (!pendingHref.current && !isTransitioning.current) {
      revealedBus.emit();
    }
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
        return;
      }
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      if (href === pathname || isTransitioning.current) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      e.preventDefault();
      isTransitioning.current = true;
      pendingHref.current = href;

      // Color sheets: project theme if navigating to /work/[slug], else 6-color rainbow
      const workMatch = href.match(/^\/work\/([^/?#]+)/);
      if (workMatch?.[1]) {
        const slot = projectThemes[workMatch[1]] ?? 'orange';
        const color = getProjectTheme(slot).bg;
        setSheetColors(Array(6).fill(color));
      } else {
        setSheetColors(PROJECT_THEMES.map((t) => t.bg));
      }

      const sheets = gsap.utils.toArray<HTMLElement>('[data-transition-sheet]', containerRef.current);
      // Cover: drop from yPercent: -100 to 0, back to front
      gsap.set(sheets, { yPercent: -100 });
      gsap.to([...sheets].reverse(), {
        yPercent: 0,
        duration: 0.8,
        ease: 'power3.inOut',
        stagger: 0.055,
        delay: 0.2,
        onComplete: () => {
          revealedBus.reset();
          router.push(href);
          // Safety reveal after 6s if route is slow
          safetyTimer.current = setTimeout(() => {
            if (isTransitioning.current) {
              pendingHref.current = null;
              runReveal();
            }
          }, 6000);
        },
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname, projectThemes, router]);

  return (
    <div ref={containerRef} className={styles.overlay} aria-hidden="true">
      {sheetColors.map((color, idx) => (
        <div
          key={idx}
          data-transition-sheet
          className={`${styles.sheet} paper-texture paper-curve-bottom`}
          style={{
            backgroundColor: color,
            zIndex: sheetColors.length - idx,
            transform: 'translateY(-100%)',
          }}
        />
      ))}
    </div>
  );
}
