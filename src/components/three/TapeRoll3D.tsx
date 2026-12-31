'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CanvasViewport } from './CanvasViewport';

function createRollLabelTexture(rimColor: string, accentColor: string): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = size / 2;
  const cy = size / 2;

  // Yellow/lime outer label ring
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  // Inner white ring
  ctx.fillStyle = rimColor;
  ctx.beginPath();
  ctx.arc(cx, cy, 210, 0, Math.PI * 2);
  ctx.fill();

  // Circular text around label
  ctx.fillStyle = '#013900';
  ctx.font = '800 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const ringText = 'BOWLIE STUDIO  •  PAPER CRAFT & CODE  •  ';
  for (let i = 0; i < ringText.length; i++) {
    const angle = (i / ringText.length) * Math.PI * 2 - Math.PI / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * 228, cy + Math.sin(angle) * 228);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(ringText[i]!, 0, 0);
    ctx.restore();
  }

  // Center badge
  ctx.fillStyle = '#013900';
  ctx.beginPath();
  ctx.roundRect(cx - 56, cy - 135, 112, 34, 10);
  ctx.fill();

  ctx.fillStyle = '#B6FE00';
  ctx.font = '800 15px sans-serif';
  ctx.fillText('PORTFOLIO', cx, cy - 118);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function RollMesh({
  inView,
  coreColor,
  tapeColor,
  rimColor,
  accentColor,
}: {
  inView: boolean;
  coreColor: string;
  tapeColor: string;
  rimColor: string;
  accentColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const labelTex = useMemo(() => createRollLabelTexture(rimColor, accentColor), [rimColor, accentColor]);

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
    const targetY = -0.38 + pointer.current.x * 0.22;
    const targetX = 0.14 + pointer.current.y * 0.12;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 4);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 4);
    groupRef.current.rotation.z += delta * 0.09;
  });

  return (
    <group ref={groupRef} rotation={[0.14, -0.38, 0.04]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 1.05, 56, 1, true]} />
        <meshStandardMaterial color={tapeColor} roughness={0.42} metalness={0.04} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.526]}>
        <ringGeometry args={[0.68, 1.55, 56]} />
        <meshStandardMaterial map={labelTex} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, -0.526]} rotation={[0, Math.PI, 0]}>
        <ringGeometry args={[0.68, 1.55, 56]} />
        <meshStandardMaterial color={rimColor} roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 1.08, 40, 1, true]} />
        <meshStandardMaterial color={coreColor} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function TapeRoll3D({
  className = '',
  coreColor = '#3A3E36',
  tapeColor = '#DCDAD2',
  rimColor = '#F4F3EF',
  accentColor = '#D6D400',
}: {
  className?: string;
  coreColor?: string;
  tapeColor?: string;
  rimColor?: string;
  accentColor?: string;
}) {
  return (
    <CanvasViewport className={className} cameraPosition={[0, 0, 4.4]}>
      {(inView) => (
        <RollMesh
          inView={inView}
          coreColor={coreColor}
          tapeColor={tapeColor}
          rimColor={rimColor}
          accentColor={accentColor}
        />
      )}
    </CanvasViewport>
  );
}
