/*!
 * Jewelry Virtual Try-On v2.1.0 — Parsian IT
 * Photo-real 3D try-on: rings, bracelets and necklaces rendered with three.js (PBR metal,
 * faceted transmissive stones), wrapped around the finger / wrist / neck with occlusion,
 * contact shadows and sizing measured from the photo. Hand & pose detection run locally
 * in the browser (MediaPipe, shipped with the plugin) — photos never leave the device.
 */
import * as THREE from '../lib/three.module.min.js';
import { RoomEnvironment } from '../lib/RoomEnvironment.js';
import { MeshBVH, MeshBVHUniformStruct, BVHShaderGLSL } from '../lib/three-mesh-bvh.js';
import { GLTFLoader } from '../lib/GLTFLoader.js';

const ASSETS = new URL('../', import.meta.url).href;

/* ------------------------------------------------------------------ strings */
const I18N = {
  fa: {
    title: 'پرو مجازی جواهر', sub: 'جواهر را روی دست یا گردن خودتان ببینید',
    mannequin: 'مدل', myPhoto: 'عکس من', all: 'همه', ring: 'انگشتر', necklace: 'گردنبند', bracelet: 'دستبند',
    size: 'اندازه', rotate: 'چرخش', tilt: 'زاویهٔ سه‌بعدی', reset: 'تنظیم دوباره', compare: 'بدون جواهر', sparkle: 'درخشش',
    auto: 'تشخیص دوباره', save: 'ذخیرهٔ تصویر', change: 'تغییر عکس', pick: 'انتخاب عکس', camera: 'گرفتن عکس',
    emptyT: 'یک عکس از خودتان بدهید', emptyP: 'برای انگشتر و دستبند از پشت دست با انگشتان کمی باز، برای گردنبند از روبه‌رو با گردن باز. عکس از دستگاه شما خارج نمی‌شود.',
    dropHere: 'یا عکس را اینجا رها کنید', hintDrag: 'بکشید، با دو انگشت بزرگ و بچرخانید، یا روی محل موردنظر ضربه بزنید',
    detecting: 'در حال پیدا کردن دست و گردن…', found: 'اندازه گرفته شد و جواهر سر جایش نشست', notFound: 'دست یا گردن پیدا نشد؛ جواهر را با کشیدن جابه‌جا کنید',
    aiFail: 'تشخیص خودکار در دسترس نیست؛ جواهر را دستی جابه‌جا کنید', metal: 'فلز', addCart: 'افزودن به سبد', view: 'مشاهدهٔ محصول',
    gold: 'طلای زرد', rose: 'رزگلد', white: 'طلای سفید', finger: 'انگشت', fingers: { index: 'اشاره', middle: 'وسط', ring: 'حلقه', pinky: 'کوچک' },
    saveNote: 'روی موبایل، تصویر را لمس کنید و نگه دارید تا ذخیره شود.', download: 'دانلود', close: 'بستن', copied: 'تصویر کپی شد', copy: 'کپی تصویر',
    badImg: 'این فایل تصویر نیست', loading: 'در حال آماده‌سازی…', noGL: 'مرورگر شما WebGL را پشتیبانی نمی‌کند.',
    models: { 'hand-light': 'دست — روشن', 'hand-tan': 'دست — گندمی', neck: 'مدل', bust: 'نیم‌تنهٔ مخمل' },
    cadT: 'فایل سه‌بعدی محصول خودتان را امتحان کنید', cadP: 'فایل GLB یا glTF همان طرحی که جواهر با آن ساخته شده (Matrix، RhinoGold، JewelCAD، Blender). فلز و نگین خودکار تشخیص داده می‌شوند.',
    cadPick: 'انتخاب فایل GLB', cadBad: 'این فایل خوانده نشد؛ لطفاً خروجی GLB بدهید', cadBadge: 'مدل واقعی', cadLoading: 'در حال خواندن فایل سه‌بعدی…'
  },
  en: {
    title: 'Virtual Jewelry Try-On', sub: 'See the piece on your own hand or neckline',
    mannequin: 'Model', myPhoto: 'My photo', all: 'All', ring: 'Rings', necklace: 'Necklaces', bracelet: 'Bracelets',
    size: 'Size', rotate: 'Rotate', tilt: '3D angle', reset: 'Reset', compare: 'Hide jewelry', sparkle: 'Sparkle',
    auto: 'Detect again', save: 'Save image', change: 'Change photo', pick: 'Choose photo', camera: 'Take photo',
    emptyT: 'Add a photo of yourself', emptyP: 'For rings and bracelets: back of the hand, fingers slightly apart. For necklaces: a front photo with your neckline visible. The photo never leaves your device.',
    dropHere: 'or drop an image here', hintDrag: 'Drag to move, pinch to resize and rotate, or tap where it should go',
    detecting: 'Finding your hand and neckline…', found: 'Measured and placed', notFound: 'Couldn’t find a hand or neckline — drag the piece into place',
    aiFail: 'Auto-fit isn’t available here — drag the piece into place', metal: 'Metal', addCart: 'Add to cart', view: 'View product',
    gold: 'Yellow gold', rose: 'Rose gold', white: 'White gold', finger: 'Finger', fingers: { index: 'Index', middle: 'Middle', ring: 'Ring', pinky: 'Little' },
    saveNote: 'On mobile, press and hold the image to save it.', download: 'Download', close: 'Close', copied: 'Image copied', copy: 'Copy image',
    badImg: 'That file is not an image', loading: 'Preparing…', noGL: 'Your browser does not support WebGL.',
    models: { 'hand-light': 'Hand — light', 'hand-tan': 'Hand — tan', neck: 'Model', bust: 'Velvet bust' },
    cadT: 'Try your own product’s 3D file', cadP: 'The GLB / glTF of the design the piece was made from (Matrix, RhinoGold, JewelCAD, Blender). Metal and stones are detected automatically.',
    cadPick: 'Choose GLB file', cadBad: 'Couldn’t read that file — please export GLB', cadBadge: 'Real model', cadLoading: 'Reading the 3D file…'
  }
};

/* ------------------------------------------------------------------ model photos (864×1536) */
// Hand anchors measured once with the same detector used for customer photos (see calibrate.html).
const MODELS = {
  'hand-light': { file: 'models/hand-light.jpg', kind: 'hand', anchors: null },
  'hand-tan': { file: 'models/hand-tan.jpg', kind: 'hand', anchors: null },
  neck: { file: 'models/neck.jpg', kind: 'neck', anchors: { necklace: { x: 443, y: 318, w: 384, r: 0 } }, drop: 1 },
  bust: { file: 'models/bust.jpg', kind: 'neck', anchors: { necklace: { x: 437, y: 292, w: 322, r: 0 } }, drop: 1.05 }
};
MODELS['hand-light'].anchors = {"ring":{"index":{"x":566.3,"y":579.7,"w":105,"r":0.0625},"middle":{"x":452.1,"y":557.7,"w":126,"r":0.0063},"ring":{"x":335.5,"y":592.4,"w":106,"r":-0.0385},"pinky":{"x":214.9,"y":675.6,"w":93,"r":-0.1805}},"bracelet":{"x":392.9,"y":1163.5,"w":324,"r":0.1175}};
MODELS['hand-tan'].anchors = {"ring":{"index":{"x":523.5,"y":577.6,"w":119,"r":0.0236},"middle":{"x":414.0,"y":563.8,"w":101,"r":-0.0187},"ring":{"x":304.4,"y":599.5,"w":117,"r":-0.0433},"pinky":{"x":216.9,"y":673.9,"w":82,"r":-0.1789}},"bracelet":{"x":403.9,"y":1160.8,"w":286,"r":0.0528}};

/* ------------------------------------------------------------------ materials */
const METAL_RGB = { gold: [1.0, 0.74, 0.34], rose: [0.96, 0.62, 0.52], white: [0.86, 0.87, 0.89] };
const METAL_SWATCH = { gold: '#d9ad4a', rose: '#e0a592', white: '#d6dbe0' };
const DIAMOND = '#ffffff';
const matCache = new Map();
function metalMat(m, satin) {
  const k = 'm' + m + (satin ? 's' : ''); if (matCache.has(k)) return matCache.get(k);
  const c = new THREE.Color().setRGB(...METAL_RGB[m], THREE.LinearSRGBColorSpace);
  const mat = new THREE.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: satin ? 0.42 : 0.16, envMapIntensity: satin ? 1.15 : 1.5, clearcoat: satin ? 0 : 0.25, clearcoatRoughness: 0.08 });
  matCache.set(k, mat); return mat;
}
// High-contrast "light box" reflection map for stones: dark surround with bright strip lights and a little coloured fire.
// A plain CubeTexture (not PMREM) so every renderer (stage + thumbnails) can use it.
let GEM_ENV = null;
function gemEnv() {
  if (GEM_ENV) return GEM_ENV;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const faces = [];
  for (let f = 0; f < 6; f++) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#a9adb5'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 7; i++) { // dark facet streaks
      const cx = rnd() * 256, cy = rnd() * 256, w = 20 + rnd() * 60, h = 6 + rnd() * 16;
      x.save(); x.translate(cx, cy); x.rotate(rnd() * Math.PI); x.fillStyle = 'rgba(12,12,16,.9)'; x.filter = 'blur(3px)'; x.fillRect(-w, -h, w * 2, h * 2); x.restore();
    }
    x.filter = 'none';
    for (let i = 0; i < 10; i++) { // hot spots + a little fire
      const w = 10 + rnd() * 40, h = 6 + rnd() * 16, cx = rnd() * 256, cy = rnd() * 256, hue = rnd();
      const col = hue < 0.12 ? 'rgba(170,210,255,' : hue < 0.22 ? 'rgba(255,200,150,' : 'rgba(255,255,255,';
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h));
      g.addColorStop(0, col + '1)'); g.addColorStop(0.55, col + '.9)'); g.addColorStop(1, col + '0)');
      x.save(); x.translate(cx, cy); x.rotate(rnd() * Math.PI); x.translate(-cx, -cy); x.fillStyle = g; x.fillRect(cx - w, cy - h, w * 2, h * 2); x.restore();
    }
    if (f >= 4) { const g = x.createRadialGradient(128, 128, 0, 128, 128, 70); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
    faces.push(c);
  }
  GEM_ENV = new THREE.CubeTexture(faces); GEM_ENV.colorSpace = THREE.SRGBColorSpace; GEM_ENV.needsUpdate = true;
  return GEM_ENV;
}
function gemMat(hex, big) {
  const k = 'g' + hex + big; if (matCache.has(k)) return matCache.get(k);
  const col = new THREE.Color(hex), hsl = col.getHSL({}), white = hsl.s < 0.08;
  const mat = white
    ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0, envMap: gemEnv(), envMapIntensity: big ? 1.45 : 1.6, flatShading: true, iridescence: 0.3, iridescenceIOR: 1.9, clearcoat: 1, clearcoatRoughness: 0, emissive: 0x4a4f58 })
    : new THREE.MeshPhysicalMaterial({ color: col, metalness: 0.55, roughness: 0, envMap: gemEnv(), envMapIntensity: 2.6, flatShading: true, clearcoat: 1, clearcoatRoughness: 0, emissive: col.clone().multiplyScalar(0.22) });
  matCache.set(k, mat); return mat;
}

