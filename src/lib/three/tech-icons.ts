import * as THREE from 'three';

export type TechIconId =
  | 'laptop'
  | 'ai'
  | 'monitor'
  | 'cpu'
  | 'cloud'
  | 'mobile'
  | 'database'
  | 'server'
  | 'wifi';

const ICON_SIZE = 128;

function drawLaptop(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.strokeRect(28, 24, 72, 50);
  ctx.beginPath();
  ctx.moveTo(18, 82);
  ctx.lineTo(110, 82);
  ctx.lineTo(100, 96);
  ctx.lineTo(28, 96);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(34, 30, 60, 38);
  ctx.globalAlpha = 1;
}

function drawAI(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.fillStyle = c;
  ctx.lineWidth = 4;
  const cx = 64;
  const cy = 58;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * 28;
    const y = cy + Math.sin(a) * 28;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
    if (i > 0) {
      const pa = ((i - 1) / 6) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(pa) * 28, cy + Math.sin(pa) * 28);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(-Math.PI / 2) * 28, cy + Math.sin(-Math.PI / 2) * 28);
  ctx.lineTo(cx + Math.cos((5 / 6) * Math.PI * 2 - Math.PI / 2) * 28, cy + Math.sin((5 / 6) * Math.PI * 2 - Math.PI / 2) * 28);
  ctx.stroke();
  ctx.font = 'bold 22px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('AI', cx, cy + 8);
}

function drawMonitor(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.lineWidth = 5;
  ctx.strokeRect(22, 22, 84, 54);
  ctx.beginPath();
  ctx.moveTo(64, 76);
  ctx.lineTo(64, 92);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(44, 92);
  ctx.lineTo(84, 92);
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.globalAlpha = 0.2;
  ctx.fillRect(28, 28, 72, 42);
  ctx.globalAlpha = 1;
}

function drawCpu(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.fillStyle = c;
  ctx.lineWidth = 4;
  ctx.strokeRect(38, 38, 52, 52);
  for (let i = 0; i < 4; i++) {
    const o = 38 + i * 14;
    ctx.fillRect(o, 28, 8, 10);
    ctx.fillRect(o, 90, 8, 10);
    ctx.fillRect(28, o, 10, 8);
    ctx.fillRect(90, o, 10, 8);
  }
  ctx.globalAlpha = 0.3;
  ctx.fillRect(46, 46, 36, 36);
  ctx.globalAlpha = 1;
}

function drawCloud(ctx: CanvasRenderingContext2D, c: string) {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(48, 58, 18, 0, Math.PI * 2);
  ctx.arc(68, 52, 22, 0, Math.PI * 2);
  ctx.arc(88, 58, 16, 0, Math.PI * 2);
  ctx.arc(72, 68, 20, 0, Math.PI, true);
  ctx.arc(48, 68, 16, 0, Math.PI, true);
  ctx.closePath();
  ctx.fill();
}

function drawMobile(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.lineWidth = 5;
  ctx.strokeRect(46, 18, 36, 92);
  ctx.fillStyle = c;
  ctx.globalAlpha = 0.2;
  ctx.fillRect(52, 28, 24, 68);
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(64, 104, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawDatabase(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const y = 30 + i * 24;
    ctx.beginPath();
    ctx.ellipse(64, y, 36, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (i < 2) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(28, y + 24);
      ctx.lineTo(100, y + 24);
      ctx.lineTo(100, y);
      ctx.stroke();
    }
  }
}

function drawServer(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.fillStyle = c;
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const y = 26 + i * 28;
    ctx.strokeRect(30, y, 68, 22);
    ctx.globalAlpha = 0.35;
    ctx.fillRect(36, y + 6, 40, 10);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(92, y + 11, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWifi(ctx: CanvasRenderingContext2D, c: string) {
  ctx.strokeStyle = c;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const cx = 64;
  const cy = 78;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, 16 + i * 16, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fillStyle = c;
  ctx.fill();
}

const DRAWERS: Record<TechIconId, (ctx: CanvasRenderingContext2D, color: string) => void> = {
  laptop: drawLaptop,
  ai: drawAI,
  monitor: drawMonitor,
  cpu: drawCpu,
  cloud: drawCloud,
  mobile: drawMobile,
  database: drawDatabase,
  server: drawServer,
  wifi: drawWifi,
};

export const FLOATING_TECH_ICONS: { id: TechIconId; color: string }[] = [
  { id: 'laptop', color: '#802392' },
  { id: 'ai', color: '#00C9A7' },
  { id: 'cloud', color: '#802392' },
  { id: 'mobile', color: '#E85D2F' },
  { id: 'cpu', color: '#00C9A7' },
  { id: 'monitor', color: '#802392' },
  { id: 'database', color: '#00C9A7' },
  { id: 'server', color: '#E85D2F' },
  { id: 'wifi', color: '#802392' },
];

export function createTechIconSprite(id: TechIconId, color: string, scale = 1.6): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = ICON_SIZE;
  canvas.height = ICON_SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, ICON_SIZE, ICON_SIZE);
  DRAWERS[id](ctx, color);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
  });
  const sprite = new THREE.Sprite(material);
  const s = scale * 0.55;
  sprite.scale.set(s, s, 1);
  sprite.userData.dispose = () => {
    texture.dispose();
    material.dispose();
  };
  return sprite;
}

/** Simple 3D wireframe laptop for scene center */
export function createLaptopMesh(color: THREE.Color): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity: 0.7,
  });

  const screen = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.08), mat);
  screen.position.set(0, 0.9, -0.2);
  screen.rotation.x = -0.25;
  group.add(screen);

  const base = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 1.6), mat.clone());
  base.position.set(0, 0, 0.3);
  group.add(base);

  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.04, 1.2), mat.clone());
  keyboard.position.set(0, 0.08, 0.25);
  group.add(keyboard);

  return group;
}

export function createLineNetwork(
  points: THREE.Vector3[],
  pairs: [number, number][],
  color: THREE.Color,
): THREE.LineSegments {
  const verts: number[] = [];
  for (const [a, b] of pairs) {
    verts.push(points[a].x, points[a].y, points[a].z, points[b].x, points[b].y, points[b].z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.LineSegments(geo, mat);
}
