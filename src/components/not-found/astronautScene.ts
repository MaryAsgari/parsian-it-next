/**
 * The 404 page's astronaut robot, drawn with three.js. Loaded on demand by AstronautStage,
 * so three.js never delays the text and links of the page.
 */
import * as THREE from 'three';

export interface AstronautOptions {
  /** «۴۰۴» in the page's digits, shown on the visor */
  code: string;
  /** warning under the code on the visor */
  oxygen: string;
  /** CSS font-family for the text drawn on the visor */
  fontFamily: string;
  maxPixelRatio: number;
  onReady: () => void;
}

/** The design's colours were tuned as linear values; keep them that way so the materials look the same. */
const lin = (hex: number) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);

const BRAND = 0x802392;
const ORCHID = 0xb24bd0;
const TEAL = 0x2dd4bf;
const VISOR_FACE_SECONDS = 5;
const VISOR_CODE_SECONDS = 2.6;

function canvas2d(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available');
  return { canvas, ctx };
}

function roundRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Rounded box with bevelled edges */
function slab(w: number, h: number, depth: number, r: number, bevel: number, material: THREE.Material) {
  const g = new THREE.ExtrudeGeometry(roundRectShape(w, h, r), {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 12,
  });
  g.center();
  return new THREE.Mesh(g, material);
}

/** Flat rounded panel with 0..1 UVs, for a canvas texture */
function flatPanel(w: number, h: number, r: number, material: THREE.Material) {
  const g = new THREE.ShapeGeometry(roundRectShape(w, h, r));
  const { uv, position } = g.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return new THREE.Mesh(g, material);
}

function fillRoundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
  c.fill();
}

/** Studio light panels, baked into the reflection map of the chrome and the helmet */
function buildEnvironment(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: lin(0x14122a), side: THREE.BackSide })));
  const panel = (color: number, x: number, y: number, z: number, w: number, h: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: lin(color), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  panel(0xffffff, 0, 9, 4, 14, 4);
  panel(0xffffff, -4, 3, 10, 6, 3);
  panel(0xfff3e6, 9, 6, 6, 3, 6);
  panel(ORCHID, -12, 2, 2, 6, 10);
  panel(TEAL, 12, -2, 3, 4, 8);
  panel(0xffffff, 6, 4, -10, 8, 5);
  panel(BRAND, 0, -10, 0, 16, 4);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.04);
  pmrem.dispose();
  disposeTree(env);
  return target;
}

function disposeTree(root: THREE.Object3D) {
  root.traverse((o) => {
    const { geometry, material } = o as THREE.Mesh;
    geometry?.dispose();
    for (const m of Array.isArray(material) ? material : material ? [material] : []) {
      for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose();
      m.dispose();
    }
  });
}

