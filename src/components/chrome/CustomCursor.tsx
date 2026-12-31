'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'arrow' | 'hand' | 'text';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('arrow');

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const el = cursorRef.current;
    if (!el) return;

    const move = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('input, textarea, [contenteditable="true"]')) {
        setMode('text');
      } else if (target.closest('a, button, [role="button"], [data-cursor="hand"]')) {
        setMode('hand');
      } else {
        setMode('arrow');
      }
    };

    const down = () => {
      gsap.to(el.firstElementChild, { scale: 0.86, duration: 0.16, ease: 'power3.out' });
    };

    const up = () => {
      const interactive = mode === 'hand';
      gsap.to(el.firstElementChild, {
        scale: interactive ? 1.18 : 1,
        rotation: interactive ? -1 : 7,
        duration: 0.28,
        ease: 'power3.out',
      });
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [mode]);

  useEffect(() => {
    const el = cursorRef.current?.firstElementChild;
    if (!el) return;
    gsap.to(el, {
      scale: mode === 'hand' ? 1.18 : 1,
      rotation: mode === 'hand' ? -1 : 7,
      duration: 0.28,
      ease: 'power3.out',
    });
  }, [mode]);

  if (!enabled) return null;

  const dims =
    mode === 'hand'
      ? { src: '/cursors/hand.svg', w: 46, h: 50 }
      : mode === 'text'
        ? { src: '/cursors/text.svg', w: 26, h: 41 }
        : { src: '/cursors/arrow.svg', w: 48, h: 52 };

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        willChange: 'transform',
        marginLeft: '-8px',
        marginTop: '-6px',
      }}
    >
      <img
        src={dims.src}
        alt=""
        width={dims.w}
        height={dims.h}
        style={{ display: 'block', transform: 'rotate(7deg)', transformOrigin: 'center center' }}
      />
    </div>
  );
}
