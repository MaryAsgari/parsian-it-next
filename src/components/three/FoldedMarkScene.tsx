'use client';

import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BufferAttribute,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Shape,
  WebGLRenderer,
} from 'three';
import { MARK_BOX, RIBBONS } from '@/lib/folded-mark';

interface Props {
  /** element whose pointer movement tilts the mark (the hero section) */
  pointerTarget?: React.RefObject<HTMLElement | null>;
  /** 'dusk' lights the mark like the hero sky: warm horizon behind, cool sky above */
  mood?: 'studio' | 'dusk';
  onReady?: () => void;
  onFail?: () => void;
}

const ASSEMBLY_MS = 1500;
const STAGGER_MS = 170;
const DEPTH = 9;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * WebGL version of the folded "P": the three brand ribbons slide in and
 * fold into the mark once, then the scene only re-renders while the
 * pointer tilts it. Nothing animates on its own after assembly, rendering
 * stops when the hero is off-screen, and every GPU resource is disposed
 * on unmount.
 */
export default function FoldedMarkScene({ pointerTarget, mood = 'studio', onReady, onFail }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      onFail?.();
      return;
    }

    const isSmall = window.matchMedia('(max-width: 767px)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 10, 2000);
    camera.position.set(0, 0, 640);

    if (mood === 'dusk') {
      // evening light: soft sky fill, a warm low key from the horizon, a cool rim from above
      scene.add(new AmbientLight(0xd9d4ff, 0.62));
      const key = new DirectionalLight(0xffd2b8, 2.2);
      key.position.set(-220, 120, 420);
      scene.add(key);
      const sky = new DirectionalLight(0x7ff3dc, 0.95);
      sky.position.set(160, 420, 120);
      scene.add(sky);
      const horizon = new DirectionalLight(0xff7a45, 1.25);
      horizon.position.set(80, -260, -200);
      scene.add(horizon);
    } else {
      scene.add(new AmbientLight(0xffffff, 0.8));
      const key = new DirectionalLight(0xffffff, 2.5);
      key.position.set(-180, 260, 420);
      scene.add(key);
      const rim = new DirectionalLight(0x9fe9ff, 0.9);
      rim.position.set(260, -120, 200);
      scene.add(rim);
    }

    const mark = new Group();
    scene.add(mark);

    const cx = MARK_BOX.width / 2;
    const cy = MARK_BOX.height / 2;
    const disposables: { dispose: () => void }[] = [];

    const ribbons = RIBBONS.map((r, i) => {
      const shape = new Shape();
      r.points.forEach(([x, y], k) => {
        const px = x - cx;
        const py = cy - y; // y-up for three
        if (k === 0) shape.moveTo(px, py);
        else shape.lineTo(px, py);
      });
      shape.closePath();

      const geo = new ExtrudeGeometry(shape, {
        depth: DEPTH,
        bevelEnabled: true,
        bevelThickness: 1.6,
        bevelSize: 1.2,
        bevelSegments: 2,
      });

      // vertical light→shade gradient baked into vertex colours (the "fold")
      const pos = geo.getAttribute('position');
      const colors = new Float32Array(pos.count * 3);
      const light = new Color(r.light);
      const base = new Color(r.color);
      const shade = new Color(r.shade);
      const tmp = new Color();
      for (let v = 0; v < pos.count; v += 1) {
        const t = (cy - pos.getY(v)) / MARK_BOX.height + (pos.getX(v) + cx) / (MARK_BOX.width * 4);
        const k = Math.min(1, Math.max(0, t));
        if (r.id === 'diagonal') tmp.copy(shade).lerp(base, Math.min(1, k * 2.2)).lerp(light, Math.max(0, k - 0.6));
        else if (k < 0.5) tmp.copy(light).lerp(base, k * 2);
        else tmp.copy(base).lerp(shade, (k - 0.5) * 2);
        colors[v * 3] = tmp.r;
        colors[v * 3 + 1] = tmp.g;
        colors[v * 3 + 2] = tmp.b;
      }
      geo.setAttribute('color', new BufferAttribute(colors, 3));

      const mat = new MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.38,
        metalness: 0.08,
        emissive: base,
        emissiveIntensity: 0.06,
      });
      disposables.push(geo, mat);

      const mesh = new Mesh(geo, mat);
      const z = i * (DEPTH + 3);
      mesh.userData = { z, from: r.from, delay: i * STAGGER_MS };
      mark.add(mesh);
      return mesh;
    });

    mark.rotation.set(0.06, -0.32, 0);

    // ---- sizing ----
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // fit the mark's height (plus margin) in view
      const fitH = (MARK_BOX.height * 1.14) / 2;
      const fitW = (MARK_BOX.width * 1.3) / 2 / camera.aspect;
      const half = Math.max(fitH, fitW);
      camera.position.z = half / Math.tan((camera.fov * Math.PI) / 360);
      camera.updateProjectionMatrix();
      requestRender();
    };

    // ---- render-on-demand loop ----
    let raf = 0;
    let visible = true;
    let start = -1;
    let assembled = false;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    const applyAssembly = (now: number) => {
      if (start < 0) start = now;
      let done = true;
      for (const m of ribbons) {
        const { z, from, delay } = m.userData as { z: number; from: [number, number]; delay: number };
        const t = Math.min(1, Math.max(0, (now - start - delay) / ASSEMBLY_MS));
        if (t < 1) done = false;
        const e = easeOutCubic(t);
        const d = (1 - e) * 120;
        m.position.set(from[0] * d, -from[1] * d, z + (1 - e) * 80);
        m.rotation.set((1 - e) * from[1] * 0.5, (1 - e) * from[0] * -0.7, 0);
        (m.material as MeshStandardMaterial).opacity = e;
        (m.material as MeshStandardMaterial).transparent = t < 1;
      }
      assembled = done;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!assembled) applyAssembly(now);
      tilt.x += (tilt.tx - tilt.x) * 0.08;
      tilt.y += (tilt.ty - tilt.y) * 0.08;
      mark.rotation.x = 0.06 + tilt.x;
      mark.rotation.y = -0.32 + tilt.y;
      renderer.render(scene, camera);
      const settling = Math.abs(tilt.tx - tilt.x) > 0.0005 || Math.abs(tilt.ty - tilt.y) > 0.0005;
      if (visible && (!assembled || settling)) raf = requestAnimationFrame(frame);
    };

    function requestRender() {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const el = pointerTarget?.current ?? mount;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      tilt.ty = Math.max(-1, Math.min(1, nx)) * 0.32;
      tilt.tx = Math.max(-1, Math.min(1, ny)) * 0.18;
      requestRender();
    };
    const onLeave = () => {
      tilt.tx = 0;
      tilt.ty = 0;
      requestRender();
    };

    const pointerEl = pointerTarget?.current ?? mount;
    pointerEl.addEventListener('pointermove', onPointer, { passive: true });
    pointerEl.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestRender();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(mount);

    const onLost = (ev: Event) => {
      ev.preventDefault();
      onFail?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', onLost);

    resize();
    applyAssembly(performance.now());
    renderer.render(scene, camera);
    onReady?.();
    requestRender();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      pointerEl.removeEventListener('pointermove', onPointer);
      pointerEl.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={mountRef} className="folded-stage__canvas" aria-hidden="true" />;
}
