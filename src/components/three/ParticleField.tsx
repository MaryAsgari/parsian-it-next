'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const PALETTE = {
  primary: '#802392',
  secondary: '#7C3AED',
  highlight: '#C4B5FD',
};

interface Props {
  count?: number;
  scrollProgress?: number;
}

export default function ParticleField({ count = 2000, scrollProgress = 0 }: Props) {
  const pointsRef = useRef<THREE.Points>(null);
  const basePositions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 9 + 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.55;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.65;
    }
    return positions;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const cPrimary = new THREE.Color(PALETTE.primary);
    const cSecondary = new THREE.Color(PALETTE.secondary);
    const cHighlight = new THREE.Color(PALETTE.highlight);
    const picks = [cPrimary, cSecondary, cHighlight];
    for (let i = 0; i < count; i++) {
      const c = picks[i % 3];
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    const mesh = pointsRef.current;
    if (!mesh) return;

    mesh.rotation.y += delta * 0.02;
    const attr = mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const spread = scrollProgress * 3.2;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];
      const len = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
      arr[i * 3] = bx + (bx / len) * spread;
      arr[i * 3 + 1] = by + (by / len) * spread;
      arr[i * 3 + 2] = bz + (bz / len) * spread;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[basePositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.72}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