/* ------------------------------------------------------------------ geometry helpers */
const geoCache = new Map();
function cached(k, fn) { if (!geoCache.has(k)) geoCache.set(k, fn()); return geoCache.get(k); }
// round brilliant, table facing +Z, girdle radius 1, pavilion tip at z=-0.86
function brilliantGeo() {
  return cached('brilliant', () => {
    const p = [[0.001, -0.86], [0.55, -0.42], [1, -0.02], [1, 0.02], [0.84, 0.15], [0.56, 0.3], [0.001, 0.3]].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(p, 16, Math.PI / 16); g.rotateX(Math.PI / 2); return g.toNonIndexed();
  });
}
function emeraldGeo() {
  return cached('emerald', () => {
    const p = [[0.001, -0.5], [0.55, -0.28], [1, -0.02], [1, 0.03], [0.9, 0.11], [0.78, 0.18], [0.001, 0.18]].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(p, 8, Math.PI / 8); g.scale(0.74, 1, 1); g.rotateX(Math.PI / 2); return g.toNonIndexed();
  });
}
function gem(hex, r, big = true) { const m = new THREE.Mesh(brilliantGeo(), gemMat(hex, big)); m.scale.setScalar(r); if (big) m.userData.gemHex = hex; return m; }
function sparkleAt(group, x, y, z, size) { const o = new THREE.Object3D(); o.position.set(x, y, z); o.userData.sparkle = size; group.add(o); return o; }
// domed band profile revolved around Y
function bandGeo(inner, thick, width, seg = 160) {
  return cached(`band${inner}_${thick}_${width}`, () => {
    const pts = [];
    const N = 18;
    for (let i = 0; i <= N; i++) { const a = Math.PI * i / N; pts.push(new THREE.Vector2(inner + 0.02 + thick * Math.pow(Math.sin(a), 0.55), (width / 2) * Math.cos(a))); }
    for (let i = 1; i < 6; i++) { const t = i / 6; pts.push(new THREE.Vector2(inner + 0.02 * Math.sin(Math.PI * t), -width / 2 + width * t)); }
    pts.push(pts[0].clone());
    return new THREE.LatheGeometry(pts, seg);
  });
}
function instanced(geo, mat, mats) {
  const im = new THREE.InstancedMesh(geo, mat, mats.length);
  mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; return im;
}
const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
function mtx(pos, quat, sc) { return new THREE.Matrix4().compose(pos, quat, typeof sc === 'number' ? _s.set(sc, sc, sc) : sc); }
// orient +Z to a direction
function zTo(dir) { return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize()); }

/* ------------------------------------------------------------------ RINGS (finger radius = 1, finger along +Y, top = +Z) */
function buildRing(design, metal, stone) {
  const g = new THREE.Group(), M = metalMat(metal);
  const wide = design === 'band' ? 0.48 : design === 'eternity' ? 0.3 : 0.24;
  const thick = design === 'band' ? 0.2 : 0.16, top = 1 + thick;
  g.add(new THREE.Mesh(bandGeo(1, thick, wide), M));
  if (design === 'solitaire') {
    const gr = 0.4, zc = top + 0.34;
    const s = gem(stone, gr); s.position.z = zc; g.add(s);
    const pr = new THREE.CylinderGeometry(0.034, 0.042, 0.62, 10); pr.rotateX(Math.PI / 2);
    const tip = new THREE.SphereGeometry(0.05, 12, 8);
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2, x = Math.cos(a) * gr * 0.98, y = Math.sin(a) * gr * 0.98;
      const p = new THREE.Mesh(pr, M); p.position.set(x * 0.9, y * 0.9, zc - 0.2); p.lookAt(x * 1.05, y * 1.05, zc + 0.5); g.add(p);
      const t = new THREE.Mesh(tip, M); t.position.set(x * 0.96, y * 0.96, zc + 0.08); g.add(t);
    }
    const basket = new THREE.Mesh(new THREE.TorusGeometry(gr * 0.62, 0.03, 8, 40), M); basket.position.z = zc - 0.3; g.add(basket);
    sparkleAt(g, -0.1, 0.1, zc + 0.14, 0.9); sparkleAt(g, 0.14, -0.12, zc + 0.12, 0.5);
  } else if (design === 'halo') {
    const cr = 0.3, zc = top + 0.26;
    const s = gem(stone, cr); s.position.z = zc; g.add(s);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.42, 0.14, 48), M); disc.rotation.x = Math.PI / 2; disc.position.z = zc - 0.12; g.add(disc);
    const mats = [], n = 16;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; mats.push(mtx(_v.set(Math.cos(a) * 0.41, Math.sin(a) * 0.41, zc - 0.03), _q.identity(), 0.07)); }
    // shoulders pavé
    for (const sgn of [1, -1]) for (let k = 0; k < 5; k++) {
      const phi = sgn * (0.42 + k * 0.17), n2 = new THREE.Vector3(Math.sin(phi), 0, Math.cos(phi));
      mats.push(mtx(n2.clone().multiplyScalar(top + 0.005), zTo(n2), 0.055));
    }
    g.add(instanced(brilliantGeo(), gemMat(DIAMOND, false), mats));
    const pr = new THREE.SphereGeometry(0.045, 10, 8);
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; const p = new THREE.Mesh(pr, M); p.position.set(Math.cos(a) * cr * 0.95, Math.sin(a) * cr * 0.95, zc + 0.07); g.add(p); }
    sparkleAt(g, -0.08, 0.08, zc + 0.1, 0.8); sparkleAt(g, 0.3, 0.28, zc, 0.4);
  } else if (design === 'eternity') {
    const mats = [], n = 26;
    for (let i = 0; i < n; i++) {
      const phi = i / n * Math.PI * 2, n2 = new THREE.Vector3(Math.sin(phi), 0, Math.cos(phi));
      mats.push(mtx(n2.clone().multiplyScalar(top - 0.01), zTo(n2), 0.105));
    }
    g.add(instanced(brilliantGeo(), gemMat(stone, false), mats));
    sparkleAt(g, 0, 0, top + 0.06, 0.55); sparkleAt(g, 0.36, 0, top - 0.04, 0.35);
  } else {
    const groove = new THREE.Mesh(new THREE.TorusGeometry(top + 0.003, 0.008, 6, 160), metalMat(metal)); groove.rotation.x = Math.PI / 2; groove.position.y = 0.16;
    const g2 = groove.clone(); g2.position.y = -0.16; g.add(groove, g2);
  }
  g.userData.occluder = { type: 'cyl', rx: 1, rz: 1, y0: -4, y1: 5 };
  return g;
}

/* ------------------------------------------------------------------ BRACELETS (wrist half-width = 1, arm along +Y, top = +Z) */
function buildBracelet(design, metal, stone) {
  const g = new THREE.Group(), M = metalMat(metal);
  const RX = 1.07, RZ = 0.8;
  const P = (phi, k = 1) => new THREE.Vector3(Math.sin(phi) * RX * k, 0, Math.cos(phi) * RZ * k);
  const N = (phi) => new THREE.Vector3(Math.sin(phi) / RX, 0, Math.cos(phi) / RZ).normalize();
  const T = (phi) => new THREE.Vector3(Math.cos(phi) * RX, 0, -Math.sin(phi) * RZ).normalize();
  if (design === 'bangle') {
    const b = new THREE.Mesh(bandGeo(1, 0.1, 0.22, 200), M); b.scale.set(RX, 1, RZ); g.add(b);
    const mats = [];
    for (let i = -3; i <= 3; i++) { const phi = i * 0.085, n = N(phi); mats.push(mtx(P(phi, 1.105), zTo(n), 0.055)); }
    g.add(instanced(brilliantGeo(), gemMat(stone, false), mats));
    sparkleAt(g, 0, 0, RZ * 1.12, 0.5);
  } else if (design === 'tennis') {
    const n = 44, setG = new THREE.BoxGeometry(0.12, 0.13, 0.05), sm = [], gmz = [];
    for (let i = 0; i < n; i++) {
      const phi = i / n * Math.PI * 2, nn = N(phi), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(T(phi), new THREE.Vector3(0, 1, 0), nn));
      sm.push(mtx(P(phi, 1.0).addScaledVector(nn, 0.03), q, 1)); gmz.push(mtx(P(phi, 1.0).addScaledVector(nn, 0.07), q, 0.078));
    }
    g.add(instanced(setG, M, sm)); g.add(instanced(brilliantGeo(), gemMat(stone, false), gmz));
    sparkleAt(g, 0.02, 0, RZ + 0.1, 0.55); sparkleAt(g, -0.3, 0, RZ * 0.97, 0.35);
  } else { // charm chain
    const linkG = new THREE.TorusGeometry(0.05, 0.015, 8, 20); linkG.scale(1.45, 1, 1);
    const n = 64, mats = [];
    for (let i = 0; i < n; i++) {
      const phi = i / n * Math.PI * 2, t = T(phi), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), t);
      if (i % 2) q.premultiply(new THREE.Quaternion().setFromAxisAngle(t, Math.PI / 2));
      mats.push(mtx(P(phi), q, 1));
    }
    g.add(instanced(linkG, M, mats));
    const heart = new THREE.Shape(); const hs = 0.2;
    heart.moveTo(0, -hs); heart.bezierCurveTo(-hs * 1.3, -hs * 0.2, -hs * 1.1, hs * 0.9, -hs * 0.45, hs * 0.85); heart.bezierCurveTo(-hs * 0.15, hs * 0.82, 0, hs * 0.55, 0, hs * 0.45);
    heart.bezierCurveTo(0, hs * 0.55, hs * 0.15, hs * 0.82, hs * 0.45, hs * 0.85); heart.bezierCurveTo(hs * 1.1, hs * 0.9, hs * 1.3, -hs * 0.2, 0, -hs);
    const hg = new THREE.ExtrudeGeometry(heart, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 4, curveSegments: 24 }); hg.center();
    const h = new THREE.Mesh(hg, M); h.position.set(0, -0.3, RZ + 0.05); g.add(h);
    const s = gem(stone, 0.075); s.position.set(0, -0.29, RZ + 0.1); g.add(s);
    const jr = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20), M); jr.position.set(0, -0.08, RZ + 0.02); jr.rotation.y = Math.PI / 2; g.add(jr);
    sparkleAt(g, -0.02, -0.28, RZ + 0.14, 0.45);
  }
  g.userData.occluder = { type: 'cyl', rx: 0.98, rz: 0.72, y0: -6, y1: 3 };
  return g;
}

