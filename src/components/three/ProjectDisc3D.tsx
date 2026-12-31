'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CanvasViewport } from './CanvasViewport';

function DiscMesh({
  inView,
  faceColor,
  ringColor,
  edgeColor,
  flipKey,
}: {
  inView: boolean;
  faceColor: string;
  ringColor: string;
  edgeColor: string;
  flipKey: string | number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const flipPhase = useRef(0);

  useEffect(() => {
    flipPhase.current = 1;
  }, [flipKey]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    if (!inView || !groupRef.current) return;

    if (flipPhase.current > 0) {
      flipPhase.current = Math.max(0, flipPhase.current - delta * 1.4);
      const angle = Math.sin(flipPhase.current * Math.PI) * Math.PI;
      groupRef.current.rotation.y = angle;
    } else {
      const targetY = pointer.current.x * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 4);
    }

    const targetX = pointer.current.y * 0.2;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 4);
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 0.56, 48]} />
        <meshStandardMaterial color={edgeColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.285]}>
        <ringGeometry args={[0.52, 1.42, 48]} />
        <meshStandardMaterial color={faceColor} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.29]}>
        <ringGeometry args={[1.15, 1.24, 48]} />
        <meshStandardMaterial color={ringColor} roughness={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.58, 32]} />
        <meshStandardMaterial color="#034102" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function ProjectDisc3D({
  className = '',
  faceColor = '#FFDC13',
  ringColor = '#FFF1A2',
  edgeColor = '#FA8005',
  flipKey = 0,
}: {
  className?: string;
  faceColor?: string;
  ringColor?: string;
  edgeColor?: string;
  flipKey?: string | number;
}) {
  return (
    <CanvasViewport className={className} cameraPosition={[0, 0, 4.1]}>
      {(inView) => (
        <DiscMesh
          inView={inView}
          faceColor={faceColor}
          ringColor={ringColor}
          edgeColor={edgeColor}
          flipKey={flipKey}
        />
      )}
    </CanvasViewport>
  );
}
