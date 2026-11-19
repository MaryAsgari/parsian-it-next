'use client';

import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { MARK_BOX, RIBBONS } from '@/lib/folded-mark';

interface Props {
  pointerTarget?: React.RefObject<HTMLElement | null>;
  /** page direction: the computer turns toward the copy */
  dir?: 'rtl' | 'ltr';
  onReady?: () => void;
  onFail?: () => void;
}

const RISE_MS = 1500;
const TYPE_MS = 2600;
const BLINK_MS = 7000;
const easeOutBack = (t: number) => {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const CODE = ['> parsian.init()', '  web · app · ai · crm', '> build(idea)  ✓', '> launch()'];

/** Draw the screen: the folded P on the left, a few typed lines on the right. */
function drawScreen(ctx: CanvasRenderingContext2D, typed: number, cursorOn: boolean) {
  const { width: W, height: H } = ctx.canvas;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16143a');
  g.addColorStop(1, '#0a0918');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // soft glow behind the mark
  const glow = ctx.createRadialGradient(W * 0.27, H * 0.5, 10, W * 0.27, H * 0.5, H * 0.55);
  glow.addColorStop(0, 'rgba(0, 201, 167, 0.22)');
  glow.addColorStop(1, 'rgba(0, 201, 167, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // the P (same geometry as the logo)
  const s = (H * 0.62) / MARK_BOX.height;
  const ox = W * 0.27 - (MARK_BOX.width * s) / 2;
  const oy = H * 0.5 - (MARK_BOX.height * s) / 2;
  for (const r of RIBBONS) {
    const lg = ctx.createLinearGradient(ox, oy, ox + MARK_BOX.width * s, oy + MARK_BOX.height * s);
    lg.addColorStop(0, r.id === 'diagonal' ? r.shade : r.light);
    lg.addColorStop(0.55, r.color);
    lg.addColorStop(1, r.id === 'diagonal' ? r.light : r.shade);
    ctx.fillStyle = lg;
    ctx.beginPath();
    r.points.forEach(([x, y], i) => {
      const px = ox + x * s;
      const py = oy + y * s;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
  }

  // typed code
  ctx.font = `600 ${Math.round(H * 0.062)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.textBaseline = 'middle';
  ctx.direction = 'ltr';
  let left = typed;
  const x0 = W * 0.52;
  const lh = H * 0.13;
  const y0 = H * 0.5 - (CODE.length - 1) * lh * 0.5;
  let lastX = x0;
  let lastY = y0;
  CODE.forEach((line, i) => {
    if (left <= 0) return;
    const part = line.slice(0, Math.min(line.length, left));
    left -= line.length;
    ctx.fillStyle = line.startsWith('>') ? '#45e6cb' : '#b9b6dc';
    if (line.includes('✓') && part.endsWith('✓')) {
      ctx.fillText(part.slice(0, -1), x0, y0 + i * lh);
      ctx.fillStyle = '#ff9a5c';
      ctx.fillText('✓', x0 + ctx.measureText(part.slice(0, -1)).width, y0 + i * lh);
    } else {
      ctx.fillText(part, x0, y0 + i * lh);
    }
    lastX = x0 + ctx.measureText(part).width + 4;
    lastY = y0 + i * lh;
  });
  if (cursorOn) {
    ctx.fillStyle = '#45e6cb';
    ctx.fillRect(lastX, lastY - H * 0.035, H * 0.03, H * 0.07);
  }

  // scanlines and vignette (it is a CRT)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1.2);
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.85);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

/**
 * Hero subject: an original retro computer (built from primitives in the
 * brand colours) that rises onto the horizon, then types a few lines next
 * to the folded P on its screen. It renders on demand: the rise, the typing
 * and a short cursor blink, then only while the pointer tilts it. Rendering
 * stops off-screen and every GPU resource is disposed on unmount.
 */
export default function HeroComputerScene({ pointerTarget, dir = 'rtl', onReady, onFail }: Props) {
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
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(28, 1, 10, 4000);

    // evening light, as for the folded mark
    scene.add(new AmbientLight(0xe6e4ff, 0.8));
    const key = new DirectionalLight(0xfff3ea, 2.0);
    key.position.set(-260, 220, 520);
    scene.add(key);
    const sky = new DirectionalLight(0x7ff3dc, 0.8);
    sky.position.set(240, 460, 120);
    scene.add(sky);
    const horizon = new DirectionalLight(0xff7a45, 0.8);
    horizon.position.set(120, -280, -240);
    scene.add(horizon);

    const disposables: { dispose: () => void }[] = [];
    const std = (color: string, opts: Partial<{ roughness: number; metalness: number; emissive: string; emissiveIntensity: number }> = {}) => {
      const m = new MeshStandardMaterial({
        color: new Color(color),
        roughness: opts.roughness ?? 0.42,
        metalness: opts.metalness ?? 0.05,
        emissive: new Color(opts.emissive ?? '#000000'),
        emissiveIntensity: opts.emissiveIntensity ?? 0,
      });
      disposables.push(m);
      return m;
    };
    const add = (geo: { dispose: () => void } & ConstructorParameters<typeof Mesh>[0], mat: MeshStandardMaterial | MeshBasicMaterial, x: number, y: number, z: number, parent: Group) => {
      disposables.push(geo as { dispose: () => void });
      const mesh = new Mesh(geo, mat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    const pc = new Group();
    const model = new Group();
    pc.add(model);
    scene.add(pc);

    const shell = std('#e9e6e1', { roughness: 0.5 });
    const shellShade = std('#cfcbc4', { roughness: 0.55 });
    const ink = std('#15142b', { roughness: 0.35 });
    const plum = std('#802392', { roughness: 0.4, emissive: '#802392', emissiveIntensity: 0.08 });

    // body + the CRT's tapered back
    add(new RoundedBoxGeometry(330, 290, 250, 6, 30), shell, 0, 0, 0, model);
    add(new RoundedBoxGeometry(270, 230, 170, 5, 40), shellShade, 0, 8, -150, model);
    // plum frame and the dark bezel around the screen
    add(new RoundedBoxGeometry(286, 210, 24, 4, 18), plum, 0, 26, 118, model);
    add(new RoundedBoxGeometry(270, 194, 26, 4, 14), ink, 0, 26, 122, model);

    // screen
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 448;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onFail?.();
      return;
    }
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    disposables.push(tex);
    const screenMat = new MeshBasicMaterial({ map: tex, toneMapped: false });
    disposables.push(screenMat);
    add(new PlaneGeometry(246, 172), screenMat, 0, 26, 135.6, model);
    // faint glass sheen
    const glassMat = new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.05 });
    disposables.push(glassMat);
    add(new PlaneGeometry(246, 86), glassMat, 0, 69, 136, model);

    // lower panel: drive slot, power LED, button, vents
    add(new RoundedBoxGeometry(128, 14, 8, 2, 4), ink, -38, -96, 125, model);
    add(new BoxGeometry(96, 3, 2), std('#2b2a44'), -38, -96, 129.4, model);
    add(new CylinderGeometry(6, 6, 6, 20), std('#00c9a7', { emissive: '#00c9a7', emissiveIntensity: 1.4 }), 112, -96, 125, model).rotation.x = Math.PI / 2;
    add(new RoundedBoxGeometry(26, 18, 10, 2, 4), std('#e85d2f', { roughness: 0.35 }), 76, -96, 124, model);
    for (let i = 0; i < 6; i += 1) add(new BoxGeometry(2, 3, 30), ink, 166, -70 + i * 9, -40, model);
    // feet
    add(new RoundedBoxGeometry(70, 14, 150, 2, 6), shellShade, -110, -150, 0, model);
    add(new RoundedBoxGeometry(70, 14, 150, 2, 6), shellShade, 110, -150, 0, model);

    const baseRotY = dir === 'rtl' ? 0.42 : -0.42;
    pc.rotation.set(0.05, baseRotY, 0);

    // ---- sizing ----
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const half = Math.max(340 / 2, 420 / 2 / camera.aspect);
      camera.position.set(0, 10, half / Math.tan((camera.fov * Math.PI) / 360) + 70);
      camera.lookAt(0, -10, 0);
      camera.updateProjectionMatrix();
      requestRender();
    };

    // ---- render on demand ----
    let raf = 0;
    let visible = true;
    let start = -1;
    let typed = -1;
    let cursor = true;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const total = CODE.join('').length;

    const frame = (now: number) => {
      raf = 0;
      if (start < 0) start = now;
      const t = now - start;

      // rise from below the horizon
      const r = Math.min(1, t / RISE_MS);
      const e = easeOutBack(r);
      model.position.y = (1 - e) * -420;
      model.rotation.x = (1 - r) * 0.35;

      // typing, then a short cursor blink
      const tt = t - RISE_MS * 0.8;
      const nextTyped = tt <= 0 ? 0 : Math.min(total, Math.floor((tt / TYPE_MS) * total));
      const blinking = tt > TYPE_MS && tt < TYPE_MS + BLINK_MS;
      const nextCursor = tt <= TYPE_MS ? true : blinking ? Math.floor(tt / 480) % 2 === 0 : true;
      if (nextTyped !== typed || nextCursor !== cursor) {
        typed = nextTyped;
        cursor = nextCursor;
        drawScreen(ctx, typed, cursor);
        tex.needsUpdate = true;
      }

      tilt.x += (tilt.tx - tilt.x) * 0.08;
      tilt.y += (tilt.ty - tilt.y) * 0.08;
      pc.rotation.x = 0.05 + tilt.x;
      pc.rotation.y = baseRotY + tilt.y;
      renderer.render(scene, camera);

      const settling = Math.abs(tilt.tx - tilt.x) > 0.0005 || Math.abs(tilt.ty - tilt.y) > 0.0005;
      const busy = r < 1 || tt < TYPE_MS + BLINK_MS;
      if (visible && (busy || settling)) raf = requestAnimationFrame(frame);
    };
    function requestRender() {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }

    const onPointer = (ev: PointerEvent) => {
      if (ev.pointerType === 'touch') return;
      const el = pointerTarget?.current ?? mount;
      const rect = el.getBoundingClientRect();
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((ev.clientY - rect.top) / rect.height) * 2 - 1;
      tilt.ty = Math.max(-1, Math.min(1, nx)) * 0.28;
      tilt.tx = Math.max(-1, Math.min(1, ny)) * 0.12;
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

    drawScreen(ctx, 0, true);
    tex.needsUpdate = true;
    resize();
    model.position.y = -420;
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