/* ------------------------------------------------------------------ NECKLACES (neck half-width = 1, up = +Y, front = +Z) */
function chainCurve(D, k = 1) {
  const pts = [];
  for (let d = 65; d <= 295; d += 15) { const th = d * Math.PI / 180; pts.push(new THREE.Vector3(Math.sin(th) * 0.95, 0.12 * (1 - Math.cos(th)) / 2 + 0.02, Math.cos(th) * 0.8)); }
  pts.push(new THREE.Vector3(-1.0, -0.1 * k, 0.5), new THREE.Vector3(-0.86, -0.45 * D, 0.95), new THREE.Vector3(-0.46, -0.85 * D, 1.16), new THREE.Vector3(0, -D, 1.22),
    new THREE.Vector3(0.46, -0.85 * D, 1.16), new THREE.Vector3(0.86, -0.45 * D, 0.95), new THREE.Vector3(1.0, -0.1 * k, 0.5));
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal');
}
function chainMesh(curve, M, link = 0.034, tube = 0.0085) {
  const len = curve.getLength(), n = Math.floor(len / (link * 1.55)), lg = new THREE.TorusGeometry(link / 2, tube, 6, 14); lg.scale(1.5, 1, 1);
  const mats = [];
  for (let i = 0; i < n; i++) {
    const u = i / n, p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), t);
    if (i % 2) q.premultiply(new THREE.Quaternion().setFromAxisAngle(t, Math.PI / 2));
    mats.push(mtx(p, q, 1));
  }
  const ch = instanced(lg, M, mats); ch.userData.chain = true; return ch;
}
function buildNecklace(design, metal, stone, drop = 1) {
  const g = new THREE.Group(), M = metalMat(metal);
  const bail = (y, z) => { const b = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 24), M); b.position.set(0, y, z); b.rotation.y = Math.PI / 2; g.add(b); };
  if (design === 'layered') {
    const D1 = 1.15 * drop, D2 = 2.05 * drop;
    g.add(chainMesh(chainCurve(D1), M, 0.03, 0.0075), chainMesh(chainCurve(D2, 1.5), M, 0.036, 0.009));
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), M); bead.position.set(0, -D1, 1.24); g.add(bead);
    bail(-D2 - 0.04, 1.24);
    const coinP = [[0.001, -0.025], [0.2, -0.025], [0.215, -0.012], [0.215, 0.012], [0.2, 0.025], [0.16, 0.018], [0.15, 0.024], [0.001, 0.024]].map(([x, y]) => new THREE.Vector2(x, y));
    const cg = new THREE.LatheGeometry(coinP, 64); cg.rotateX(Math.PI / 2);
    const coin = new THREE.Mesh(cg, metalMat(metal, true)); coin.position.set(0, -D2 - 0.28, 1.22); g.add(coin);
    const s = gem(stone, 0.06); s.position.set(0, -D2 - 0.28, 1.27); g.add(s);
    sparkleAt(g, -0.02, -D2 - 0.26, 1.3, 0.45); sparkleAt(g, 0.02, -D1 + 0.02, 1.3, 0.3);
  } else if (design === 'emerald') {
    const D = 1.5 * drop; g.add(chainMesh(chainCurve(D), M));
    bail(-D - 0.05, 1.22);
    const cy = -D - 0.38, cz = 1.2;
    const frame = new THREE.Shape(); const fw = 0.27, fh = 0.33, c = 0.07;
    frame.moveTo(-fw + c, -fh); frame.lineTo(fw - c, -fh); frame.lineTo(fw, -fh + c); frame.lineTo(fw, fh - c); frame.lineTo(fw - c, fh); frame.lineTo(-fw + c, fh); frame.lineTo(-fw, fh - c); frame.lineTo(-fw, -fh + c); frame.closePath();
    const fg = new THREE.ExtrudeGeometry(frame, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 }); fg.translate(0, 0, -0.08);
    const fr = new THREE.Mesh(fg, metalMat(metal, true)); fr.position.set(0, cy, cz); g.add(fr);
    const em = new THREE.Mesh(emeraldGeo(), gemMat(stone, true)); em.userData.gemHex = stone; em.userData.ior = 1.58; em.scale.set(0.22, 0.28, 0.28); em.position.set(0, cy, cz + 0.02); g.add(em);
    const mats = []; const per = 2 * (2 * (fw - 0.035) + 2 * (fh - 0.035)); const n = 22;
    for (let i = 0; i < n; i++) {
      let d = i / n * per, x, y; const W2 = 2 * (fw - 0.035), H2 = 2 * (fh - 0.035);
      if (d < W2) { x = -fw + 0.035 + d; y = fh - 0.035; } else if ((d -= W2) < H2) { x = fw - 0.035; y = fh - 0.035 - d; } else if ((d -= H2) < W2) { x = fw - 0.035 - d; y = -fh + 0.035; } else { d -= W2; x = -fw + 0.035; y = -fh + 0.035 + d; }
      mats.push(mtx(_v.set(x, cy + y, cz + 0.005), _q.identity(), 0.032));
    }
    g.add(instanced(brilliantGeo(), gemMat(DIAMOND, false), mats));
    sparkleAt(g, -0.06, cy + 0.12, cz + 0.08, 0.5); sparkleAt(g, fw - 0.04, cy + fh - 0.04, cz + 0.03, 0.35);
  } else if (design === 'custom') {
    g.add(chainMesh(chainCurve(1.45 * drop), M));
  } else { // pavé drop
    const D = 1.45 * drop; g.add(chainMesh(chainCurve(D), M));
    bail(-D - 0.05, 1.22);
    const sh = new THREE.Shape(); const H = 0.5, Wd = 0.17;
    sh.moveTo(0, 0); sh.bezierCurveTo(Wd * 0.6, -H * 0.25, Wd * 1.45, -H * 0.62, Wd, -H * 0.9); sh.bezierCurveTo(Wd * 0.6, -H * 1.08, -Wd * 0.6, -H * 1.08, -Wd, -H * 0.9); sh.bezierCurveTo(-Wd * 1.45, -H * 0.62, -Wd * 0.6, -H * 0.25, 0, 0);
    const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 4, curveSegments: 40 }); pg.translate(0, 0, -0.07);
    const top = -D - 0.1, z = 1.2;
    const p = new THREE.Mesh(pg, M); p.position.set(0, top, z); g.add(p);
    const inside = (x, y) => sh.getSpacedPoints(80) && pointInPoly(x, y, polyPts);
    const polyPts = sh.getSpacedPoints(90).map(v => [v.x * 0.82, v.y * 0.9 - 0.02]);
    const mats = [], st = 0.042;
    for (let y = -0.03; y > -H * 1.05; y -= st * 0.87) for (let x = -0.3 + ((Math.round(-y / (st * 0.87)) % 2) * st / 2); x < 0.3; x += st) if (inside(x, y)) mats.push(mtx(_v.set(x, top + y, z + 0.002), _q.identity(), st * 0.5));
    g.add(instanced(brilliantGeo(), gemMat(DIAMOND, false), mats));
    const c = gem(stone, 0.1); c.position.set(0, top - H * 0.68, z + 0.03); g.add(c);
    sparkleAt(g, -0.03, top - H * 0.66, z + 0.08, 0.6); sparkleAt(g, 0.06, top - 0.18, z + 0.02, 0.35); sparkleAt(g, -0.08, top - 0.38, z + 0.02, 0.3);
  }
  const pend = new THREE.Group(); g.children.filter(ch => !ch.userData.chain && !ch.userData.sparkle).forEach(ch => pend.attach(ch));
  g.children.filter(ch => ch.userData.sparkle).forEach(ch => pend.attach(ch));
  const pv = new THREE.Box3().setFromObject(pend), top = pv.max.y; pend.children.forEach(ch => { ch.position.y -= top; ch.position.z -= 1.22; }); pend.position.set(0, top, 1.22); pend.rotation.x = 0.14; g.add(pend);
  g.userData.occluder = { type: 'cyl', rx: 1, rz: 0.88, y0: -0.05, y1: 6 };
  return g;
}
function pointInPoly(x, y, poly) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) ins = !ins; }
  return ins;
}

const DESIGNS = { solitaire: 'ring', halo: 'ring', eternity: 'ring', band: 'ring', tennis: 'bracelet', bangle: 'bracelet', charm: 'bracelet', drop: 'necklace', emerald: 'necklace', layered: 'necklace' };
function buildPiece(item, metal, opt = {}) {
  const t = item.type;
  if (t === 'ring') return buildRing(item.design, metal, item.stone);
  if (t === 'bracelet') return buildBracelet(item.design, metal, item.stone);
  return buildNecklace(item.design, metal, item.stone, opt.drop || 1);
}
// 2D PNG products (fallback for shops that upload their own photo)
function buildImagePiece(item, tex) {
  const g = new THREE.Group(), img = tex.image, f = item.fit || {};
  const def = { ring: [0.5, 0.5, 0.5], bracelet: [0.5, 0.5, 0.85], necklace: [0.5, 0.06, 0.45] }[item.type];
  const ax = f.ax ?? def[0], ay = f.ay ?? def[1], fw = f.w ?? def[2];
  const k = 2 / (img.width * fw), w = img.width * k, h = img.height * k;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  m.position.set((0.5 - ax) * w, (ay - 0.5) * h, item.type === 'necklace' ? 1.3 : 1.25); g.add(m);
  return g;
}

