'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getScenePalette } from '@/lib/three-theme';
import {
  FLOATING_TECH_ICONS,
  createLaptopMesh,
  createLineNetwork,
  createTechIconSprite,
} from '@/lib/three/tech-icons';

const NODE_PAIRS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8], [6, 9], [1, 5], [2, 6], [4, 8],
];

export default function WorldCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
    camera.position.set(0, 1.2, 9);

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !mobile,
      powerPreference: 'high-performance',
    });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    let palette = getScenePalette();
    scene.fog = new THREE.FogExp2(palette.isLight ? 0xf0f0f5 : 0x0a0a14, mobile ? 0.055 : 0.038);

    const world = new THREE.Group();
    scene.add(world);

    const grid = new THREE.GridHelper(48, 48, palette.primary, palette.secondary);
    grid.position.y = -2.8;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.14;
    world.add(grid);

    const laptop = createLaptopMesh(palette.primary);
    world.add(laptop);

    const aiCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 1),
      new THREE.MeshBasicMaterial({
        color: palette.secondary,
        wireframe: true,
        transparent: true,
        opacity: 0.65,
      }),
    );
    aiCore.position.set(0, 1.6, 0.1);
    world.add(aiCore);

    const nodePositions = [
      new THREE.Vector3(0, 0.5, 0),
      new THREE.Vector3(2.4, 0.6, -0.8),
      new THREE.Vector3(-2.1, 0.4, -1.2),
      new THREE.Vector3(0.5, 1.8, 1.4),
      new THREE.Vector3(3.6, -0.3, 1.1),
      new THREE.Vector3(-3.2, 0.9, 0.6),
      new THREE.Vector3(1.2, -1.4, -2.2),
      new THREE.Vector3(4.2, 1.1, -1.8),
      new THREE.Vector3(-4.0, -0.8, -1.5),
      new THREE.Vector3(0.2, 2.6, -0.4),
    ];

    const nodeMeshes: THREE.Mesh[] = [];
    for (let i = 1; i < nodePositions.length; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.08 + (i % 3) * 0.03, 12, 12),
        new THREE.MeshBasicMaterial({
          color: palette.secondary,
          transparent: true,
          opacity: 0.85,
        }),
      );
      mesh.position.copy(nodePositions[i]);
      nodeMeshes.push(mesh);
      world.add(mesh);
    }

    const network = createLineNetwork(nodePositions, NODE_PAIRS, palette.primary);
    world.add(network);

    const sprites: THREE.Sprite[] = [];
    const icons = mobile ? FLOATING_TECH_ICONS.slice(0, 5) : FLOATING_TECH_ICONS;
    icons.forEach((icon, i) => {
      const sprite = createTechIconSprite(icon.id, icon.color, mobile ? 1.2 : 1.55);
      const angle = (i / icons.length) * Math.PI * 2;
      const radius = 4.2 + (i % 3) * 0.7;
      sprite.position.set(
        Math.cos(angle) * radius,
        Math.sin(i * 1.1) * 1.6 + 0.5,
        Math.sin(angle) * radius - 1,
      );
      sprites.push(sprite);
      world.add(sprite);
    });

    const particleCount = mobile ? 400 : 1200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: palette.secondary,
      size: mobile ? 0.018 : 0.024,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pointsGeo, pointsMat);
    scene.add(particles);

    const rings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.8 + i * 0.9, 0.012, 6, 100),
        new THREE.MeshBasicMaterial({
          color: i === 0 ? palette.primary : i === 1 ? palette.secondary : palette.accent,
          transparent: true,
          opacity: 0.22 - i * 0.04,
        }),
      );
      ring.rotation.x = Math.PI / 2 + i * 0.2;
      rings.push(ring);
      world.add(ring);
    }

    const applyTheme = () => {
      palette = getScenePalette();
      pointsMat.color.copy(palette.secondary);
      (grid.material as THREE.LineBasicMaterial).color.set(palette.primary);
      scene.fog = new THREE.FogExp2(palette.isLight ? 0xf0f0f5 : 0x0a0a14, mobile ? 0.055 : 0.038);
    };

    let scrollY = 0;
    let mx = 0;
    let my = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.4 : 2));
      renderer.setSize(w, h, false);
    };

    resize();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!mobile && !reduced) window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const timer = new THREE.Timer();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      timer.update();
      const t = timer.getElapsed();
      const scrollNorm = Math.min(scrollY / Math.max(window.innerHeight, 1), 1.5);

      if (!reduced) {
        laptop.rotation.y = Math.sin(t * 0.35) * 0.2;
        aiCore.rotation.y = t * 0.4;
        aiCore.rotation.x = Math.sin(t * 0.5) * 0.2;
        particles.rotation.y = t * 0.02;
        world.rotation.y = t * 0.025 + scrollNorm * 0.22;

        sprites.forEach((s, i) => {
          s.position.y += Math.sin(t * 0.7 + i) * 0.001;
        });

        rings.forEach((ring, i) => {
          ring.rotation.z = t * (0.07 + i * 0.025);
        });

        nodeMeshes.forEach((mesh, i) => {
          mesh.position.y = nodePositions[i + 1].y + Math.sin(t * 1.1 + i) * 0.1;
        });

        if (!mobile) {
          world.position.x = mx * 0.35;
          world.position.y = my * 0.12;
          camera.position.x = mx * 0.2;
          camera.position.y = 1.2 - my * 0.18 - scrollNorm * 0.7;
          camera.position.z = 9 + scrollNorm * 2.2;
        } else {
          camera.position.y = 1.2 - scrollNorm * 0.45;
          camera.position.z = 9 + scrollNorm * 1.4;
        }
        camera.lookAt(0, scrollNorm * -0.25, 0);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      observer.disconnect();
      pointsGeo.dispose();
      pointsMat.dispose();
      network.geometry.dispose();
      (network.material as THREE.Material).dispose();
      nodeMeshes.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      sprites.forEach((s) => s.userData.dispose?.());
      aiCore.geometry.dispose();
      (aiCore.material as THREE.Material).dispose();
      laptop.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
      (grid.geometry as THREE.BufferGeometry).dispose();
      (grid.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="world-canvas" aria-hidden />;
}
