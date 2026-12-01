'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface DiapositiveItem {
  img: string;
  title: string;
  color: string;
}

interface Props {
  items: DiapositiveItem[];
  active: number;
  dir: 'ltr' | 'rtl';
  onActiveChange?: (index: number) => void;
}

const RADIUS = 11;
const ANGLE_STEP = 0.42;
const DRAG_SENS = 0.0009;
const DRAG_MIN_PX = 72;
const TRANSITION_MS = 1600;
const WHEEL_COOLDOWN_MS = 1400;

function wrapIndex(i: number, n: number) {
  return ((i % n) + n) % n;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function planeSize(aspect: number, cam: THREE.PerspectiveCamera, fill = 0.94) {
  const fovRad = (cam.fov * Math.PI) / 180;
  const dist = cam.position.z;
  const vh = 2 * Math.tan(fovRad / 2) * dist;
  const vw = vh * aspect;
  let h = vh * fill;
  let w = h * 1.62;
  if (w > vw * fill) {
    w = vw * fill;
    h = w / 1.62;
  }
  return { w, h };
}

export default function PortfolioDiapositiveScene({ items, active, dir, onActiveChange }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const prevActiveRef = useRef(active);
  const dirRef = useRef(dir);
  const onChangeRef = useRef(onActiveChange);

  activeRef.current = active;
  dirRef.current = dir;
  onChangeRef.current = onActiveChange;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || items.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sign = dirRef.current === 'rtl' ? -1 : 1;
    const n = items.length;

    const loader = new THREE.TextureLoader();
    const textures = new Map<string, THREE.Texture>();

    const loadTex = (src: string, onLoad?: () => void) => {
      const hit = textures.get(src);
      if (hit) {
        onLoad?.();
        return hit;
      }
      const tex = loader.load(src, onLoad);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.set(src, tex);
      return tex;
    };

    const w = mount.clientWidth || window.innerWidth;
    const h = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06050c, 0.022);

    const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 200);
    camera.position.set(0, 0, 10.5);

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
    renderer.setClearColor(0x06050c, 1);
    renderer.domElement.style.touchAction = 'none';
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xe9d5ff, 0.5);
    key.position.set(2, 4, 8);
    scene.add(key);

    const carousel = new THREE.Group();
    scene.add(carousel);

    type Slide = {
      root: THREE.Group;
      image: THREE.Mesh;
      frame: THREE.Mesh;
      index: number;
    };

    const slides: Slide[] = [];
    let baseW = 10;
    let baseH = 6.2;

    const resizePlanes = () => {
      const nw = mount.clientWidth || w;
      const nh = mount.clientHeight || h;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);

      const { w: pw, h: ph } = planeSize(camera.aspect, camera, 0.94);
      baseW = pw;
      baseH = ph;
      const framePad = 0.06;

      slides.forEach((slide) => {
        slide.image.geometry.dispose();
        slide.image.geometry = new THREE.PlaneGeometry(baseW, baseH);
        slide.frame.geometry.dispose();
        slide.frame.geometry = new THREE.PlaneGeometry(baseW + framePad * 2, baseH + framePad * 2);
      });
    };

    items.forEach((item, i) => {
      const root = new THREE.Group();
      const theta = i * ANGLE_STEP * sign;
      root.position.set(Math.sin(theta) * RADIUS, 0, Math.cos(theta) * RADIUS - RADIUS);
      root.rotation.y = -theta;

      const frameGeo = new THREE.PlaneGeometry(baseW + 0.12, baseH + 0.12);
      const frameMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.color).lerp(new THREE.Color(0x171626), 0.7),
        metalness: 0.1,
        roughness: 0.8,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.z = -0.02;
      root.add(frame);

      const imgGeo = new THREE.PlaneGeometry(baseW, baseH);
      const imgMat = new THREE.MeshBasicMaterial({
        map: loadTex(item.img, resizePlanes),
        transparent: true,
        opacity: i === activeRef.current ? 1 : 0.12,
        side: THREE.DoubleSide,
      });
      const image = new THREE.Mesh(imgGeo, imgMat);
      root.add(image);

      carousel.add(root);
      slides.push({ root, image, frame, index: i });
    });

    resizePlanes();

    let currentRot = -activeRef.current * ANGLE_STEP * sign;
    let animFrom = currentRot;
    let animTo = currentRot;
    let animStart = performance.now();
    let animDuration = reduced ? 0 : TRANSITION_MS;
    let dragging = false;
    let dragStartX = 0;
    let dragStartRot = 0;
    let pointerId: number | null = null;
    let lastWheel = 0;
    let wheelLocked = false;
    const mouse = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const glow = new THREE.Color();

    const startAnim = (to: number, duration = TRANSITION_MS) => {
      animFrom = currentRot;
      animTo = to;
      animStart = performance.now();
      animDuration = reduced ? 0 : duration;
    };

    const rotToIndex = (rot: number) => wrapIndex(Math.round(-rot / (ANGLE_STEP * sign)), n);

    const goToIndex = (idx: number) => {
      const next = wrapIndex(idx, n);
      if (next === activeRef.current) {
        startAnim(-next * ANGLE_STEP * sign);
        return;
      }
      onChangeRef.current?.(next);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || wheelLocked) return;
      dragging = true;
      pointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartRot = currentRot;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      currentRot = dragStartRot + dx * DRAG_SENS * sign;
      carousel.rotation.y = currentRot;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (pointerId !== null) {
        try {
          renderer.domElement.releasePointerCapture(pointerId);
        } catch {
          /* ignore */
        }
      }
      pointerId = null;

      const moved = Math.abs(e.clientX - dragStartX);
      if (moved < 8) {
        pointer.x = mouse.x;
        pointer.y = mouse.y;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          slides.map((s) => s.image),
          false,
        );
        const hit = hits[0]?.object && slides.find((s) => s.image === hits[0].object);
        if (hit) goToIndex(hit.index);
        else startAnim(-activeRef.current * ANGLE_STEP * sign);
        return;
      }

      if (moved < DRAG_MIN_PX) {
        startAnim(-activeRef.current * ANGLE_STEP * sign);
        return;
      }

      goToIndex(rotToIndex(currentRot));
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (wheelLocked || now - lastWheel < WHEEL_COOLDOWN_MS) return;
      if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;
      lastWheel = now;
      wheelLocked = true;
      setTimeout(() => {
        wheelLocked = false;
      }, WHEEL_COOLDOWN_MS);

      const step = (e.deltaY || e.deltaX) > 0 ? 1 : -1;
      goToIndex(activeRef.current + (dirRef.current === 'rtl' ? -step : step));
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    let animId = 0;
    const tick = () => {
      animId = requestAnimationFrame(tick);

      if (activeRef.current !== prevActiveRef.current) {
        prevActiveRef.current = activeRef.current;
        startAnim(-activeRef.current * ANGLE_STEP * (dirRef.current === 'rtl' ? -1 : 1));
      }

      if (!dragging) {
        const elapsed = performance.now() - animStart;
        const t = animDuration <= 0 ? 1 : Math.min(1, elapsed / animDuration);
        currentRot = animFrom + (animTo - animFrom) * easeOutCubic(t);
      }
      carousel.rotation.y = currentRot;

      if (!reduced && !dragging) {
        camera.position.x += (mouse.x * 0.2 - camera.position.x) * 0.04;
        camera.position.y += (mouse.y * 0.08 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }

      slides.forEach((slide) => {
        const world = slide.root.getWorldPosition(new THREE.Vector3());
        const ang = Math.atan2(world.x, world.z + RADIUS);
        const dist = Math.abs(ang);
        const focus = Math.max(0, 1 - dist * 2.8);
        const isNear = dist < ANGLE_STEP * 1.35;
        const scale = isNear ? 0.55 + focus * 0.45 : 0.35;
        slide.root.scale.setScalar(scale);

        const img = slide.image.material as THREE.MeshBasicMaterial;
        const targetOpacity = focus > 0.92 ? 1 : focus > 0.35 ? 0.35 : 0;
        img.opacity += (targetOpacity - img.opacity) * 0.06;

        const frame = slide.frame.material as THREE.MeshStandardMaterial;
        frame.opacity += ((focus > 0.5 ? 0.55 : 0.08) - frame.opacity) * 0.06;
        glow.set(items[slide.index].color).multiplyScalar(focus * 0.08);
        frame.emissive.copy(glow);
      });

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => resizePlanes();
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      slides.forEach(({ root, image, frame }) => {
        image.geometry.dispose();
        (image.material as THREE.Material).dispose();
        frame.geometry.dispose();
        (frame.material as THREE.Material).dispose();
        carousel.remove(root);
      });
      textures.forEach((t) => t.dispose());
      textures.clear();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [items]);

  return <div ref={mountRef} className="portfolio-diapositive__canvas" aria-hidden />;
}
