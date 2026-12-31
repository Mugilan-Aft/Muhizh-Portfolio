'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CanvasViewport } from './CanvasViewport';

function RollMesh({
  inView,
  coreColor,
  tapeColor,
  rimColor,
}: {
  inView: boolean;
  coreColor: string;
  tapeColor: string;
  rimColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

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
    // 3/4 perspective matching reference hero roll
    const targetY = -0.45 + pointer.current.x * 0.25;
    const targetX = 0.22 + pointer.current.y * 0.15;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 4);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 4);
    groupRef.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={groupRef} rotation={[0.22, -0.45, 0.08]}>
      {/* Outer white/ivory tape roll */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 1.1, 56, 1, true]} />
        <meshStandardMaterial color={tapeColor} roughness={0.38} metalness={0.04} side={THREE.DoubleSide} />
      </mesh>
      {/* Front ring face */}
      <mesh position={[0, 0, 0.55]}>
        <ringGeometry args={[0.72, 1.55, 56]} />
        <meshStandardMaterial color={rimColor} roughness={0.42} side={THREE.DoubleSide} />
      </mesh>
      {/* Back ring face */}
      <mesh position={[0, 0, -0.55]} rotation={[0, Math.PI, 0]}>
        <ringGeometry args={[0.72, 1.55, 56]} />
        <meshStandardMaterial color={rimColor} roughness={0.42} side={THREE.DoubleSide} />
      </mesh>
      {/* Inner cardboard core */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 1.12, 40, 1, true]} />
        <meshStandardMaterial color={coreColor} roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function TapeRoll3D({
  className = '',
  coreColor = '#C79F70',
  tapeColor = '#F4F3EF',
  rimColor = '#FDFBE8',
}: {
  className?: string;
  coreColor?: string;
  tapeColor?: string;
  rimColor?: string;
}) {
  return (
    <CanvasViewport className={className} cameraPosition={[0, 0, 4.4]}>
      {(inView) => (
        <RollMesh inView={inView} coreColor={coreColor} tapeColor={tapeColor} rimColor={rimColor} />
      )}
    </CanvasViewport>
  );
}
