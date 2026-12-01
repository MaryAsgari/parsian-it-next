'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Ambient particle field — aligned with Portfolio.jsx prototype */
export default function PortfolioAmbient() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const w = mount.offsetWidth || window.innerWidth;
    const h = mount.offsetHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 1000);
    camera.position.z = 50;

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const addLayer = (n: number, size: number, opacity: number, spread: number) => {
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 1] = (Math.random() - 0.5) * (spread * 0.7);
        pos[i * 3 + 2] = (Math.random() - 0.5) * (spread * 0.5);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const p = new THREE.Points(
        g,
        new THREE.PointsMaterial({ color: 0x7c3aed, size, transparent: true, opacity }),
      );
      scene.add(p);
      return p;
    };

    const layer1 = addLayer(1200, 0.14, 0.35, 140);
    const layer2 = addLayer(400, 0.3, 0.15, 100);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(18, 0.5, 4, 60),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.05 }),
    );
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);

    let animId = 0;
    let t = 0;
    const tick = () => {
      animId = requestAnimationFrame(tick);
      t += 0.0015;
      layer1.rotation.y = t * 0.025;
      layer2.rotation.y = -t * 0.015;
      ring.rotation.z = t * 0.008;
      camera.position.x += (mouseRef.current.x * 4 - camera.position.x) * 0.03;
      camera.position.y += (-mouseRef.current.y * 2 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    tick();

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      const nw = mount.offsetWidth;
      const nh = mount.offsetHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="portfolio-page__ambient" aria-hidden />;
}
