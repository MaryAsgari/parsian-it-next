'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Three.js hero — aligned with ParsianPrototype.jsx */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;
    if (reduced || mobile) return;

    const w = mount.offsetWidth || window.innerWidth;
    const h = mount.offsetHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x171626, 0.016);

    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
    camera.position.z = 35;

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x171626, 1);
    mount.appendChild(renderer.domElement);

    const N = 2500;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const pal = [
      [0.655, 0.545, 0.98],
      [0.486, 0.227, 0.929],
      [0.769, 0.710, 0.988],
      [1, 1, 1],
    ];
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 140;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      const c = pal[Math.floor(Math.random() * pal.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.65 }),
    );
    scene.add(pts);

    const mk = (
      geo: THREE.BufferGeometry,
      hex: number,
      x: number,
      y: number,
      z: number,
      op: number,
    ) => {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: hex, wireframe: true, transparent: true, opacity: op }),
      );
      m.position.set(x, y, z);
      scene.add(m);
      return m;
    };

    const s1 = mk(new THREE.IcosahedronGeometry(5, 0), 0xa78bfa, -18, 6, -8, 0.2);
    const s2 = mk(new THREE.TorusGeometry(6, 1.5, 8, 20), 0x7c3aed, 22, -5, -20, 0.12);
    const s3 = mk(new THREE.OctahedronGeometry(3.5), 0xc4b5fd, 10, 13, -5, 0.25);
    const s4 = mk(new THREE.TorusKnotGeometry(3.5, 0.8, 64, 8), 0xa78bfa, -24, -12, -25, 0.1);

    let animId = 0;
    let t = 0;
    let visible = true;

    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.05 },
    );
    io.observe(mount);

    const tick = () => {
      animId = requestAnimationFrame(tick);
      if (!visible) return;
      t += 0.003;
      pts.rotation.y = t * 0.04;
      pts.rotation.x = Math.sin(t * 0.015) * 0.12;
      s1.rotation.x += 0.003;
      s1.rotation.y += 0.005;
      s1.position.y = 6 + Math.sin(t * 0.6) * 2;
      s2.rotation.x += 0.004;
      s2.rotation.z += 0.003;
      s2.position.y = -5 + Math.sin(t * 0.4 + 1.5) * 2;
      s3.rotation.y += 0.007;
      s3.rotation.x += 0.003;
      s3.position.y = 13 + Math.sin(t * 0.8 + 3) * 1.2;
      s4.rotation.y += 0.002;
      s4.rotation.x += 0.004;
      s4.position.y = -12 + Math.sin(t * 0.5 + 0.8) * 1.5;
      camera.position.x += (mouseRef.current.x * 5 - camera.position.x) * 0.04;
      camera.position.y += (-mouseRef.current.y * 3 - camera.position.y) * 0.04;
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
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      pGeo.dispose();
      (pts.material as THREE.Material).dispose();
      [s1, s2, s3, s4].forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div ref={mountRef} className="hero-scene__canvas" aria-hidden />
      <div className="hero-scene-fallback md:hidden" aria-hidden />
    </>
  );
}