/** Starts the scene on the given canvas and returns its cleanup. Throws when WebGL is not available. */
export function startAstronaut(canvas: HTMLCanvasElement, options: AstronautOptions): () => void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, options.maxPixelRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.12, 13.7);
  const envTarget = buildEnvironment(renderer);
  scene.environment = envTarget.texture;

  scene.add(new THREE.HemisphereLight(lin(0xe8e2ff), lin(0x2a1440), 0.55 * Math.PI));
  const key = new THREE.DirectionalLight(0xffffff, 1.5 * Math.PI);
  key.position.set(4, 6, 8);
  const rim = new THREE.PointLight(lin(ORCHID), 7.7, 0, 0);
  rim.position.set(-6, 2, -4);
  const fill = new THREE.PointLight(lin(TEAL), 2.4, 0, 0);
  fill.position.set(5, -4, 5);
  scene.add(key, rim, fill);

  // ---------- materials ----------
  const weave = canvas2d(256, 256);
  const px = weave.ctx.createImageData(256, 256);
  for (let i = 0; i < px.data.length; i += 4) {
    const p = i / 4;
    const x = p % 256;
    const y = p >> 8;
    const v = 128 + (Math.random() - 0.5) * 60 + ((x % 4 < 2) !== (y % 4 < 2) ? 14 : -14);
    px.data[i] = px.data[i + 1] = px.data[i + 2] = v;
    px.data[i + 3] = 255;
  }
  weave.ctx.putImageData(px, 0, 0);
  const fabricBump = new THREE.CanvasTexture(weave.canvas);
  fabricBump.wrapS = fabricBump.wrapT = THREE.RepeatWrapping;
  fabricBump.repeat.set(3, 3);

  const suit = new THREE.MeshPhysicalMaterial({ color: lin(0xeeecf3), roughness: 0.78, bumpMap: fabricBump, bumpScale: 0.6 });
  const shell = new THREE.MeshPhysicalMaterial({ color: lin(0xf6f5fa), roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  const purple = new THREE.MeshPhysicalMaterial({ color: lin(BRAND), roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.12 });
  const dark = new THREE.MeshStandardMaterial({ color: lin(0x1b1a2e), roughness: 0.55 });
  const metal = new THREE.MeshStandardMaterial({ color: lin(0xd8d6e2), metalness: 1, roughness: 0.2 });
  const seamGrey = new THREE.MeshStandardMaterial({ color: lin(0x9a96ad), roughness: 0.5 });
  const lamp = (color: number) => new THREE.MeshBasicMaterial({ color: lin(color), toneMapped: false });

  // ---------- screens drawn on canvas: visor face and chest gauge ----------
  const visor = canvas2d(512, 320);
  const visorTex = new THREE.CanvasTexture(visor.canvas);
  visorTex.colorSpace = THREE.SRGBColorSpace;
  let mode: 'face' | 'code' = 'face';
  let modeTime = 0;
  let look = 0;
  let blink = false;
  let surprise = 0;

  const drawVisor = (t: number) => {
    const c = visor.ctx;
    const bg = c.createRadialGradient(256, 150, 20, 256, 160, 320);
    bg.addColorStop(0, '#1e1940');
    bg.addColorStop(1, '#05040c');
    c.fillStyle = bg;
    c.fillRect(0, 0, 512, 320);
    c.save();
    c.shadowBlur = 30;
    if (mode === 'face') {
      const ox = look * 22;
      const eyeH = blink ? 10 : surprise > 0 ? 96 : 78;
      const eyeW = surprise > 0 ? 70 : 58;
      const r = Math.min(eyeW / 2.4, eyeH / 2);
      c.shadowColor = '#2dd4bf';
      c.fillStyle = '#dffcf7';
      fillRoundRect(c, 175 - eyeW / 2 + ox, 150 - eyeH / 2, eyeW, eyeH, r);
      fillRoundRect(c, 337 - eyeW / 2 + ox, 150 - eyeH / 2, eyeW, eyeH, r);
      // worried brows
      c.strokeStyle = '#dffcf7';
      c.lineWidth = 9;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(140 + ox, 92);
      c.lineTo(200 + ox, 80);
      c.moveTo(372 + ox, 92);
      c.lineTo(312 + ox, 80);
      c.stroke();
      // wobbly mouth
      c.shadowColor = '#b24bd0';
      c.strokeStyle = '#efb5fb';
      c.lineWidth = 8;
      c.beginPath();
      for (let i = 0; i <= 40; i++) c.lineTo(216 + i * 2 + ox, 238 + Math.sin(i * 0.6 + t * 8) * 4);
      c.stroke();
    } else {
      const jitter = Math.random() < 0.15 ? (Math.random() - 0.5) * 14 : 0;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.shadowColor = '#b24bd0';
      c.fillStyle = '#f6dcfc';
      c.font = `900 150px ${options.fontFamily}`;
      c.fillText(options.code, 256 + jitter, 150);
      c.shadowBlur = 0;
      c.fillStyle = '#2dd4bf';
      c.font = `700 28px ${options.fontFamily}`;
      c.fillText(options.oxygen, 256, 262);
    }
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.03)';
    for (let y = (t * 40) % 4; y < 320; y += 4) c.fillRect(0, y, 512, 1.4);
    visorTex.needsUpdate = true;
  };

  const gauge = canvas2d(256, 128);
  const gaugeTex = new THREE.CanvasTexture(gauge.canvas);
  gaugeTex.colorSpace = THREE.SRGBColorSpace;
  const drawGauge = (t: number) => {
    const c = gauge.ctx;
    const alarm = Math.floor(t * 2.5) % 2 === 0 ? '#ff4d6d' : '#5a1626';
    c.fillStyle = '#0b0a18';
    c.fillRect(0, 0, 256, 128);
    c.font = "800 34px 'Plus Jakarta Sans', sans-serif";
    c.textBaseline = 'middle';
    c.fillStyle = '#cfcbe0';
    c.fillText('O₂', 18, 40);
    c.fillStyle = alarm;
    c.beginPath();
    c.arc(226, 40, 12, 0, Math.PI * 2);
    c.fill();
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i === 0 ? alarm : '#2a2840';
      fillRoundRect(c, 18 + i * 28, 76, 22, 30, 5);
    }
    gaugeTex.needsUpdate = true;
  };

  // ---------- glow sprites ----------
  const soft = canvas2d(128, 128);
  const falloff = soft.ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  falloff.addColorStop(0, 'rgba(255,255,255,1)');
  falloff.addColorStop(0.25, 'rgba(255,255,255,.45)');
  falloff.addColorStop(1, 'rgba(255,255,255,0)');
  soft.ctx.fillStyle = falloff;
  soft.ctx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(soft.canvas);
  const halo = (color: number, size: number, parent: THREE.Object3D, at: THREE.Vector3) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: lin(color), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false,
    }));
    s.scale.setScalar(size);
    s.position.copy(at);
    parent.add(s);
    return s;
  };

  // ---------- robot ----------
  const bot = new THREE.Group();
  scene.add(bot);
  const add = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const HALF_PI = Math.PI / 2;

  // helmet, with the screen set into the front and a tinted visor over it
  const head = new THREE.Group();
  head.position.y = 1.6;
  bot.add(head);
  const R = 1.25;
  const helmet = add(head, new THREE.SphereGeometry(R, 64, 48), shell);
  helmet.scale.set(1.04, 0.96, 1);
  const P0 = HALF_PI - 1;
  const PL = 2;
  const T0 = HALF_PI - 0.62;
  const TL = 1.18;
  add(head, new THREE.SphereGeometry(R * 1.005, 48, 32, P0, PL, T0, TL), new THREE.MeshBasicMaterial({ map: visorTex, toneMapped: false })).scale.copy(helmet.scale);
  add(
    head,
    new THREE.SphereGeometry(R * 1.03, 48, 32, P0 - 0.03, PL + 0.06, T0 - 0.03, TL + 0.06),
    new THREE.MeshPhysicalMaterial({ color: lin(0xc7a6e0), metalness: 1, roughness: 0.04, transparent: true, opacity: 0.42, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 2.2 }),
  ).scale.copy(helmet.scale);
  const rimPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 80; i++) {
    const a = (i / 80) * Math.PI * 2;
    const r = R * 1.04;
    const phi = HALF_PI + Math.cos(a) * (PL / 2 + 0.04);
    const theta = HALF_PI - Math.sin(a) * (TL / 2 + 0.04);
    rimPoints.push(new THREE.Vector3(-r * Math.cos(phi) * Math.sin(theta) * 1.04, r * Math.cos(theta) * 0.96, r * Math.sin(phi) * Math.sin(theta)));
  }
  add(head, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPoints, true), 120, 0.07, 12, true), purple);
  const seam = add(head, new THREE.TorusGeometry(R * 1.005, 0.018, 8, 96), seamGrey);
  seam.rotation.y = HALF_PI;
  seam.scale.set(1, 0.96, 1.04);
  for (const side of [-1, 1]) {
    add(head, new THREE.CylinderGeometry(0.32, 0.36, 0.34, 32), purple, side * 1.32, -0.05, -0.05).rotation.z = HALF_PI;
    add(head, new THREE.CylinderGeometry(0.17, 0.17, 0.06, 24), lamp(TEAL), side * 1.5, -0.05, -0.05).rotation.z = HALF_PI;
    halo(TEAL, 0.9, head, new THREE.Vector3(side * 1.56, -0.05, -0.05));
  }
  add(head, new THREE.CylinderGeometry(0.025, 0.03, 0.75, 10), metal, 0.55, 1.45, -0.35).rotation.z = -0.28;
  const tipMaterial = lamp(0xc56ae0);
  const tip = add(head, new THREE.SphereGeometry(0.09, 20, 14), tipMaterial, 0.65, 1.8, -0.35);
  const tipHalo = halo(ORCHID, 0.8, head, tip.position);

  // soft suit with the hard chest unit
  add(bot, new THREE.TorusGeometry(0.62, 0.13, 16, 48), purple, 0, 0.42).rotation.x = HALF_PI;
  add(bot, new THREE.SphereGeometry(1, 48, 32), suit, 0, -0.55).scale.set(1.05, 1, 0.8);
  for (let i = 0; i < 3; i++) {
    const fold = add(bot, new THREE.TorusGeometry(0.86 - i * 0.06, 0.05, 10, 48), suit, 0, -1.32 - i * 0.12);
    fold.rotation.x = HALF_PI;
    fold.scale.set(1, 0.78, 1);
  }
  const chestBox = slab(1.3, 0.82, 0.3, 0.16, 0.08, shell);
  chestBox.position.set(0, -0.38, 0.72);
  const chestScreen = slab(1, 0.5, 0.05, 0.08, 0.02, dark);
  chestScreen.position.set(0, -0.38, 0.99);
  const gaugePanel = flatPanel(0.92, 0.44, 0.06, new THREE.MeshBasicMaterial({ map: gaugeTex, toneMapped: false }));
  gaugePanel.position.set(0, -0.38, 1.07);
  bot.add(chestBox, chestScreen, gaugePanel);
  for (const [x, y] of [[-0.52, -0.02], [0.52, -0.02], [-0.52, -0.74], [0.52, -0.74]]) {
    add(bot, new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12), metal, x, y, 0.97).rotation.x = HALF_PI;
  }
  const strap = add(bot, new THREE.TorusGeometry(1, 0.06, 10, 64), purple, 0, -0.95);
  strap.rotation.x = HALF_PI;
  strap.scale.set(1.04, 0.8, 1);
  halo(TEAL, 0.45, bot, add(bot, new THREE.SphereGeometry(0.05, 16, 12), lamp(TEAL), 0.45, -0.95, 0.86).position);

  // life-support backpack
  const pack = slab(1.55, 1.7, 0.6, 0.22, 0.1, shell);
  pack.position.set(0, -0.45, -0.98);
  bot.add(pack);
  for (const x of [-0.42, 0.42]) {
    add(bot, new THREE.CylinderGeometry(0.22, 0.22, 1.4, 32), purple, x, -0.4, -1.42);
    for (const y of [-0.7, 0.7]) add(bot, new THREE.SphereGeometry(0.22, 24, 16), metal, x, -0.4 + y, -1.42).scale.y = 0.5;
    add(bot, new THREE.TorusGeometry(0.225, 0.025, 8, 32), metal, x, -0.25, -1.42).rotation.x = HALF_PI;
  }
  add(bot, new THREE.CylinderGeometry(0.1, 0.1, 0.25, 16), metal, 0.42, -1.05, -1.72).rotation.x = HALF_PI;

  // limbs with accordion joints
  const ribbed = (len: number, r: number, parent: THREE.Object3D) => {
    add(parent, new THREE.CylinderGeometry(r, r * 0.94, len, 28), suit, 0, -len / 2);
    for (let i = 1; i < 4; i++) add(parent, new THREE.TorusGeometry(r * 1.02, r * 0.14, 8, 28), suit, 0, -len * (i / 4)).rotation.x = HALF_PI;
  };
  const limb = (x: number, y: number, isLeg: boolean) => {
    const root = new THREE.Group();
    root.position.set(x, y, 0);
    bot.add(root);
    const r = isLeg ? 0.25 : 0.21;
    add(root, new THREE.SphereGeometry(r * 1.25, 28, 20), isLeg ? suit : shell);
    ribbed(0.55, r, root);
    const joint = new THREE.Group();
    joint.position.y = -0.6;
    root.add(joint);
    add(joint, new THREE.SphereGeometry(r * 1.05, 24, 16), suit);
    add(joint, new THREE.SphereGeometry(r * 0.75, 20, 14), shell, 0, 0, r * 0.75).scale.z = 0.5;
    ribbed(0.48, r * 0.95, joint);
    add(joint, new THREE.TorusGeometry(r * 1.05, 0.06, 10, 28), purple, 0, -0.5).rotation.x = HALF_PI;
    if (isLeg) {
      const boot = slab(0.5, 0.32, 0.7, 0.14, 0.08, shell);
      boot.position.set(0, -0.68, 0.1);
      const sole = slab(0.52, 0.08, 0.74, 0.06, 0.02, purple);
      sole.position.set(0, -0.86, 0.1);
      joint.add(boot, sole);
    } else {
      add(joint, new THREE.SphereGeometry(0.24, 24, 16), shell, 0, -0.68).scale.set(1, 1.15, 0.75);
      const thumb = add(joint, new THREE.SphereGeometry(0.1, 16, 12), shell, 0.2, -0.66, 0.08);
      thumb.scale.y = 1.6;
      thumb.rotation.z = -0.6;
    }
    return { root, joint };
  };
  const armL = limb(-1.18, -0.12, false);
  const armR = limb(1.18, -0.12, false);
  const legL = limb(-0.45, -1.5, true);
  const legR = limb(0.45, -1.5, true);

  // loose oxygen hose, leaking bubbles
  const hose = add(bot, new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: lin(0x2a2840), roughness: 0.45 }));
  const nozzle = new THREE.Group();
  bot.add(nozzle);
  add(nozzle, new THREE.CylinderGeometry(0.11, 0.15, 0.32, 16), metal).rotation.x = HALF_PI;
  add(nozzle, new THREE.TorusGeometry(0.13, 0.04, 8, 20), purple, 0, 0, 0.12);
  const hoseEnd = new THREE.Vector3();
  const hoseDir = new THREE.Vector3();
  const updateHose = (t: number) => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 7; i++) {
      const k = i / 7;
      points.push(new THREE.Vector3(
        0.42 + k * 1.4 + Math.sin(t * 1.2 + k * 4) * 0.35 * k,
        -1.05 - k * 1.5 + Math.cos(t * 0.9 + k * 3) * 0.3 * k,
        -1.75 - k * 0.6 + Math.sin(t * 0.8 + k * 5) * 0.45 * k,
      ));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    hose.geometry.dispose();
    hose.geometry = new THREE.TubeGeometry(curve, 48, 0.065, 10, false);
    curve.getPoint(1, hoseEnd);
    curve.getTangent(1, hoseDir);
    nozzle.position.copy(hoseEnd);
    nozzle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), hoseDir);
    bot.localToWorld(hoseEnd);
    hoseDir.transformDirection(bot.matrixWorld);
  };
  const leakMaterial = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  const leaks = Array.from({ length: 10 }, () => ({
    mesh: add(scene, new THREE.SphereGeometry(0.05 + Math.random() * 0.06, 14, 10), leakMaterial),
    // above 1 = waiting for its first turn at the nozzle; staggered so they leave one by one
    wait: Math.random(),
    life: -1,
    dir: new THREE.Vector3(),
  }));
  for (const l of leaks) l.mesh.visible = false;

  // chrome spheres drifting around the robot
  const chrome = new THREE.MeshPhysicalMaterial({ metalness: 1, roughness: 0.06, clearcoat: 1 });
  const purpleChrome = new THREE.MeshPhysicalMaterial({ color: lin(0xc98be0), metalness: 1, roughness: 0.12 });
  const spheres = Array.from({ length: 15 }, (_, i) => ({
    mesh: add(scene, new THREE.SphereGeometry(0.08 + Math.random() ** 2 * 0.55, 32, 24), i % 5 === 0 ? purpleChrome : chrome),
    angle: Math.random() * Math.PI * 2,
    distance: 3.3 + Math.random() * 1.1,
    y: (Math.random() - 0.5) * 5,
    z: (Math.random() - 0.5) * 3,
    speed: (0.07 + Math.random() * 0.13) * (Math.random() < 0.5 ? -1 : 1),
    phase: Math.random() * 6,
  }));

  // ---------- interaction: follows the pointer, drag to turn, click to startle ----------
  let pointerX = 0;
  let pointerY = 0;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let turn = 0;
  let spin = 0;
  const onMove = (e: PointerEvent) => {
    pointerX = e.clientX / window.innerWidth - 0.5;
    pointerY = e.clientY / window.innerHeight - 0.5;
    look = pointerX * 2;
    if (!dragging) return;
    velocity = (e.clientX - lastX) * 0.01;
    turn += velocity;
    lastX = e.clientX;
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    spin += 0.7;
    surprise = 1;
    mode = mode === 'face' ? 'code' : 'face';
    modeTime = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const onUp = () => { dragging = false; };
  window.addEventListener('pointermove', onMove, { passive: true });
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    bot.scale.setScalar(0.95 * Math.max(0.72, Math.min(1, w / 620)));
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  // ---------- frame loop, only while the stage is on screen ----------
  let raf = 0;
  let previous = 0;
  let t = 0;
  let screensAt = -1;
  let ready = false;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0;
    previous = now;
    t += dt;

    modeTime += dt;
    if (modeTime > (mode === 'face' ? VISOR_FACE_SECONDS : VISOR_CODE_SECONDS)) {
      mode = mode === 'face' ? 'code' : 'face';
      modeTime = 0;
    }
    blink = t > 1 && t % 3.6 < 0.12;
    surprise = Math.max(0, surprise - dt * 1.5);
    // the two screens refresh at 20 fps
    if (Math.floor(t * 20) !== screensAt) {
      screensAt = Math.floor(t * 20);
      drawVisor(t);
      drawGauge(t);
    }

    const damping = dt * 60;
    if (!dragging) {
      velocity *= 0.95 ** damping;
      turn += velocity * 0.2 * damping;
    }
    spin *= 0.96 ** damping;
    bot.position.set(Math.cos(t * 0.5) * 0.18, Math.sin(t * 0.8) * 0.28, 0);
    bot.rotation.set(
      0.06 + pointerY * 0.35 + Math.sin(t * 0.7) * 0.06,
      turn - 0.42 + pointerX * 0.6 + Math.sin(t * 0.4) * 0.15 + spin,
      Math.sin(t * 0.6) * 0.14 - 0.1 + spin * 0.3,
    );
    head.rotation.set(Math.sin(t * 0.9) * 0.05, 0, Math.sin(t * 1.1) * 0.06);
    armL.root.rotation.z = -2.2 + Math.sin(t * 1.7) * 0.35;
    armL.joint.rotation.z = -0.5 + Math.sin(t * 2.1) * 0.3;
    armR.root.rotation.set(Math.sin(t * 1.3) * 0.2, 0, 1.15 + Math.sin(t * 1.5 + 1) * 0.3);
    armR.joint.rotation.z = 0.6 + Math.sin(t * 1.9 + 1) * 0.35;
    legL.root.rotation.set(0.25 + Math.sin(t * 1.1) * 0.35, 0, -0.15);
    legL.joint.rotation.x = -0.4 + Math.sin(t * 1.3) * 0.25;
    legR.root.rotation.set(-0.2 + Math.sin(t * 1.1 + 2) * 0.35, 0, 0.15);
    legR.joint.rotation.x = -0.2 + Math.sin(t * 1.4 + 2) * 0.25;
    tipMaterial.color.setHSL(0.8, 0.65, 0.45 + Math.sin(t * 4) * 0.15, THREE.LinearSRGBColorSpace);
    tipHalo.material.opacity = 0.6 + Math.sin(t * 4) * 0.35;

    bot.updateMatrixWorld();
    updateHose(t);
    for (const l of leaks) {
      if (l.life < 0) {
        l.wait -= dt * 0.55;
        if (l.wait > 0) continue;
      } else l.life += dt * 0.55;
      if (l.life < 0 || l.life > 1) {
        l.life = 0;
        l.mesh.visible = true;
        l.mesh.position.copy(hoseEnd);
        l.dir.set((Math.random() - 0.5) * 0.5, Math.random() * 0.4, (Math.random() - 0.5) * 0.5).addScaledVector(hoseDir, 1.2);
      }
      l.mesh.position.addScaledVector(l.dir, dt);
      l.mesh.scale.setScalar(0.4 + l.life * 1.2);
    }
    for (const s of spheres) {
      const a = s.angle + t * s.speed;
      s.mesh.position.set(Math.cos(a) * s.distance, s.y + Math.sin(t * 0.7 + s.phase) * 0.3, s.z * 0.5 - 1.4 + Math.sin(a) * 1.6);
    }
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      options.onReady();
    }
  };
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !raf) {
      previous = 0;
      raf = requestAnimationFrame(frame);
    } else if (!entry.isIntersecting && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  visibility.observe(canvas);

  return () => {
    cancelAnimationFrame(raf);
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    disposeTree(scene);
    envTarget.dispose();
    renderer.dispose();
  };
}