/* ------------------------------------------------------------------ ray-traced stones */
// Light is refracted into the cut stone, bounced off its inner facets (BVH ray tracing on the GPU)
// and refracted out again, with per-channel dispersion ("fire") — the way a real brilliant works.
const DIAMOND_VS = `varying vec3 vWorldPosition;
void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorldPosition = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`;
const DIAMOND_FS = `precision highp isampler2D; precision highp usampler2D;
layout(location = 0) out highp vec4 jtoOut;
#define gl_FragColor jtoOut
${BVHShaderGLSL.common_functions}
${BVHShaderGLSL.bvh_struct_definitions}
${BVHShaderGLSL.bvh_ray_functions}
uniform samplerCube envMap; uniform BVH bvh; uniform float ior; uniform mat4 modelInv; uniform mat4 modelW;
uniform vec3 tint; uniform float aberration; uniform float boost;
varying vec3 vWorldPosition;
vec3 trace(vec3 ro, vec3 rd, vec3 n, float eta){
  vec3 dir = refract(rd, n, 1.0 / eta);
  vec3 o = (modelInv * vec4(ro, 1.0)).xyz;
  dir = normalize((modelInv * vec4(dir, 0.0)).xyz);
  o += dir * 0.003;
  for (int i = 0; i < 4; i++) {
    uvec4 fi = uvec4(0u); vec3 fn = vec3(0.0, 0.0, 1.0); vec3 bc = vec3(0.0); float side = 1.0; float dist = 0.0;
    if (!bvhIntersectFirstHit(bvh, o, dir, fi, fn, bc, side, dist)) break;
    vec3 hp = o + dir * max(dist - 0.001, 0.0);
    vec3 nn = dot(dir, fn) > 0.0 ? -fn : fn;
    vec3 t = refract(dir, nn, eta);
    if (dot(t, t) > 0.0) { dir = t; break; }
    dir = reflect(dir, nn); o = hp + dir * 0.003;
  }
  return normalize((modelW * vec4(dir, 0.0)).xyz);
}
void main(){
  vec3 rd = isOrthographic ? normalize(-vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])) : normalize(vWorldPosition - cameraPosition);
  vec3 n = normalize(cross(dFdx(vWorldPosition), dFdy(vWorldPosition)));
  if (dot(n, rd) > 0.0) n = -n;
  vec3 d = trace(vWorldPosition, rd, n, ior);
  vec3 off = normalize(cross(d, vec3(0.0, 1.0, 0.0)) + 1e-4) * aberration;
  vec3 col = vec3(texture(envMap, normalize(d - off)).r, texture(envMap, d).g, texture(envMap, normalize(d + off)).b);
  vec3 refl = texture(envMap, reflect(rd, n)).rgb;
  float f = 0.06 + 0.94 * pow(1.0 - max(dot(-rd, n), 0.0), 5.0);
  col = mix(col * tint, refl, f) * boost;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const bvhCache = new WeakMap();
let DIAMOND_BASE = null;
function diamondMaterial(geo, hex, ior) {
  let u = bvhCache.get(geo);
  if (!u) { const g = geo.clone(); u = new MeshBVHUniformStruct(); u.updateFrom(new MeshBVH(g, { maxLeafTris: 3 })); bvhCache.set(geo, u); }
  const col = new THREE.Color(hex), white = col.getHSL({}).s < 0.08;
  if (!DIAMOND_BASE) DIAMOND_BASE = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DIAMOND_VS, fragmentShader: DIAMOND_FS, uniforms: {} });
  const m = DIAMOND_BASE.clone();
  m.uniforms = {
    envMap: { value: gemEnv() }, bvh: { value: u }, ior: { value: ior || (white ? 2.42 : 1.77) }, modelInv: { value: new THREE.Matrix4() }, modelW: { value: new THREE.Matrix4() },
    tint: { value: white ? new THREE.Color(1, 1, 1) : col.clone().multiplyScalar(1.25) }, aberration: { value: white ? 0.06 : 0.02 }, boost: { value: white ? 1.28 : 1.15 }
  };
  return m;
}
let RAYTRACE = true;
function upgradeGems(root) {
  if (!RAYTRACE) return root;
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || !o.userData.gemHex) return;
    if ((o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 > 40000) return;
    try {
      const m = diamondMaterial(o.geometry, o.userData.gemHex, o.userData.ior);
      o.material = m;
      o.onBeforeRender = () => { m.uniforms.modelW.value.copy(o.matrixWorld); m.uniforms.modelInv.value.copy(o.matrixWorld).invert(); };
    } catch (e) { /* keep the reflective fallback */ }
  });
  return root;
}

/* ------------------------------------------------------------------ real products: jeweller's CAD (GLB / glTF) */
const gltf = new GLTFLoader();
const modelCache = new Map();
function loadModel(src) {
  if (src instanceof ArrayBuffer) { if (!modelCache.has(src)) modelCache.set(src, new Promise((ok, no) => gltf.parse(src, '', g => ok(g.scene), no))); return modelCache.get(src); }
  if (!modelCache.has(src)) { const p = new Promise((ok, no) => gltf.load(src, g => ok(g.scene), undefined, no)); modelCache.set(src, p); p.catch(() => modelCache.delete(src)); }
  return modelCache.get(src);
}
const GEM_RX = /diam|gem|stone|brill|ruby|emerald|sapph|topaz|amethyst|garnet|\bcz\b|zirc|crystal|jewel|نگین|الماس|یاقوت|زمرد|برلیان/i;
function partKind(o) {
  const n = [o.name, o.material && o.material.name, o.parent && o.parent.name].join(' ');
  if (/pearl|مروارید/i.test(n)) return 'pearl';
  if (GEM_RX.test(n)) return 'gem';
  const m = o.material || {};
  if (m.transmission > 0 || (m.transparent && m.opacity < 0.99)) return 'gem';
  return 'metal';
}
// Normalises any ring / bracelet CAD to finger (or wrist) radius = 1, finger along +Y, top (head) toward +Z.
// Pendants: front +Z, up +Y, scaled to their real size in mm.
function buildFromModel(scene, item, metal) {
  scene.updateMatrixWorld(true);
  const parts = [];
  scene.traverse(o => {
    if (!o.isMesh) return;
    const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
    const c = o.material && o.material.color ? o.material.color : null;
    parts.push({ g, kind: partKind(o), color: c ? '#' + c.getHexString() : null });
  });
  if (!parts.length) throw new Error('empty model');
  const box = new THREE.Box3(); parts.forEach(p => { p.g.computeBoundingBox(); box.union(p.g.boundingBox); });
  const size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
  let M;
  if (item.type === 'necklace') {
    const k = ((item.sizeMm || 22) / 55) / Math.max(size.y, 1e-6);
    M = new THREE.Matrix4().makeScale(k, k, k).multiply(new THREE.Matrix4().makeTranslation(-ctr.x, -box.max.y, -ctr.z));
  } else {
    const ext = [size.x, size.y, size.z], bmin = box.min.toArray(), bmax = box.max.toArray();
    const axis = ext.indexOf(Math.min(...ext)), oth = [0, 1, 2].filter(i => i !== axis);
    const [u, v] = ext[oth[0]] >= ext[oth[1]] ? [oth[1], oth[0]] : [oth[0], oth[1]];
    const pos = [];
    parts.forEach(p => { const a = p.g.attributes.position, st = Math.max(1, Math.floor(a.count / 6000)); for (let i = 0; i < a.count; i += st) pos.push([a.getX(i), a.getY(i), a.getZ(i)]); });
    const ro = ext[u] / 2, cu = (bmin[u] + bmax[u]) / 2, ca = (bmin[axis] + bmax[axis]) / 2;
    let cv = (bmin[v] + bmax[v]) / 2, sgn = 1;
    if (ext[v] > ext[u] * 1.04) {
      const c1 = bmin[v] + ro, c2 = bmax[v] - ro;
      const n1 = pos.filter(p => p[v] > c1 + ro * 1.02).length, n2 = pos.filter(p => p[v] < c2 - ro * 1.02).length;
      if (n1 >= n2) { cv = c1; sgn = 1; } else { cv = c2; sgn = -1; }
    }
    const rs = pos.map(p => Math.hypot(p[u] - cu, p[v] - cv)).sort((a, b) => a - b);
    const ri = rs[Math.floor(rs.length * 0.02)] || ro * 0.85;
    const k = 1.02 / ri;
    const e = i => new THREE.Vector3(i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0);
    const ex = e(u), ey = e(axis), ez = e(v).multiplyScalar(sgn);
    if (new THREE.Matrix4().makeBasis(ex, ey, ez).determinant() < 0) ex.negate();
    const R = new THREE.Matrix4().makeBasis(ex, ey, ez).transpose();
    const t = [0, 0, 0]; t[u] = -cu; t[axis] = -ca; t[v] = -cv;
    M = new THREE.Matrix4().makeScale(k, k, k).multiply(R).multiply(new THREE.Matrix4().makeTranslation(t[0], t[1], t[2]));
    if (item.type === 'bracelet') M.premultiply(new THREE.Matrix4().makeScale(1.07, 1, 0.8));
  }
  const g = new THREE.Group();
  for (const p of parts) {
    p.g.applyMatrix4(M); if (!p.g.attributes.normal) p.g.computeVertexNormals();
    let mesh;
    if (p.kind === 'metal') mesh = new THREE.Mesh(p.g, metalMat(metal));
    else if (p.kind === 'pearl') mesh = new THREE.Mesh(p.g, new THREE.MeshPhysicalMaterial({ color: 0xf4efe6, roughness: 0.22, metalness: 0, sheen: 1, sheenColor: 0xffe8f0, clearcoat: 1, iridescence: 0.6, envMapIntensity: 1.4 }));
    else {
      const c = new THREE.Color(item.stone || p.color || DIAMOND), hex = (item.stone || (c.getHSL({}).s > 0.25 ? p.color : DIAMOND));
      mesh = new THREE.Mesh(p.g, gemMat(hex, true)); mesh.userData.gemHex = hex;
    }
    g.add(mesh);
  }
  return g;
}
async function makePiece(item, metal, opt = {}) {
  let g;
  if (item.model || item.modelBuffer) {
    const scene = await loadModel(item.modelBuffer || item.model);
    const body = buildFromModel(scene, item, metal);
    if (item.type === 'necklace') {
      g = buildNecklace('custom', metal, item.stone || DIAMOND, opt.drop || 1);
      const D = 1.45 * (opt.drop || 1), b = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 24), metalMat(metal));
      b.position.set(0, -D - 0.04, 1.22); b.rotation.y = Math.PI / 2; g.add(b);
      const pend = new THREE.Group(); pend.add(body); pend.position.set(0, -D - 0.08, 1.22); pend.rotation.x = 0.14; g.add(pend);
    } else {
      g = body;
      g.userData.occluder = item.type === 'ring' ? { type: 'cyl', rx: 1, rz: 1, y0: -4, y1: 5 } : { type: 'cyl', rx: 0.98, rz: 0.72, y0: -6, y1: 3 };
      sparkleAt(g, 0, 0, 1.4, 0.6);
    }
  } else g = buildPiece(item, metal, opt);
  return opt.raytrace === false || ((item.model || item.modelBuffer) && window.JTO_NO_RT_CAD) ? g : upgradeGems(g);
}

/* ------------------------------------------------------------------ demo catalogue */
const DEMO = [
  { id: 'd1', name: { fa: 'انگشتر سولیتر الماس', en: 'Diamond solitaire ring' }, price: { fa: '۴۸٬۵۰۰٬۰۰۰ تومان', en: '$2,400' }, design: 'solitaire', metal: 'white', stone: DIAMOND },
  { id: 'd11', name: { fa: 'انگشتر سه‌نگین — از فایل CAD', en: 'Three-stone ring — from CAD file' }, price: { fa: '۱۱۲٬۰۰۰٬۰۰۰ تومان', en: '$5,600' }, type: 'ring', model: ASSETS + 'samples/three-stone-ring.glb', metal: 'gold' },
  { id: 'd2', name: { fa: 'انگشتر یاقوت زرد هاله‌ای', en: 'Yellow sapphire halo ring' }, price: { fa: '۶۲٬۰۰۰٬۰۰۰ تومان', en: '$3,100' }, design: 'halo', metal: 'gold', stone: '#f5c400' },
  { id: 'd3', name: { fa: 'حلقهٔ ابدیت رزگلد', en: 'Rose gold eternity band' }, price: { fa: '۳۱٬۰۰۰٬۰۰۰ تومان', en: '$1,550' }, design: 'eternity', metal: 'rose', stone: DIAMOND },
  { id: 'd10', name: { fa: 'حلقهٔ طلای کلاسیک', en: 'Classic gold band' }, price: { fa: '۱۹٬۸۰۰٬۰۰۰ تومان', en: '$990' }, design: 'band', metal: 'gold', stone: DIAMOND },
  { id: 'd4', name: { fa: 'گردنبند قطره‌ای الماس', en: 'Pavé drop necklace' }, price: { fa: '۷۴٬۰۰۰٬۰۰۰ تومان', en: '$3,700' }, design: 'drop', metal: 'white', stone: DIAMOND },
  { id: 'd5', name: { fa: 'گردنبند زمرد کلاسیک', en: 'Emerald-cut pendant' }, price: { fa: '۸۹٬۰۰۰٬۰۰۰ تومان', en: '$4,450' }, design: 'emerald', metal: 'gold', stone: '#0f8a55' },
  { id: 'd6', name: { fa: 'گردنبند دولایهٔ سکه', en: 'Layered coin necklace' }, price: { fa: '۲۶٬۵۰۰٬۰۰۰ تومان', en: '$1,320' }, design: 'layered', metal: 'gold', stone: '#c0142b' },
  { id: 'd7', name: { fa: 'دستبند تنیسی الماس', en: 'Diamond tennis bracelet' }, price: { fa: '۹۵٬۰۰۰٬۰۰۰ تومان', en: '$4,750' }, design: 'tennis', metal: 'white', stone: DIAMOND },
  { id: 'd8', name: { fa: 'النگوی طلا با یاقوت', en: 'Ruby gold bangle' }, price: { fa: '۵۴٬۰۰۰٬۰۰۰ تومان', en: '$2,700' }, design: 'bangle', metal: 'gold', stone: '#b0102a' },
  { id: 'd9', name: { fa: 'دستبند زنجیری قلب', en: 'Heart charm chain' }, price: { fa: '۱۸٬۹۰۰٬۰۰۰ تومان', en: '$940' }, design: 'charm', metal: 'rose', stone: '#e8457c' }
];

/* ------------------------------------------------------------------ photo measuring */
function pixelReader(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height;
  return (px, py) => { px = Math.max(0, Math.min(W - 1, px | 0)); py = Math.max(0, Math.min(H - 1, py | 0)); const i = (py * W + px) * 4; return [d[i], d[i + 1], d[i + 2]]; };
}
// width of a finger / wrist across `perp` at point c, searched near the expected width `est`
function measureWidth(read, c, perp, est) {
  const half = [];
  const ref = [0, 0, 0]; let n = 0;
  for (let t = -est * 0.12; t <= est * 0.12; t += 1) { const p = read(c.x + perp.x * t, c.y + perp.y * t); ref[0] += p[0]; ref[1] += p[1]; ref[2] += p[2]; n++; }
  ref[0] /= n; ref[1] /= n; ref[2] /= n;
  for (const sg of [1, -1]) {
    const prof = [];
    for (let t = 0; t <= est * 0.95; t += 1) { let a = [0, 0, 0]; for (let o = -2; o <= 2; o++) { const p = read(c.x + perp.x * t * sg - perp.y * o, c.y + perp.y * t * sg + perp.x * o); a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; } prof.push(a.map(v => v / 5)); }
    let best = -1, bt = est * 0.5;
    for (let t = Math.round(est * 0.3); t < prof.length - 3; t++) {
      const g = Math.hypot(prof[t + 2][0] - prof[t - 2][0], prof[t + 2][1] - prof[t - 2][1], prof[t + 2][2] - prof[t - 2][2]);
      const far = Math.hypot(prof[t + 2][0] - ref[0], prof[t + 2][1] - ref[1], prof[t + 2][2] - ref[2]);
      const score = g + far * 0.35 - Math.abs(t - est * 0.5) * 0.15;
      if (score > best) { best = score; bt = t; }
    }
    half.push(bt);
  }
  const w = half[0] + half[1];
  return { w: Math.max(est * 0.7, Math.min(est * 1.25, w)), off: (half[0] - half[1]) / 2 };
}
function handAnchors(lm, img) {
  const W = img.width, H = img.height, read = pixelReader(img);
  const P = i => ({ x: lm[i].x * W, y: lm[i].y * H });
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const spacing = (dist(P(5), P(9)) + dist(P(9), P(13)) + dist(P(13), P(17))) / 3;
  const F = { index: [5, 6, 1.0], middle: [9, 10, 1.03], ring: [13, 14, 0.95], pinky: [17, 18, 0.82] };
  const ring = {};
  for (const k in F) {
    const [m, p, f] = F[k], a = P(m), b = P(p), L = dist(a, b), d = { x: (b.x - a.x) / L, y: (b.y - a.y) / L }, perp = { x: -d.y, y: d.x };
    const c = { x: a.x + (b.x - a.x) * 0.6, y: a.y + (b.y - a.y) * 0.6 };
    const mw = measureWidth(read, c, perp, spacing * 0.92 * f);
    ring[k] = { x: c.x + perp.x * mw.off, y: c.y + perp.y * mw.off, w: mw.w, r: Math.atan2(d.x, -d.y) };
  }
  const w0 = P(0), w9 = P(9), L = dist(w0, w9), d = { x: (w9.x - w0.x) / L, y: (w9.y - w0.y) / L }, perp = { x: -d.y, y: d.x };
  const c = { x: w0.x - d.x * L * 0.06, y: w0.y - d.y * L * 0.06 };
  const est = dist(P(5), P(17)) * 1.0;
  const mw = measureWidth(read, c, perp, est);
  return { ring, bracelet: { x: c.x + perp.x * mw.off, y: c.y + perp.y * mw.off, w: mw.w, r: Math.atan2(d.x, -d.y) } };
}
function poseAnchors(lm, img) {
  const W = img.width, H = img.height, P = i => ({ x: lm[i].x * W, y: lm[i].y * H });
  const l11 = P(11), l12 = P(12), m = { x: (P(9).x + P(10).x) / 2, y: (P(9).y + P(10).y) / 2 };
  const ms = { x: (l11.x + l12.x) / 2, y: (l11.y + l12.y) / 2 }, sw = Math.hypot(l11.x - l12.x, l11.y - l12.y);
  let r = Math.atan2(l11.y - l12.y, l11.x - l12.x); if (r > Math.PI / 2) r -= Math.PI; if (r < -Math.PI / 2) r += Math.PI;
  return { necklace: { x: ms.x + (m.x - ms.x) * 0.22, y: ms.y + (m.y - ms.y) * 0.22, w: sw * 0.42, r } };
}

/* ------------------------------------------------------------------ MediaPipe (local files) */
const MP = {};
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
function detector(kind, base) {
  if (MP[kind]) return MP[kind];
  const dir = base + 'mp/' + kind + '/';
  const pre = window.JTO_BEFORE_DETECT ? Promise.resolve(window.JTO_BEFORE_DETECT(kind, dir)) : Promise.resolve();
  MP[kind] = pre.then(() => loadScript(dir + kind + '.js')).then(async () => {
    const Cls = kind === 'hands' ? window.Hands : window.Pose;
    const d = new Cls({ locateFile: f => dir + f });
    d.setOptions(kind === 'hands' ? { maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: 0.4, selfieMode: false }
      : { modelComplexity: 0, smoothLandmarks: false, enableSegmentation: false, minDetectionConfidence: 0.4, selfieMode: false });
    let res = null; d.onResults(r => { res && res(r); });
    await d.initialize();
    return { run: img => new Promise((ok, no) => { res = ok; d.send({ image: img }).catch(no); setTimeout(() => no(new Error('timeout')), 20000); }) };
  });
  MP[kind].catch(() => { delete MP[kind]; });
  return MP[kind];
}
async function detectAnchors(img, type, base) {
  if (type === 'necklace') {
    const p = await detector('pose', base), r = await p.run(img);
    return r.poseLandmarks ? poseAnchors(r.poseLandmarks, img) : null;
  }
  const h = await detector('hands', base), r = await h.run(img);
  return r.multiHandLandmarks && r.multiHandLandmarks[0] ? handAnchors(r.multiHandLandmarks[0], img) : null;
}

/* ------------------------------------------------------------------ renderer */
const SHADOW_VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
const SHADOW_FS = `uniform sampler2D map; uniform vec2 px; uniform float k; varying vec2 vUv;
void main(){ float a=0.0; float w=0.0;
 for(int x=-3;x<=3;x++) for(int y=-3;y<=3;y++){ float g=exp(-float(x*x+y*y)/6.0); a+=texture2D(map,vUv+vec2(float(x),float(y))*px).a*g; w+=g; }
 gl_FragColor=vec4(0.08,0.05,0.03,(a/w)*k); }`;

function starTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,.8)'); g.addColorStop(0.3, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineCap = 'round';
  [[0, 3], [Math.PI / 2, 3], [Math.PI / 4, 1.4], [-Math.PI / 4, 1.4]].forEach(([a, w]) => { x.lineWidth = w; x.beginPath(); x.moveTo(64 - Math.cos(a) * 62, 64 - Math.sin(a) * 62); x.lineTo(64 + Math.cos(a) * 62, 64 + Math.sin(a) * 62); x.stroke(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
    r.setPixelRatio(window.JTO_PR || Math.min(2, window.devicePixelRatio || 1));
    RAYTRACE = RAYTRACE && r.capabilities.isWebGL2 && !(new URLSearchParams(location.search).has('noraytrace'));
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); RAYTRACE = false; this.lost = true; setTimeout(() => { if (this.lost && this.onLost) this.onLost(); }, 1200); });
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.onRayFail && this.onRayFail(); });
    r.debug.onShaderError = () => { if (RAYTRACE) { RAYTRACE = false; setTimeout(() => this.onRayFail && this.onRayFail(), 0); } };
    const pm = new THREE.PMREMGenerator(r);
    this.env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
    this.scene = new THREE.Scene(); this.scene.environment = this.env;
    const key = this.key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-0.4, 0.8, 1); this.scene.add(key);
    this.cam = new THREE.OrthographicCamera(0, 1, 0, -1, 1, 6000); this.cam.position.z = 3000;
    this.bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ toneMapped: false, depthWrite: false, depthTest: false }));
    this.bg.renderOrder = -10; this.bg.position.z = -2500; this.scene.add(this.bg);
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType });
    this.shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    this.sq = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: { map: { value: this.rt.texture }, px: { value: new THREE.Vector2() }, k: { value: 0.42 } }, vertexShader: SHADOW_VS, fragmentShader: SHADOW_FS,
      transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false, depthTest: false
    }));
    this.sq.renderOrder = -9; this.sq.position.z = -2400; this.scene.add(this.sq);
    this.holder = new THREE.Group(); this.tiltG = new THREE.Group(); this.holder.add(this.tiltG); this.scene.add(this.holder);
    this.occ = new THREE.Group(); this.tiltG.add(this.occ);
    this.star = starTexture(); this.sprites = []; this.piece = null;
    this.W = 1; this.H = 1;
  }
  setPhoto(img) {
    const W = img.width, H = img.height; this.W = W; this.H = H;
    const tex = new THREE.Texture(img); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
    if (this.bg.material.map) this.bg.material.map.dispose();
    this.bg.material.map = tex; this.bg.material.needsUpdate = true;
    this.bg.scale.set(W, H, 1); this.bg.position.set(W / 2, -H / 2, -2500);
    this.sq.scale.set(W, H, 1); this.sq.position.set(W / 2, -H / 2, -2400);
    Object.assign(this.cam, { left: 0, right: W, top: 0, bottom: -H }); this.cam.updateProjectionMatrix();
    this.r.setSize(W, H, false);
    try { // match the piece's exposure and light colour to the photo
      const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      const n = d.length / 4; r /= n * 255; g /= n * 255; b /= n * 255; const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b, mx = Math.max(r, g, b, 1e-3);
      this.r.toneMappingExposure = 1.05 * Math.min(1.15, Math.max(0.78, Math.pow(lum / 0.62, 0.35)));
      this.key.color.setRGB(0.6 + 0.4 * r / mx, 0.6 + 0.4 * g / mx, 0.6 + 0.4 * b / mx);
    } catch (e) { }
    const pr = this.r.getPixelRatio();
    this.rt.setSize(Math.round(W * pr / 3), Math.round(H * pr / 3));
    this.sq.material.uniforms.px.value.set(1 / this.rt.width, 1 / this.rt.height);
  }
  setPiece(group) {
    if (this.piece) this.tiltG.remove(this.piece);
    this.occ.clear(); this.sprites.forEach(s => s.parent && s.parent.remove(s)); this.sprites = [];
    this.piece = group; if (!group) return;
    this.tiltG.add(group);
    const o = group.userData.occluder;
    if (o) {
      const geo = new THREE.CylinderGeometry(1, 1, o.y1 - o.y0, 64, 1, false); geo.translate(0, (o.y1 + o.y0) / 2, 0);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false })); m.scale.set(o.rx, 1, o.rz); m.renderOrder = -5; this.occ.add(m);
    }
    group.traverse(n => {
      if (n.userData.sparkle) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.star, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
        sp.userData.size = n.userData.sparkle; sp.userData.ph = Math.random() * 6.28; n.add(sp); this.sprites.push(sp);
      }
    });
  }
  pose(p) { this.holder.position.set(p.x, -p.y, 0); this.holder.rotation.set(0, 0, -p.r); this.holder.scale.setScalar(p.s); this.tiltG.rotation.set(p.tilt || 0, 0, 0); }
  render(t, opt) {
    const show = opt.show && this.piece;
    this.holder.visible = !!show;
    const tw = opt.sparkle ? 1 : 0;
    this.sprites.forEach((s, i) => { const ph = Math.pow((Math.sin(t / 420 + s.userData.ph * 3 + i) + 1) / 2, 4); const sz = s.userData.size * (0.22 + 0.55 * ph) * tw; s.scale.setScalar(Math.max(1e-4, sz)); s.material.opacity = 0.25 + 0.75 * ph; s.visible = tw > 0; });
    if (show) {
      // soft contact shadow: render a silhouette offscreen, blur it under the piece
      const meshes = []; this.piece.traverse(n => { if (n.isMesh || n.isInstancedMesh) { meshes.push([n, n.material]); n.material = this.shadowMat; } });
      this.bg.visible = false; this.sq.visible = false; this.sprites.forEach(s => s.visible = false);
      const k = this.holder.scale.x, ox = this.cam.position.x, oy = this.cam.position.y;
      this.cam.position.x = ox - k * 0.06; this.cam.position.y = oy + k * 0.14;
      this.r.setRenderTarget(this.rt); this.r.setClearColor(0x000000, 0); this.r.clear(); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null);
      this.cam.position.x = ox; this.cam.position.y = oy;
      meshes.forEach(([n, m]) => n.material = m); this.bg.visible = true; this.sq.visible = true; this.sprites.forEach(s => s.visible = tw > 0);
    }
    this.sq.visible = !!show;
    this.r.render(this.scene, this.cam);
  }
}

/* ------------------------------------------------------------------ thumbnails */
let thumbR = null;
async function thumbnail(item) {
  if (item.thumb || item.image) return item.thumb || item.image;
  if (!thumbR) {
    const c = document.createElement('canvas'); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(320, 320, false); r.toneMapping = THREE.NeutralToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
    const env = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture;
    const sc = new THREE.Scene(); sc.environment = env; const l = new THREE.DirectionalLight(0xffffff, 1.2); l.position.set(-1, 2, 2); sc.add(l);
    thumbR = { r, sc, cam: new THREE.PerspectiveCamera(30, 1, 0.1, 100) };
  }
  const { r, sc, cam } = thumbR, g = await makePiece(item, item.metal, { raytrace: false }), box = new THREE.Box3();
  if (item.type === 'ring') g.rotation.set(-1.05, 0.5, 0.15);
  else if (item.type === 'bracelet') g.rotation.set(-0.95, 0.2, 0.05);
  sc.add(g); box.setFromObject(g); const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const d = Math.max(s.x, s.y) * 0.5 / Math.tan(15 * Math.PI / 180) * 1.12;
  cam.position.set(c.x, c.y, c.z + d + s.z / 2); cam.lookAt(c); r.setClearColor(0, 0); r.render(sc, cam);
  const url = r.domElement.toDataURL('image/png'); sc.remove(g); return url;
}

/* ------------------------------------------------------------------ widget */
const ICON = {
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v6m0 6v6M3 12h6m6 0h6M6 6l3 3m6 6 3 3M18 6l-3 3m-6 6-3 3"/></svg>',
  wand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 20 11-11m-2-2 4 4M17 3v3m-1.5-1.5h3M20 9v2m-1-1h2"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/></svg>',
  hand: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 34V14a3 3 0 0 1 6 0v16m0-18a3 3 0 0 1 6 0v18m0-16a3 3 0 0 1 6 0v18m0-12a3 3 0 0 1 6 0v18c0 9-6 16-15 16h-2c-6 0-9-3-12-8l-6-10a3 3 0 0 1 5-3l6 6"/><circle cx="31" cy="38" r="5" stroke-dasharray="3 2"/></svg>'
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const loadImg = (src, cors) => new Promise((ok, no) => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
function canvasFrom(img, max = 1600) {
  const k = Math.min(1, max / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const c = document.createElement('canvas'); c.width = Math.round((img.naturalWidth || img.width) * k); c.height = Math.round((img.naturalHeight || img.height) * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c;
}

export function mount(host, opts = {}) {
  if (typeof host === 'string') host = document.querySelector(host);
  if (!host) return null;
  const lang = I18N[opts.lang] ? opts.lang : 'fa', L = I18N[lang], base = opts.assets || ASSETS;
  const catalog = (opts.catalog && opts.catalog.length ? opts.catalog : DEMO).map(p => {
    const q = { ...p };
    q.name = typeof p.name === 'object' ? (p.name[lang] || p.name.fa || p.name.en) : p.name;
    q.price = typeof p.price === 'object' ? (p.price[lang] || p.price.fa || '') : (p.price || '');
    q.type = p.type || DESIGNS[p.design] || 'ring';
    if (!p.image && !p.model && DESIGNS[q.design] !== q.type) q.design = { ring: 'solitaire', bracelet: 'tennis', necklace: 'drop' }[q.type];
    q.metal = p.metal || 'gold'; q.stone = p.stone || ((p.model || p.modelBuffer) ? null : DIAMOND); q.id = String(p.id);
    return q;
  });
  const S = {
    src: opts.start === 'photo' ? 'photo' : 'model', model: { hand: opts.handModel || 'hand-light', neck: opts.neckModel || 'neck' },
    photo: null, photoAnch: {}, item: null, metal: 'gold', finger: 'ring', p: null, base: null, show: true, sparkle: opts.sparkle !== false, filter: 'all'
  };
  host.innerHTML = '';
  const W = document.createElement('div'); W.className = 'jto'; W.dir = lang === 'fa' ? 'rtl' : 'ltr'; W.lang = lang;
  if (opts.accent) W.style.setProperty('--jto-accent', opts.accent);
  const types = ['all', 'ring', 'necklace', 'bracelet'].filter(t => t === 'all' || catalog.some(p => p.type === t));
  W.innerHTML = `
  <div class="jto-head"><div><h2 class="jto-title">${esc(opts.title || L.title)}</h2><p class="jto-sub">${esc(opts.subtitle || L.sub)}</p></div></div>
  <div class="jto-main"><section>
    <div class="jto-seg" role="group"><button type="button" data-src="model">${L.mannequin}</button><button type="button" data-src="photo">${L.myPhoto}</button></div>
    <div class="jto-stage"><canvas tabindex="0" aria-label="${esc(L.hintDrag)}"></canvas>
      <div class="jto-empty" hidden>${ICON.hand}<strong>${L.emptyT}</strong><p>${L.emptyP}</p>
        <div class="jto-row" style="justify-content:center"><label class="jto-btn primary">${ICON.up}${L.pick}<input type="file" accept="image/*" class="jto-vh" data-file></label>
        <label class="jto-btn">${ICON.cam}${L.camera}<input type="file" accept="image/*" capture="environment" class="jto-vh" data-file></label></div><p>${L.dropHere}</p></div>
      <div class="jto-loading"><span>${L.loading}</span></div>
      <div class="jto-hint"><span>${L.hintDrag}</span></div><div class="jto-toast" role="status" aria-live="polite"><span></span></div></div>
    <div class="jto-tools">
      <div class="jto-chips" data-models></div>
      <div class="jto-chips" data-fingers hidden></div>
      <div class="jto-sliders">
        <div class="jto-sl"><label for="jtoS">${L.size} <output data-o="s">100%</output></label><input id="jtoS" type="range" min="60" max="160" value="100" data-k="s"></div>
        <div class="jto-sl"><label for="jtoR">${L.rotate} <output data-o="r">0°</output></label><input id="jtoR" type="range" min="-180" max="180" value="0" data-k="r"></div>
        <div class="jto-sl"><label for="jtoT">${L.tilt} <output data-o="t">0°</output></label><input id="jtoT" type="range" min="-45" max="45" value="0" data-k="t"></div>
      </div>
      <div class="jto-row">
        <button type="button" class="jto-btn" data-act="auto" hidden>${ICON.wand}${L.auto}</button>
        <label class="jto-btn" data-act="change" hidden>${ICON.up}${L.change}<input type="file" accept="image/*" class="jto-vh" data-file></label>
        <button type="button" class="jto-btn" data-act="reset">${ICON.reset}${L.reset}</button>
        <button type="button" class="jto-btn" data-act="hold">${ICON.eye}${L.compare}</button>
        <button type="button" class="jto-btn" data-act="sparkle" aria-pressed="${S.sparkle}">${ICON.star}${L.sparkle}</button>
        <button type="button" class="jto-btn primary" data-act="save">${ICON.save}${L.save}</button>
      </div>
    </div></section>
    <aside class="jto-side"><div class="jto-tabs" role="group">${types.map(t => `<button type="button" data-f="${t}">${L[t]}</button>`).join('')}</div>
      <div class="jto-grid"></div><div class="jto-sel"></div>
      ${opts.allowModelUpload ? `<div class="jto-cad"><b>${L.cadT}</b><p>${L.cadP}</p><div class="jto-row"><select data-cadtype aria-label="${esc(L.cadT)}"><option value="ring">${L.ring}</option><option value="necklace">${L.necklace}</option><option value="bracelet">${L.bracelet}</option></select><label class="jto-btn">${ICON.up}${L.cadPick}<input type="file" accept=".glb,.gltf,model/gltf-binary,model/gltf+json" class="jto-vh" data-cad></label></div></div>` : ''}
    </aside></div>
  ${opts.credit === false ? '' : `<div class="jto-credit">${esc(opts.credit || 'Virtual try-on by Parsian IT')}</div>`}
  <div class="jto-modal" hidden><div class="jto-modal-box" role="dialog" aria-modal="true"><img alt=""><p>${L.saveNote}</p><div class="jto-row">${opts.download === false ? '' : `<a class="jto-btn primary" data-dl download="try-on.jpg">${ICON.save}${L.download}</a>`}<button type="button" class="jto-btn" data-act="copy">${L.copy}</button><button type="button" class="jto-btn" data-act="close">${L.close}</button></div></div></div>`;
  host.appendChild(W);
  const $ = s => W.querySelector(s), $$ = s => [...W.querySelectorAll(s)];
  let cv = $('canvas'); const stageEl = $('.jto-stage');
  let stage;
  try { stage = new Stage(cv); } catch (e) { stageEl.innerHTML = `<p style="padding:24px">${L.noGL}</p>`; return null; }
  const hookStage = () => {
    stage.onRayFail = () => { if (S.item) select(S.item, S.metal, true); };
    stage.onLost = () => { // GPU gave up: start again on a fresh canvas with the lighter stone material
      try { stage.r.dispose(); } catch (e) { }
      const nc = cv.cloneNode(false); cv.replaceWith(nc); cv = nc;
      try { stage = new Stage(cv); hookStage(); bindCanvas(); if (S.item) select(S.item, S.metal, true); } catch (e) { }
    };
  };
  hookStage();
  let toastT;
  const toast = (m, ms) => { const t = $('.jto-toast'); t.firstChild.textContent = m; t.classList.add('on'); clearTimeout(toastT); if (ms !== 0) toastT = setTimeout(() => t.classList.remove('on'), ms || 3400); };
  const busy = on => $('.jto-loading').classList.toggle('on', !!on);

  /* images */
  const imgCache = {};
  const modelImg = id => imgCache[id] || (imgCache[id] = loadImg(base + MODELS[id].file).then(i => canvasFrom(i)));
  const texCache = {};
  const pieceFor = async (item, metal) => {
    if (item.image) {
      const k = item.image; if (!texCache[k]) texCache[k] = loadImg(item.image, true).then(i => { const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; });
      return buildImagePiece(item, await texCache[k]);
    }
    const drop = S.src === 'model' && item.type === 'necklace' ? (MODELS[S.model.neck].drop || 1) : 1;
    return makePiece(item, metal, { drop });
  };
  const kindOf = t => t === 'necklace' ? 'neck' : 'hand';
  let curImg = null;

  function anchor() {
    const t = S.item.type;
    let A = null;
    if (S.src === 'model') { const m = MODELS[S.model[kindOf(t)]]; A = m.anchors && m.anchors[t]; }
    else A = S.photoAnch[t];
    if (A && t === 'ring') A = A[S.finger] || A.ring;
    if (A) return A;
    const w = curImg.width, h = curImg.height, m = Math.min(w, h);
    return t === 'necklace' ? { x: w / 2, y: h * 0.38, w: m * 0.3, r: 0 } : t === 'bracelet' ? { x: w / 2, y: h * 0.75, w: m * 0.3, r: 0 } : { x: w / 2, y: h * 0.42, w: m * 0.075, r: 0 };
  }
  function place(keep) {
    const a = anchor(), tilt0 = S.item.type === 'ring' ? 0.2 : S.item.type === 'bracelet' ? 0.26 : 0;
    S.base = { x: a.x, y: a.y, s: a.w / 2, r: a.r, tilt: tilt0 };
    if (!keep || !S.p) S.p = { ...S.base };
    sync(); draw();
  }

  /* render loop */
  let raf = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(t) { if (!curImg) return; if (S.p) stage.pose(S.p); stage.render(window.JTO_TIME ?? (t || performance.now()), { show: S.show && !!S.p, sparkle: S.sparkle && !reduce }); }
  function loop(t) { raf = 0; draw(t); if (S.sparkle && !reduce && !document.hidden && W.isConnected) raf = requestAnimationFrame(loop); }
  const kick = () => { if (!raf && S.sparkle && !reduce && !window.JTO_REC) raf = requestAnimationFrame(loop); else draw(); };

  /* ui */
  function renderSeg() {
    $$('[data-src]').forEach(b => b.setAttribute('aria-pressed', b.dataset.src === S.src));
    const noPhoto = S.src === 'photo' && !S.photo;
    $('.jto-empty').hidden = !noPhoto; $('.jto-hint').hidden = noPhoto;
    $('[data-act=change]').hidden = !(S.src === 'photo' && S.photo);
    $('[data-act=auto]').hidden = !(opts.ai !== false && S.src === 'photo' && S.photo);
    const k = S.item ? kindOf(S.item.type) : 'hand';
    const ms = Object.keys(MODELS).filter(id => MODELS[id].kind === k);
    const mb = $('[data-models]'); mb.hidden = S.src !== 'model';
    mb.innerHTML = ms.map(id => `<button type="button" class="jto-chip" data-model="${id}" aria-pressed="${S.model[k] === id}">${L.models[id]}</button>`).join('');
    const fb = $('[data-fingers]'), isRing = S.item && S.item.type === 'ring' && !S.item.image;
    const hasF = isRing && (S.src === 'model' ? MODELS[S.model.hand].anchors : S.photoAnch.ring);
    fb.hidden = !hasF;
    fb.innerHTML = `<span class="jto-sub" style="align-self:center">${L.finger}:</span>` + ['index', 'middle', 'ring', 'pinky'].map(f => `<button type="button" class="jto-chip" data-finger="${f}" aria-pressed="${S.finger === f}">${L.fingers[f]}</button>`).join('');
  }
  const thumbs = {};
  function renderGrid() {
    $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === S.filter));
    const list = catalog.filter(p => S.filter === 'all' || p.type === S.filter);
    $('.jto-grid').innerHTML = list.map(p => `<button type="button" class="jto-card" data-id="${esc(p.id)}" aria-pressed="${!!(S.item && S.item.id === p.id)}"><span class="jto-thumb"><img alt="" data-th="${esc(p.id)}" ${thumbs[p.id] ? `src="${thumbs[p.id]}"` : ''}></span><b>${esc(p.name)}</b>${p.price ? `<small>${esc(p.price)}</small>` : ''}${(p.model || p.modelBuffer) ? `<em class="jto-badge">${L.cadBadge}</em>` : ''}</button>`).join('');
  }
  async function makeThumbs() {
    for (const p of catalog) {
      if (thumbs[p.id]) continue;
      await new Promise(r => setTimeout(r, 0));
      try { thumbs[p.id] = await thumbnail(p); } catch (e) { continue; }
      const im = W.querySelector(`[data-th="${CSS.escape(p.id)}"]`); if (im) im.src = thumbs[p.id];
    }
  }
  function renderSel() {
    const p = S.item, box = $('.jto-sel'); if (!p) { box.innerHTML = ''; return; }
    const metals = p.image ? [] : (p.metals || ['gold', 'rose', 'white']);
    box.innerHTML = `<h3>${esc(p.name)}</h3>${p.price ? `<div class="jto-price">${esc(p.price)}</div>` : ''}` +
      (metals.length ? `<div><div class="jto-sub" style="margin-bottom:6px">${L.metal}</div><div class="jto-chips">${metals.map(m => `<button type="button" class="jto-chip" data-metal="${m}" aria-pressed="${S.metal === m}"><i style="background:${METAL_SWATCH[m]}"></i>${L[m]}</button>`).join('')}</div></div>` : '') +
      ((p.cart || p.link) ? `<div class="jto-row">${p.cart ? `<a class="jto-btn primary" href="${esc(p.cart)}">${L.addCart}</a>` : ''}${p.link ? `<a class="jto-btn" href="${esc(p.link)}">${L.view}</a>` : ''}</div>` : '');
  }
  function sync() {
    if (!S.base || !S.p) return;
    const sv = Math.round(S.p.s / S.base.s * 100), rv = Math.round((((S.p.r - S.base.r) * 180 / Math.PI) % 360 + 540) % 360 - 180), tv = Math.round(S.p.tilt * 180 / Math.PI);
    $('[data-k=s]').value = sv; $('[data-o=s]').textContent = sv + '%';
    $('[data-k=r]').value = rv; $('[data-o=r]').textContent = rv + '°';
    $('[data-k=t]').value = tv; $('[data-o=t]').textContent = tv + '°';
  }

  /* actions */
  let selTok = 0;
  async function setBackground() {
    if (S.src === 'photo') { if (!S.photo) return false; curImg = S.photo; }
    else curImg = await modelImg(S.model[kindOf(S.item.type)]);
    stage.setPhoto(curImg); return true;
  }
  async function select(item, metal, keepPose) {
    const tok = ++selTok, prevType = S.item && S.item.type;
    S.item = item; S.metal = metal || (item.image ? 'gold' : item.metal);
    renderGrid(); renderSel(); renderSeg(); busy(true);
    try {
      const ok = await setBackground();
      const piece = await pieceFor(item, S.metal);
      if (tok !== selTok) return;
      stage.setPiece(piece);
      if (!ok) { busy(false); return; }
      place(keepPose && prevType === item.type);
      if (S.src === 'photo' && opts.ai !== false && !S.photoAnch[item.type] && !S.photoAnch['_' + item.type]) autoFit(true);
    } catch (e) { console.error('[jto]', e); if (tok === selTok) toast(item.model || item.modelBuffer ? L.cadBad : L.aiFail); } finally { if (tok === selTok) busy(false); }
    kick();
  }
  async function setSrc(src) { S.src = src; renderSeg(); if (S.item) await select(S.item, S.metal); }
  async function onFile(f) {
    if (!f) return;
    if (!/^image\//.test(f.type)) { toast(L.badImg); return; }
    const url = URL.createObjectURL(f);
    try { const img = await loadImg(url); S.photo = canvasFrom(img); } catch (e) { toast(L.badImg); return; } finally { URL.revokeObjectURL(url); }
    S.photoAnch = {}; S.src = 'photo'; renderSeg();
    await select(S.item, S.metal);
  }
  async function autoFit(silent) {
    if (!S.item || !S.photo) return;
    const type = S.item.type, photo = S.photo;
    toast(L.detecting, 0); busy(true);
    try {
      const a = await detectAnchors(photo, type, base);
      S.photoAnch['_' + type] = 1;
      if (photo !== S.photo) return;
      if (!a) { toast(L.notFound); return; }
      Object.assign(S.photoAnch, a);
      if (S.src === 'photo' && S.item.type === type) { renderSeg(); place(); kick(); }
      toast(L.found);
    } catch (e) { S.photoAnch['_' + type] = 1; toast(L.aiFail); } finally { busy(false); }
  }
  function exportImg() {
    draw(performance.now());
    const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d');
    x.drawImage(cv, 0, 0);
    if (opts.watermark) {
      const fs = Math.round(c.width / 34); x.font = `500 ${fs}px ${getComputedStyle(W).fontFamily || 'sans-serif'}`;
      x.fillStyle = 'rgba(255,255,255,.88)'; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 6; x.textAlign = 'center'; x.fillText(opts.watermark, c.width / 2, c.height - fs * 1.3);
    }
    const url = c.toDataURL('image/jpeg', 0.92), m = $('.jto-modal');
    m.querySelector('img').src = url; const dl = m.querySelector('[data-dl]'); if (dl) dl.href = url;
    m.hidden = false; m.querySelector('[data-act=close]').focus(); m._canvas = c;
  }

  /* events */
  W.addEventListener('click', e => {
    const t = e.target.closest('button,[data-act]'); if (!t || !W.contains(t)) return;
    const d = t.dataset;
    if (d.src) setSrc(d.src);
    else if (d.f) { S.filter = d.f; renderGrid(); }
    else if (d.id) { const it = catalog.find(p => p.id === d.id); if (it) select(it); }
    else if (d.metal) select(S.item, d.metal, true);
    else if (d.model) { S.model[kindOf(S.item.type)] = d.model; select(S.item, S.metal); }
    else if (d.finger) { S.finger = d.finger; renderSeg(); place(); }
    else if (d.act === 'reset') { if (S.base) { S.p = { ...S.base }; sync(); draw(); } }
    else if (d.act === 'sparkle') { S.sparkle = !S.sparkle; t.setAttribute('aria-pressed', S.sparkle); kick(); }
    else if (d.act === 'auto') { if (S.item) { delete S.photoAnch[S.item.type]; autoFit(false); } }
    else if (d.act === 'save') exportImg();
    else if (d.act === 'close') $('.jto-modal').hidden = true;
    else if (d.act === 'copy') { const c = $('.jto-modal')._canvas; try { c.toBlob(b => navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]).then(() => toast(L.copied), () => { })); } catch (er) { } }
  });
  $('.jto-modal').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });
  W.addEventListener('keydown', e => { if (e.key === 'Escape') $('.jto-modal').hidden = true; });
  $$('[data-file]').forEach(inp => inp.addEventListener('change', () => { onFile(inp.files[0]); inp.value = ''; }));
  ['dragenter', 'dragover'].forEach(ev => stageEl.addEventListener(ev, e => { e.preventDefault(); stageEl.classList.add('jto-drop'); }));
  ['dragleave', 'drop'].forEach(ev => stageEl.addEventListener(ev, e => { e.preventDefault(); stageEl.classList.remove('jto-drop'); }));
  stageEl.addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) onFile(f); });
  const hold = $('[data-act=hold]');
  const holdOn = e => { e.preventDefault(); S.show = false; hold.setAttribute('aria-pressed', 'true'); draw(); };
  const holdOff = () => { if (S.show) return; S.show = true; hold.setAttribute('aria-pressed', 'false'); kick(); };
  hold.addEventListener('pointerdown', holdOn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hold.addEventListener(ev, holdOff));
  hold.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') holdOn(e); }); hold.addEventListener('keyup', holdOff);
  $$('[data-k]').forEach(inp => inp.addEventListener('input', () => {
    if (!S.base || !S.p) return; const v = +inp.value;
    if (inp.dataset.k === 's') S.p.s = S.base.s * v / 100; else if (inp.dataset.k === 'r') S.p.r = S.base.r + v * Math.PI / 180; else S.p.tilt = v * Math.PI / 180;
    sync(); if (!raf) draw();
  }));
  // gestures
  const pts = {}; let g0 = null;
  const cp = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * stage.W / r.width, y: (e.clientY - r.top) * stage.H / r.height }; };
  function bindCanvas() {
  const gStart = () => {
    const ids = Object.keys(pts), a = pts[ids[0]], b = pts[ids[1]];
    g0 = { ...S.p, n: ids.length, t: Date.now(), moved: false, pt: { ...a } };
    if (b) { g0.d = Math.hypot(b.x - a.x, b.y - a.y); g0.a = Math.atan2(b.y - a.y, b.x - a.x); g0.c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  };
  cv.addEventListener('pointerdown', e => { if (!S.p || (S.src === 'photo' && !S.photo)) return; cv.setPointerCapture(e.pointerId); pts[e.pointerId] = cp(e); gStart(); });
  cv.addEventListener('pointermove', e => {
    if (!pts[e.pointerId] || !g0) return; pts[e.pointerId] = cp(e);
    const ids = Object.keys(pts), a = pts[ids[0]], b = pts[ids[1]];
    if (b && g0.d) {
      const d = Math.hypot(b.x - a.x, b.y - a.y), an = Math.atan2(b.y - a.y, b.x - a.x), c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      S.p.s = Math.max(g0.s * 0.3, Math.min(g0.s * 4, g0.s * d / g0.d)); S.p.r = g0.r + an - g0.a; S.p.x = g0.x + c.x - g0.c.x; S.p.y = g0.y + c.y - g0.c.y; g0.moved = true;
    } else {
      const dx = a.x - g0.pt.x, dy = a.y - g0.pt.y;
      if (Math.hypot(dx, dy) > stage.W / 120) g0.moved = true;
      if (g0.moved) { S.p.x = g0.x + dx; S.p.y = g0.y + dy; }
    }
    sync(); if (!raf) draw();
  });
  const up = e => {
    if (!pts[e.pointerId]) return; const p = pts[e.pointerId]; delete pts[e.pointerId];
    if (g0 && !g0.moved && g0.n === 1 && Date.now() - g0.t < 350 && e.type === 'pointerup') { S.p.x = p.x; S.p.y = p.y; draw(); }
    if (Object.keys(pts).length) gStart(); else g0 = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { if (!S.p) return; e.preventDefault(); S.p.s *= Math.exp(-e.deltaY * 0.001); sync(); if (!raf) draw(); }, { passive: false });
  cv.addEventListener('keydown', e => {
    if (!S.p) return; const st = stage.W / 150, k = e.key; let used = true;
    if (k === 'ArrowLeft') S.p.x -= st; else if (k === 'ArrowRight') S.p.x += st; else if (k === 'ArrowUp') S.p.y -= st; else if (k === 'ArrowDown') S.p.y += st;
    else if (k === '+' || k === '=') S.p.s *= 1.03; else if (k === '-') S.p.s /= 1.03; else if (k === '[') S.p.r -= 0.03; else if (k === ']') S.p.r += 0.03; else used = false;
    if (used) { e.preventDefault(); sync(); draw(); }
  });
  }
  bindCanvas();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

  const cadIn = $('[data-cad]');
  if (cadIn) cadIn.addEventListener('change', async () => {
    const f = cadIn.files[0]; cadIn.value = ''; if (!f) return;
    busy(true); toast(L.cadLoading, 0);
    try {
      const buf = await f.arrayBuffer();
      const it = { id: 'cad' + Date.now(), name: f.name.replace(/\.(glb|gltf)$/i, ''), price: '', type: $('[data-cadtype]').value, modelBuffer: buf, metal: S.metal || 'gold', stone: null };
      await loadModel(buf);
      catalog.unshift(it); S.filter = 'all'; await select(it); toast(L.found);
      thumbnail(it).then(u => { thumbs[it.id] = u; renderGrid(); });
    } catch (e) { busy(false); toast(L.cadBad); }
  });

  /* start */
  renderGrid();
  const first = catalog.find(p => p.id === String(opts.selected)) || catalog[0];
  select(first).then(() => makeThumbs());
  return { select: id => { const it = catalog.find(p => p.id === String(id)); if (it) return select(it); }, el: W, state: S, get stage() { return stage; }, draw: () => draw() };
}

export const _internal = { handAnchors, poseAnchors, detectAnchors, MODELS, buildPiece, THREE };
export const demo = DEMO;
export function auto() {
  document.querySelectorAll('[data-jewelry-tryon]:not([data-jto-ready])').forEach(n => {
    if (n.closest('.jto-pop[hidden]')) return;
    n.setAttribute('data-jto-ready', '1');
    let o = {}; try { o = JSON.parse(n.getAttribute('data-jewelry-tryon') || '{}'); } catch (e) { }
    n._jto = mount(n, o);
  });
}
const API = { mount, auto, demo: DEMO, version: '2.0.0', _internal: { handAnchors, detectAnchors, MODELS } };
window.JewelryTryOn = API;
window.dispatchEvent(new Event('jewelrytryon:ready'));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
export default API;
