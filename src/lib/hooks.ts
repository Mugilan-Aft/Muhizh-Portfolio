'use client';

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

/**
 * Locks --locked-svh / --locked-lvh on touch devices so address bar collapse
 * does not trigger layout jumps (DESIGN.md §2.6).
 */
export function useViewportLock(): void {
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const set = () => {
      document.documentElement.style.setProperty('--locked-svh', `${window.innerHeight * 0.01}px`);
    };
    set();
    if (!isTouch) {
      window.addEventListener('resize', set);
      return () => window.removeEventListener('resize', set);
    }
    const onOrient = () => setTimeout(set, 120);
    window.addEventListener('orientationchange', onOrient);
    return () => window.removeEventListener('orientationchange', onOrient);
  }, []);
}
