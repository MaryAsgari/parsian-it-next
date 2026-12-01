'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CLIENT_PHOTOS } from '@/config/clients';
import { getScenePalette } from '@/lib/three-theme';

export default function TestimonialsScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0.2, 5.5);

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    let palette = getScenePalette();
    const group = new THREE.Group();
    scene.add(group);

    const loader = new THREE.TextureLoader();
    const portraits: THREE.Mesh[] = [];
    const frames: THREE.Mesh[] = [];
    const textures: THREE.Texture[] = [];
    const positions = [-2.1, 0, 2.1];

    CLIENT_PHOTOS.forEach((src, i) => {
      const photoGeo = new THREE.PlaneGeometry(1.22, 1.55);
      const photoMat = new THREE.MeshBasicMaterial({
        color: palette.secondary,
        transparent: true,
        side: THREE.DoubleSide,
      });

      const tex = loader.load(
        src,
        (loaded) => {
          loaded.colorSpace = THREE.SRGBColorSpace;
          photoMat.map = loaded;
          photoMat.color.set(0xffffff);
          photoMat.needsUpdate = true;
        },
        undefined,
        () => {
          photoMat.map = null;
          photoMat.color.copy(palette.secondary);
          photoMat.needsUpdate = true;
        },
      );
      textures.push(tex);

      const frameGeo = new THREE.PlaneGeometry(1.35, 1.75);
      const frameMat = new THREE.MeshBasicMaterial({
        color: palette.primary,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(positions[i], 0, -0.08);
      frames.push(frame);
      group.add(frame);

      const photo = new THREE.Mesh(photoGeo, photoMat);
      photo.position.set(positions[i], 0, 0);
      portraits.push(photo);
      group.add(photo);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.018, 8, 64),
        new THREE.MeshBasicMaterial({
          color: palette.secondary,
          transparent: true,
          opacity: 0.45,
        }),
      );
      ring.position.set(positions[i], -0.95, 0.05);
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
    });

    const arcLine = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.008, 4, 80, Math.PI * 0.85),
      new THREE.MeshBasicMaterial({
        color: palette.primary,
        transparent: true,
        opacity: 0.3,
      }),
    );
    arcLine.rotation.x = Math.PI / 2;
    arcLine.rotation.z = Math.PI / 2;
    group.add(arcLine);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.4 : 2));
      renderer.setSize(w, h, false);
    };

    let visible = false;
    let targetOpacity = 0;
    let currentOpacity = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        targetOpacity = visible ? 1 : 0;
      },
      { threshold: 0.15 },
    );
    observer.observe(mount.parentElement ?? mount);

    const themeObserver = new MutationObserver(() => {
      palette = getScenePalette();
      frames.forEach((f) => (f.material as THREE.MeshBasicMaterial).color.copy(palette.primary));
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const timer = new THREE.Timer();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      timer.update();
      const t = timer.getElapsed();

      currentOpacity += (targetOpacity - currentOpacity) * 0.06;
      group.visible = currentOpacity > 0.02;
      mount.style.opacity = String(currentOpacity * 0.85);

      if (!reduced && visible) {
        group.rotation.y = Math.sin(t * 0.25) * 0.12;
        portraits.forEach((p, i) => {
          p.position.y = Math.sin(t * 0.9 + i * 1.4) * 0.08;
          frames[i].position.y = p.position.y;
        });
        arcLine.rotation.z = Math.PI / 2 + t * 0.08;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      observer.disconnect();
      themeObserver.disconnect();
      portraits.forEach((p) => {
        p.geometry.dispose();
        (p.material as THREE.Material).dispose();
      });
      frames.forEach((f) => {
        f.geometry.dispose();
        (f.material as THREE.Material).dispose();
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="testimonials-scene" aria-hidden />;
}
