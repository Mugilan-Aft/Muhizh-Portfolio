'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

interface CanvasViewportProps {
  children: (inView: boolean) => React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
}

export function CanvasViewport({
  children,
  className = '',
  cameraPosition = [0, 0, 4.4],
  fov = 38,
}: CanvasViewportProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
        if (visible) setMounted(true);
      },
      { rootMargin: '220px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={hostRef} className={className} style={{ position: 'relative' }}>
      {mounted && (
        <Canvas
          dpr={[1, 2]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: cameraPosition, fov }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={1.35} />
          <directionalLight position={[4, 6, 5]} intensity={1.6} />
          <directionalLight position={[-4, -2, 3]} intensity={0.45} />
          {children(inView)}
        </Canvas>
      )}
    </div>
  );
}
