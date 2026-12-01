'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getScenePalette } from '@/lib/three-theme';

/** Subtle hero-only ambient — stays behind overlay, never overlaps text */
export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;
    if (reduced) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 40);
    camera.position.z = 8;

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const palette = getScenePalette();
    const group = new THREE.Group();
    scene.add(group);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.02, 6, 80),
      new THREE.MeshBasicMaterial({ color: palette.primary, transparent: true, opacity: 0.18 }),
    );
    ring.rotation.x = Math.PI / 2.3;
    group.add(ring);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, 0.015, 6, 64),
      new THREE.MeshBasicMaterial({ color: palette.secondary, transparent: true, opacity: 0.14 }),
    );
    ring2.rotation.x = Math.PI / 2;
    ring2.rotation.y = 0.4;
    group.add(ring2);

    const count = mobile ? 180 : 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: palette.secondary,
      size: mobile ? 0.02 : 0.028,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    group.add(points);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(w, h, false);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const timer = new THREE.Timer();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      timer.update();
      const t = timer.getElapsed();
      group.rotation.z = t * 0.04;
      ring.rotation.z = t * 0.06;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      geo.dispose();
      mat.dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      ring2.geometry.dispose();
      (ring2.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden />;
}
