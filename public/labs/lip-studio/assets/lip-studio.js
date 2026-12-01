/*!
 * Parsian Lip Studio — امتحان مجازی رنگ رژ
 * Copyright © 2026 Parsianitco.com. All rights reserved.
 *
 * Everything runs in the visitor's browser: the selfie and the lipstick photo are never uploaded.
 * Lips are found with MediaPipe Face Landmarker (Apache-2.0), served from this site.
 *
 * Usage:
 *   ParsianLipStudio.mount(element, {
 *     assetsBase: '/path/to/assets/',          // folder that holds mediapipe/ and models/
 *     edition: 'basic' | 'pro',
 *     shades: [{ id, name, hex, finish: 'matte'|'satin'|'gloss', group, url, productId, variationId, price }],
 *     groups: [{ id, name }],                  // optional, default lipstick families
 *     buy: { mode: 'link' | 'cart', label },  // cart = onAddToCart callback
 *     onAddToCart: async (shade) => ({ ok, message, cartUrl }),
 *   });
 */
(function (global) {
  'use strict';

  /* ───────────── helpers ───────────── */
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  function fa(v) { return String(v).replace(/\d/g, function (d) { return FA_DIGITS[+d]; }); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgbToHex(r, g, b) { return '#' + [r, g, b].map(function (x) { return ('0' + Math.round(clamp(x, 0, 255)).toString(16)).slice(-2); }).join(''); }

  // sRGB <-> CIE Lab (D65)
  function srgbToLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function linToSrgb(c) { c = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; return clamp(c * 255, 0, 255); }
  var LUT = new Float32Array(256); for (var i = 0; i < 256; i++) LUT[i] = srgbToLin(i);
  function f(t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; }
  function finv(t) { var t3 = t * t * t; return t3 > 0.008856 ? t3 : (t - 16 / 116) / 7.787; }
  function rgbToLab(r, g, b, out) {
    var R = LUT[r | 0], G = LUT[g | 0], B = LUT[b | 0];
    var x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
    var y = R * 0.2126 + G * 0.7152 + B * 0.0722;
    var z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
    var fx = f(x), fy = f(y), fz = f(z);
    out[0] = 116 * fy - 16; out[1] = 500 * (fx - fy); out[2] = 200 * (fy - fz); return out;
  }
  function labToRgb(L, A, Bv, out) {
    var fy = (L + 16) / 116, fx = fy + A / 500, fz = fy - Bv / 200;
    var x = finv(fx) * 0.95047, y = finv(fy), z = finv(fz) * 1.08883;
    var r = x * 3.2406 + y * -1.5372 + z * -0.4986;
    var g = x * -0.9689 + y * 1.8758 + z * 0.0415;
    var b = x * 0.0557 + y * -0.204 + z * 1.057;
    out[0] = linToSrgb(clamp(r, 0, 1)); out[1] = linToSrgb(clamp(g, 0, 1)); out[2] = linToSrgb(clamp(b, 0, 1)); return out;
  }
  function hexToLab(h) { var c = hexToRgb(h); return rgbToLab(c[0], c[1], c[2], [0, 0, 0]); }
  function labDist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }

  /* ───────────── defaults ───────────── */
  var DEFAULT_GROUPS = [
    { id: 'nude', name: 'نود' }, { id: 'pink', name: 'صورتی' }, { id: 'red', name: 'قرمز' },
    { id: 'coral', name: 'مرجانی' }, { id: 'berry', name: 'بری' }, { id: 'brown', name: 'قهوه‌ای' }, { id: 'plum', name: 'آلویی' },
  ];
  var FINISHES = [{ id: 'matte', name: 'مات' }, { id: 'satin', name: 'ساتن' }, { id: 'gloss', name: 'براق' }];

  // FaceMesh lip contours (outer ring and inner ring, in order)
  var OUTER = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
  var INNER = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
  var CHEEKS = [50, 280, 205, 425];

  /* ───────────── face model (shared by all widgets on the page) ───────────── */
  var landmarkerPromise = null;
  function getLandmarker(base, modelFile) {
    if (landmarkerPromise) return landmarkerPromise;
    landmarkerPromise = import(/* webpackIgnore: true */ base + 'mediapipe/vision_bundle.mjs').then(function (vision) {
      return vision.FilesetResolver.forVisionTasks(base + 'mediapipe').then(function (fileset) {
        var make = function (delegate) {
          return vision.FaceLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: base + (modelFile || 'models/face_landmarker.task'), delegate: delegate },
            runningMode: 'IMAGE', numFaces: 1,
          });
        };
        return make('GPU').catch(function () { return make('CPU'); });
      });
    });
    landmarkerPromise.catch(function () { landmarkerPromise = null; });
    return landmarkerPromise;
  }

  /* ───────────── image loading ───────────── */
  function loadFile(file, maxSide) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type)) return reject(new Error('type'));
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var s = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); resolve(c);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  /* ───────────── lips: mask + recolour ───────────── */
  function smoothPath(ctx, pts) {
    var n = pts.length;
    ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
    for (var i = 0; i < n; i++) {
      var p = pts[i], q = pts[(i + 1) % n];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.closePath();
  }

  function buildLips(photo, landmarks) {
    var W = photo.width, H = photo.height;
    var pt = function (i) { return [landmarks[i].x * W, landmarks[i].y * H]; };
    var outer = OUTER.map(pt), inner = INNER.map(pt);
    var xs = outer.map(function (p) { return p[0]; }), ys = outer.map(function (p) { return p[1]; });
    var lipW = Math.max.apply(null, xs) - Math.min.apply(null, xs);
    var pad = Math.round(lipW * 0.12) + 4;
    var x0 = Math.max(0, Math.floor(Math.min.apply(null, xs)) - pad), y0 = Math.max(0, Math.floor(Math.min.apply(null, ys)) - pad);
    var x1 = Math.min(W, Math.ceil(Math.max.apply(null, xs)) + pad), y1 = Math.min(H, Math.ceil(Math.max.apply(null, ys)) + pad);
    var w = x1 - x0, h = y1 - y0;
    // mask: outer lips minus mouth opening, feathered in proportion to lip size
    var m = document.createElement('canvas'); m.width = w; m.height = h;
    var mc = m.getContext('2d');
    var feather = Math.max(1, lipW / 120);
    mc.filter = 'blur(' + feather.toFixed(2) + 'px)';
    mc.translate(-x0, -y0);
    mc.fillStyle = '#fff'; mc.beginPath(); smoothPath(mc, outer); mc.fill();
    mc.globalCompositeOperation = 'destination-out'; mc.beginPath(); smoothPath(mc, inner); mc.fill();
    var md = mc.getImageData(0, 0, w, h).data, mask = new Float32Array(w * h);
    for (var i = 0; i < mask.length; i++) mask[i] = md[i * 4 + 3] / 255;
    // zones around the landmark outline: a band the lip colour may still reach, and a skin ring outside it
    var zone = function (width) {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'); x.translate(-x0, -y0); x.lineJoin = 'round';
      x.strokeStyle = x.fillStyle = '#fff'; x.lineWidth = width * 2; x.beginPath(); smoothPath(x, outer); x.fill(); x.stroke();
      var d = x.getImageData(0, 0, w, h).data, z = new Uint8Array(w * h);
      for (var k = 0; k < z.length; k++) z[k] = d[k * 4 + 3] > 127 ? 1 : 0; return z;
    };
    var bandW = Math.max(2, lipW / 22), band = zone(bandW), farIn = zone(bandW * 1.6), farOut = zone(bandW * 2.6);
    // original lip statistics (for keeping texture)
    var src = photo.getContext('2d').getImageData(x0, y0, w, h);
    var lab = new Float32Array(w * h * 3), tmp = [0, 0, 0], sw = 0, sL = 0, sA = 0, sB = 0, Ls = [];
    for (i = 0; i < w * h; i++) {
      rgbToLab(src.data[i * 4], src.data[i * 4 + 1], src.data[i * 4 + 2], tmp);
      lab[i * 3] = tmp[0]; lab[i * 3 + 1] = tmp[1]; lab[i * 3 + 2] = tmp[2];
      if (mask[i] > 0.6) { sw++; sL += tmp[0]; sA += tmp[1]; sB += tmp[2]; Ls.push(tmp[0]); }
    }
    if (sw < 30) return null;
    // refine the edge by colour: pixels in the band get the share of lip colour they actually carry
    var sk = [0, 0, 0], sn = 0, lipC = [0, 0, 0], ln = 0, d0 = src.data;
    for (i = 0; i < w * h; i++) {
      if (farOut[i] && !farIn[i]) { sk[0] += d0[i * 4]; sk[1] += d0[i * 4 + 1]; sk[2] += d0[i * 4 + 2]; sn++; }
      else if (mask[i] > 0.8) { lipC[0] += d0[i * 4]; lipC[1] += d0[i * 4 + 1]; lipC[2] += d0[i * 4 + 2]; ln++; }
    }
    if (sn > 20 && ln > 20) {
      sk = sk.map(function (v) { return v / sn; }); lipC = lipC.map(function (v) { return v / ln; });
      var v0 = lipC[0] - sk[0], v1 = lipC[1] - sk[1], v2 = lipC[2] - sk[2], vv = v0 * v0 + v1 * v1 + v2 * v2;
      if (vv > 300) { // lips differ enough from the skin to unmix
        var inner = document.createElement('canvas'); inner.width = w; inner.height = h;
        var ic = inner.getContext('2d'); ic.translate(-x0, -y0); ic.fillStyle = '#fff'; ic.beginPath(); smoothPath(ic, INNER.map(pt)); ic.fill();
        var idd = ic.getImageData(0, 0, w, h).data;
        for (i = 0; i < w * h; i++) {
          if (!band[i] || idd[i * 4 + 3] > 40) continue;
          var al = ((d0[i * 4] - sk[0]) * v0 + (d0[i * 4 + 1] - sk[1]) * v1 + (d0[i * 4 + 2] - sk[2]) * v2) / vv;
          al = clamp((al - 0.22) / 0.62, 0, 1);
          if (al > mask[i]) mask[i] = al;
        }
      }
    }
    Ls.sort(function (a, b) { return a - b; });
    return {
      x: x0, y: y0, w: w, h: h, mask: mask, src: src, lab: lab,
      mean: [sL / sw, sA / sw, sB / sw], p85: Ls[Math.floor(Ls.length * 0.85)], p98: Ls[Math.floor(Ls.length * 0.98)],
    };
  }

  /** Recolour the lips in place on ctx (which already holds the original photo). */
  function paintLips(ctx, lips, shadeLab, finish, intensity) {
    var w = lips.w, h = lips.h, out = ctx.createImageData(w, h), o = out.data, s = lips.src.data;
    var mL = lips.mean[0], mA = lips.mean[1], mB = lips.mean[2], rgb = [0, 0, 0];
    var tex = finish === 'matte' ? 0.75 : 0.9;
    var hiStart = lips.p85, hiSpan = Math.max(1, lips.p98 - lips.p85);
    // colour shift of an average lip pixel, used for edge pixels that are only partly lip
    var meanNew = labToRgb(shadeLab[0], shadeLab[1], shadeLab[2], [0, 0, 0]), meanOld = labToRgb(mL, mA, mB, [0, 0, 0]);
    var dR = meanNew[0] - meanOld[0], dG = meanNew[1] - meanOld[1], dB = meanNew[2] - meanOld[2];
    for (var i = 0; i < w * h; i++) {
      var a = lips.mask[i], j = i * 4;
      if (a <= 0.002) { o[j] = s[j]; o[j + 1] = s[j + 1]; o[j + 2] = s[j + 2]; o[j + 3] = 255; continue; }
      var L0 = lips.lab[i * 3], A0 = lips.lab[i * 3 + 1], B0 = lips.lab[i * 3 + 2];
      var d = L0 - mL;
      if (finish === 'matte' && d > 0) d *= 0.45; // flatten shine
      var L = shadeLab[0] + d * tex;
      if (finish === 'gloss' && L0 > hiStart) L += Math.min(1, (L0 - hiStart) / hiSpan) * 22; // wet highlight
      if (finish === 'satin' && L0 > hiStart) L += Math.min(1, (L0 - hiStart) / hiSpan) * 9;
      var A = shadeLab[1] + (A0 - mA) * 0.2, B = shadeLab[2] + (B0 - mB) * 0.2;
      labToRgb(clamp(L, 0, 100), A, B, rgb);
      var wf = a * a * a; // full repaint inside the lips, additive shift on the soft edge
      var r = (s[j] + (rgb[0] - s[j]) * a) * wf + (s[j] + dR * a * 0.8) * (1 - wf);
      var g = (s[j + 1] + (rgb[1] - s[j + 1]) * a) * wf + (s[j + 1] + dG * a * 0.8) * (1 - wf);
      var b = (s[j + 2] + (rgb[2] - s[j + 2]) * a) * wf + (s[j + 2] + dB * a * 0.8) * (1 - wf);
      o[j] = clamp(s[j] + (r - s[j]) * intensity, 0, 255); o[j + 1] = clamp(s[j + 1] + (g - s[j + 1]) * intensity, 0, 255); o[j + 2] = clamp(s[j + 2] + (b - s[j + 2]) * intensity, 0, 255); o[j + 3] = 255;
    }
    ctx.putImageData(out, lips.x, lips.y);
  }

  /* ───────────── colour from a lipstick photo ───────────── */
  function dominantLipstickColour(canvas) {
    var S = 72, c = document.createElement('canvas'); c.width = S; c.height = S;
    var cx = c.getContext('2d'), iw = canvas.width, ih = canvas.height;
    cx.drawImage(canvas, iw * 0.15, ih * 0.15, iw * 0.7, ih * 0.7, 0, 0, S, S);
    var d = cx.getImageData(0, 0, S, S).data, px = [];
    for (var i = 0; i < d.length; i += 4) {
      var r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      var sat = mx ? (mx - mn) / mx : 0;
      if (mx < 35 || (mx > 235 && sat < 0.12) || sat < 0.18) continue; // skip black, white and grey (case, background)
      px.push([r, g, b]);
    }
    if (px.length < 40) return null;
    // k-means, k = 4
    var K = 4, cent = [], it, k;
    for (k = 0; k < K; k++) cent.push(px[Math.floor((k + 0.5) * px.length / K)].slice());
    var asg = new Int32Array(px.length);
    for (it = 0; it < 10; it++) {
      var sum = []; for (k = 0; k < K; k++) sum.push([0, 0, 0, 0]);
      for (i = 0; i < px.length; i++) {
        var best = 0, bd = 1e9;
        for (k = 0; k < K; k++) { var dd = Math.pow(px[i][0] - cent[k][0], 2) + Math.pow(px[i][1] - cent[k][1], 2) + Math.pow(px[i][2] - cent[k][2], 2); if (dd < bd) { bd = dd; best = k; } }
        asg[i] = best; sum[best][0] += px[i][0]; sum[best][1] += px[i][1]; sum[best][2] += px[i][2]; sum[best][3]++;
      }
      for (k = 0; k < K; k++) if (sum[k][3]) cent[k] = [sum[k][0] / sum[k][3], sum[k][1] / sum[k][3], sum[k][2] / sum[k][3], sum[k][3]];
    }
    var pick = null, score = -1;
    cent.forEach(function (c0) {
      var n = c0[3] || 0, mx = Math.max(c0[0], c0[1], c0[2]), mn = Math.min(c0[0], c0[1], c0[2]);
      var sat = mx ? (mx - mn) / mx : 0, lab = rgbToLab(c0[0], c0[1], c0[2], [0, 0, 0]);
      var hue = (Math.atan2(lab[2], lab[1]) * 180 / Math.PI + 360) % 360;
      var lipLike = (hue >= 300 || hue <= 62) ? 1 : 0.2; // lipstick hues; gold/silver cases are yellow or grey
      var sc = n * (0.4 + sat) * lipLike;
      if (sc > score) { score = sc; pick = c0; }
    });
    return pick ? rgbToHex(pick[0], pick[1], pick[2]) : null;
  }
  function pickAt(canvas, x, y) {
    var r = 3, d = canvas.getContext('2d').getImageData(Math.max(0, x - r), Math.max(0, y - r), r * 2 + 1, r * 2 + 1).data, t = [0, 0, 0], n = 0;
    for (var i = 0; i < d.length; i += 4) { t[0] += d[i]; t[1] += d[i + 1]; t[2] += d[i + 2]; n++; }
    return rgbToHex(t[0] / n, t[1] / n, t[2] / n);
  }
  function groupOf(hex) {
    var lab = hexToLab(hex), L = lab[0], h = (Math.atan2(lab[2], lab[1]) * 180 / Math.PI + 360) % 360, C = Math.hypot(lab[1], lab[2]);
    if (C < 22 && L > 45) return 'nude';
    if (L < 32 && (h > 330 || h < 20)) return 'plum';
    if (h >= 45 && h < 75 && L < 50) return 'brown';
    if (h >= 40 && h < 75) return C < 35 ? 'nude' : 'coral';
    if (L > 58 && (h > 330 || h < 30)) return 'pink';
    if (h > 335 || h < 12) return L < 45 ? 'berry' : 'pink';
    return 'red';
  }

  /* ───────────── skin tone → suggested families (rule of thumb) ───────────── */
  function suggestFromSkin(photo, landmarks) {
    var W = photo.width, H = photo.height, ctx = photo.getContext('2d'), acc = [0, 0, 0], n = 0, tmp = [0, 0, 0];
    CHEEKS.forEach(function (i) {
      var x = Math.round(landmarks[i].x * W), y = Math.round(landmarks[i].y * H), r = Math.max(3, Math.round(W / 160));
      var d = ctx.getImageData(Math.max(0, x - r), Math.max(0, y - r), r * 2, r * 2).data;
      for (var k = 0; k < d.length; k += 4) { rgbToLab(d[k], d[k + 1], d[k + 2], tmp); acc[0] += tmp[0]; acc[1] += tmp[1]; acc[2] += tmp[2]; n++; }
    });
    if (!n) return null;
    var L = acc[0] / n, A = acc[1] / n, B = acc[2] / n;
    var warm = B > A * 1.15, depth = L > 68 ? 'light' : L > 50 ? 'medium' : 'deep';
    var map = {
      'light-warm': ['coral', 'nude', 'red'], 'light-cool': ['pink', 'berry', 'red'],
      'medium-warm': ['coral', 'brown', 'red'], 'medium-cool': ['berry', 'plum', 'pink'],
      'deep-warm': ['brown', 'red', 'plum'], 'deep-cool': ['plum', 'berry', 'red'],
    };
    return {
      undertone: warm ? 'گرم' : 'سرد',
      depth: { light: 'روشن', medium: 'متوسط', deep: 'تیره' }[depth],
      groups: map[depth + '-' + (warm ? 'warm' : 'cool')],
    };
  }

  /* ───────────── widget ───────────── */
  function mount(root, opts) {
    opts = opts || {};
    var base = new URL((opts.assetsBase || '').replace(/\/?$/, '/'), document.baseURI).href;
    var pro = opts.edition === 'pro';
    var groups = opts.groups && opts.groups.length ? opts.groups : DEFAULT_GROUPS;
    var shades = (opts.shades || []).map(function (s, i) {
      return Object.assign({ id: 's' + i, finish: 'satin', group: groupOf(s.hex) }, s, { lab: hexToLab(s.hex) });
    });
    var buy = opts.buy || { mode: 'link', label: 'مشاهدهٔ محصول' };
    var state = { photo: null, lm: null, lips: null, shade: shades[0] || null, finish: (shades[0] && shades[0].finish) || 'satin', intensity: 0.85, group: 'all', tried: [], suggestion: null, busy: false };

    root.classList.add('pls');
    root.setAttribute('dir', 'rtl');
    root.innerHTML = '';

    /* stage */
    var view = el('canvas', { class: 'pls-canvas', role: 'img', 'aria-label': 'عکس شما با رنگ رژ انتخاب‌شده' });
    var empty = el('div', { class: 'pls-empty' }, [
      el('div', { class: 'pls-empty__icon', 'aria-hidden': 'true', html: '<svg viewBox="0 0 64 64" width="56" height="56"><path d="M10 34c6-9 14-13 22-7 8-6 16-2 22 7-7 9-15 13-22 13S17 43 10 34z" fill="currentColor" opacity=".9"/><path d="M14 34c8 3 28 3 36 0" stroke="#0d0d1a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>' }),
      el('p', { class: 'pls-empty__title', text: 'عکس خودت را بگذار' }),
      el('p', { class: 'pls-empty__sub', text: 'یک عکس روبه‌رو با نور خوب. عکس از گوشی یا کامپیوترت بیرون نمی‌رود.' }),
    ]);
    var status = el('p', { class: 'pls-status', role: 'status', 'aria-live': 'polite' });
    var fileSelf = el('input', { type: 'file', accept: 'image/*', class: 'pls-hidden', 'aria-hidden': 'true', tabindex: '-1' });
    var fileCam = el('input', { type: 'file', accept: 'image/*', capture: 'user', class: 'pls-hidden', 'aria-hidden': 'true', tabindex: '-1' });
    var before = el('button', { type: 'button', class: 'pls-btn pls-btn--ghost', disabled: true, 'aria-label': 'نگه دار تا عکس اصلی را ببینی' }, ['قبل']);
    var save = el('button', { type: 'button', class: 'pls-btn pls-btn--ghost', disabled: true }, ['ذخیرهٔ عکس']);
    var stage = el('div', { class: 'pls-stage' }, [
      el('div', { class: 'pls-frame' }, [empty, view]),
      el('div', { class: 'pls-row' }, [
        el('button', { type: 'button', class: 'pls-btn', onclick: function () { fileSelf.click(); } }, ['انتخاب عکس']),
        el('button', { type: 'button', class: 'pls-btn pls-btn--soft', onclick: function () { fileCam.click(); } }, ['سلفی با دوربین']),
        before, save,
      ]),
      status, fileSelf, fileCam,
    ]);

    /* panel */
    var tabs = el('div', { class: 'pls-tabs', role: 'tablist', 'aria-label': 'خانوادهٔ رنگ' });
    var grid = el('div', { class: 'pls-swatches', role: 'listbox', 'aria-label': 'رنگ‌ها' });
    var nameLine = el('div', { class: 'pls-shade' });
    var finishRow = el('div', { class: 'pls-chips', role: 'radiogroup', 'aria-label': 'پوشش رژ' });
    var range = el('input', { type: 'range', min: '20', max: '100', value: '85', class: 'pls-range', 'aria-label': 'شدت رنگ' });
    var buyBox = el('div', { class: 'pls-buy' });
    var panel = el('div', { class: 'pls-panel' }, [
      el('h3', { class: 'pls-h', text: 'رنگ‌ها' }), tabs, grid, nameLine,
      el('div', { class: 'pls-field' }, [el('span', { class: 'pls-label', text: 'پوشش' }), finishRow]),
      el('label', { class: 'pls-field' }, [el('span', { class: 'pls-label', text: 'شدت رنگ' }), range]),
      buyBox,
    ]);

    /* pro tools */
    var suggestBox = el('div', { class: 'pls-suggest', hidden: true });
    var proBox = null, lipCanvas = null, lipResult = null, compareBox = null, colorInput = null;
    /* @pro-start */
    if (pro) {
      var fileLip = el('input', { type: 'file', accept: 'image/*', capture: 'environment', class: 'pls-hidden', 'aria-hidden': 'true', tabindex: '-1' });
      lipCanvas = el('canvas', { class: 'pls-lipphoto', hidden: true, 'aria-label': 'عکس رژ؛ روی رنگ دلخواه بزن' });
      lipResult = el('div', { class: 'pls-lipresult' });
      colorInput = el('input', { type: 'color', value: '#b4234a', class: 'pls-color', 'aria-label': 'انتخاب رنگ دلخواه' });
      compareBox = el('div', { class: 'pls-compare' });
      fileLip.addEventListener('change', function () { onLipstickPhoto(fileLip.files[0]); fileLip.value = ''; });
      lipCanvas.addEventListener('click', function (e) {
        var r = lipCanvas.getBoundingClientRect();
        var hex = pickAt(lipCanvas, Math.round((e.clientX - r.left) * lipCanvas.width / r.width), Math.round((e.clientY - r.top) * lipCanvas.height / r.height));
        useCustom(hex, 'رنگ از عکس رژ');
      });
      colorInput.addEventListener('input', function () { useCustom(colorInput.value, 'رنگ دلخواه'); });
      proBox = el('div', { class: 'pls-pro' }, [
        el('h3', { class: 'pls-h', text: 'رنگ رژ خودت را امتحان کن' }),
        el('p', { class: 'pls-muted', text: 'از رژت عکس بگیر؛ رنگش خودکار پیدا می‌شود. اگر درست نبود، روی همان رنگ در عکس بزن.' }),
        el('div', { class: 'pls-row' }, [
          el('button', { type: 'button', class: 'pls-btn pls-btn--soft', onclick: function () { fileLip.click(); } }, ['عکس از رژ']),
          el('label', { class: 'pls-btn pls-btn--ghost pls-colorbtn' }, [colorInput, el('span', { text: 'رنگ دلخواه' })]),
        ]),
        lipCanvas, lipResult, fileLip,
        el('h3', { class: 'pls-h', text: 'مقایسه' }),
        el('p', { class: 'pls-muted', text: 'چهار رنگ آخری که امتحان کردی کنار هم.' }),
        compareBox,
      ]);
    }
    /* @pro-end */

    root.appendChild(el('div', { class: 'pls-grid' }, [stage, el('div', { class: 'pls-side' }, [suggestBox, panel, proBox])]));

    /* ───── rendering ───── */
    var ctx = view.getContext('2d');
    function currentLab() { return state.shade ? state.shade.lab : null; }
    function render(showOriginal) {
      if (!state.photo) return;
      ctx.drawImage(state.photo, 0, 0);
      if (!showOriginal && state.lips && state.shade) paintLips(ctx, state.lips, currentLab(), state.finish, state.intensity);
    }
    function say(t) { status.textContent = t || ''; }

    function renderTabs() {
      tabs.innerHTML = '';
      var all = [{ id: 'all', name: 'همه' }].concat(groups.filter(function (g) { return shades.some(function (s) { return s.group === g.id; }); }));
      all.forEach(function (g) {
        var on = state.group === g.id, rec = state.suggestion && state.suggestion.groups.indexOf(g.id) >= 0;
        tabs.appendChild(el('button', {
          type: 'button', role: 'tab', 'aria-selected': on ? 'true' : 'false', class: 'pls-tab' + (on ? ' is-on' : '') + (rec ? ' is-rec' : ''),
          onclick: function () { state.group = g.id; renderTabs(); renderGrid(); },
        }, [g.name, rec ? el('span', { class: 'pls-dot', 'aria-label': 'پیشنهادی' }) : null]));
      });
    }
    function renderGrid() {
      grid.innerHTML = '';
      shades.filter(function (s) { return state.group === 'all' || s.group === state.group; }).forEach(function (s) {
        var on = state.shade && state.shade.id === s.id;
        grid.appendChild(el('button', {
          type: 'button', role: 'option', 'aria-selected': on ? 'true' : 'false', class: 'pls-swatch' + (on ? ' is-on' : ''), title: s.name,
          'aria-label': s.name, style: '--c:' + s.hex, onclick: function () { selectShade(s); },
        }));
      });
    }
    function renderName() {
      var s = state.shade; nameLine.innerHTML = '';
      if (!s) return;
      nameLine.appendChild(el('span', { class: 'pls-shade__dot', style: 'background:' + s.hex }));
      nameLine.appendChild(el('strong', { text: s.name }));
      if (s.price) nameLine.appendChild(el('span', { class: 'pls-muted', html: s.price }));
    }
    function renderFinish() {
      finishRow.innerHTML = '';
      FINISHES.forEach(function (f0) {
        var on = state.finish === f0.id;
        finishRow.appendChild(el('button', { type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', class: 'pls-chip' + (on ? ' is-on' : ''), onclick: function () { state.finish = f0.id; renderFinish(); render(); } }, [f0.name]));
      });
    }
    function renderBuy() {
      buyBox.innerHTML = '';
      var s = state.shade;
      if (!s || s.custom) {
        if (s && s.custom && s.match) {
          buyBox.appendChild(el('p', { class: 'pls-muted', text: 'نزدیک‌ترین رنگ فروشگاه:' }));
          buyBox.appendChild(el('button', { type: 'button', class: 'pls-btn pls-btn--soft', onclick: function () { selectShade(s.match); } }, [s.match.name]));
        }
        return;
      }
      if (buy.mode === 'cart' && s.productId && opts.onAddToCart) {
        var btn = el('button', { type: 'button', class: 'pls-btn pls-btn--buy' }, [buy.label || 'افزودن به سبد']);
        btn.addEventListener('click', function () {
          btn.disabled = true; btn.textContent = 'در حال افزودن…';
          Promise.resolve(opts.onAddToCart(s)).then(function (r) {
            btn.disabled = false; btn.textContent = buy.label || 'افزودن به سبد';
            say(r && r.message ? r.message : (r && r.ok ? 'به سبد اضافه شد.' : 'افزودن به سبد انجام نشد.'));
          }, function () { btn.disabled = false; btn.textContent = buy.label || 'افزودن به سبد'; say('افزودن به سبد انجام نشد.'); });
        });
        buyBox.appendChild(btn);
      } else if (s.url) {
        buyBox.appendChild(el('a', { class: 'pls-btn pls-btn--buy', href: s.url }, [buy.label || 'مشاهدهٔ محصول']));
      }
    }
    function remember(s) {
      if (!pro || !s) return;
      state.tried = [s].concat(state.tried.filter(function (t) { return t.id !== s.id; })).slice(0, 4);
      renderCompare();
    }
    function renderCompare() {
      if (!compareBox) return;
      compareBox.innerHTML = '';
      if (!state.photo || !state.lips || !state.tried.length) { compareBox.appendChild(el('p', { class: 'pls-muted', text: 'بعد از گذاشتن عکس و انتخاب چند رنگ، اینجا کنار هم می‌آیند.' })); return; }
      var L = state.lips, padX = L.w * 0.35, padY = L.h * 0.9;
      var sx = Math.max(0, L.x - padX), sy = Math.max(0, L.y - padY), sw = Math.min(state.photo.width - sx, L.w + padX * 2), sh = Math.min(state.photo.height - sy, L.h + padY * 2);
      state.tried.forEach(function (s) {
        var c = document.createElement('canvas'); c.width = state.photo.width; c.height = state.photo.height;
        var cc = c.getContext('2d'); cc.drawImage(state.photo, 0, 0); paintLips(cc, L, s.lab, state.finish, state.intensity);
        var t = el('canvas', { class: 'pls-thumb' }); t.width = 240; t.height = Math.round(240 * sh / sw);
        t.getContext('2d').drawImage(c, sx, sy, sw, sh, 0, 0, t.width, t.height);
        compareBox.appendChild(el('button', { type: 'button', class: 'pls-cmp', onclick: function () { selectShade(s); }, 'aria-label': s.name }, [t, el('span', { text: s.name })]));
      });
    }

    function selectShade(s) {
      state.shade = s; if (s.finish && !s.custom) state.finish = s.finish;
      renderGrid(); renderName(); renderFinish(); renderBuy(); render(); remember(s);
      if (typeof opts.onShade === 'function') opts.onShade(s);
    }
    function nearestShade(lab) {
      var best = null, bd = 1e9;
      shades.forEach(function (s) { var d = labDist(lab, s.lab); if (d < bd) { bd = d; best = s; } });
      return best;
    }
    function useCustom(hex, label) {
      var lab = hexToLab(hex);
      var s = { id: 'custom-' + hex, name: label + ' ' + hex.toUpperCase(), hex: hex, lab: lab, custom: true, group: groupOf(hex), match: nearestShade(lab) };
      if (colorInput) colorInput.value = hex;
      if (lipResult) {
        lipResult.innerHTML = '';
        lipResult.appendChild(el('span', { class: 'pls-shade__dot', style: 'background:' + hex }));
        lipResult.appendChild(el('span', { text: 'رنگ پیداشده: ' + hex.toUpperCase() }));
      }
      selectShade(s);
      if (!state.photo) say('حالا عکس خودت را بگذار تا این رنگ را روی لب‌هایت ببینی.');
    }

    function onLipstickPhoto(file) {
      loadFile(file, 900).then(function (c) {
        lipCanvas.width = c.width; lipCanvas.height = c.height; lipCanvas.getContext('2d').drawImage(c, 0, 0); lipCanvas.hidden = false;
        var hex = dominantLipstickColour(c);
        if (hex) useCustom(hex, 'رنگ از عکس رژ');
        else say('رنگ رژ در عکس پیدا نشد؛ روی رنگ رژ در عکس بزن.');
      }, function () { say('این فایل عکس نیست یا باز نشد.'); });
    }

    function onSelfie(file) {
      if (state.busy) return;
      state.busy = true; say('در حال آماده شدن…');
      Promise.all([loadFile(file, 1280), getLandmarker(base, opts.modelFile)]).then(function (r) {
        var photo = r[0], lm = r[1].detect(photo);
        state.busy = false;
        if (!lm.faceLandmarks || !lm.faceLandmarks.length) { say('صورتی در عکس پیدا نشد؛ یک عکس روبه‌رو و روشن بگذار.'); return; }
        var lips = buildLips(photo, lm.faceLandmarks[0]);
        if (!lips) { say('لب‌ها در عکس واضح نیستند؛ عکس نزدیک‌تری بگذار.'); return; }
        state.photo = photo; state.lm = lm.faceLandmarks[0]; state.lips = lips;
        view.width = photo.width; view.height = photo.height;
        root.classList.add('has-photo'); before.disabled = false; save.disabled = false;
        say('');
        /* @pro-start */
        if (pro) {
          state.suggestion = suggestFromSkin(photo, state.lm);
          if (state.suggestion) {
            var names = state.suggestion.groups.map(function (id) { var g = groups.find(function (x) { return x.id === id; }); return g ? g.name : id; });
            suggestBox.hidden = false; suggestBox.innerHTML = '';
            suggestBox.appendChild(el('strong', { text: 'چه رنگی بهت میاد؟' }));
            suggestBox.appendChild(el('p', { text: 'رنگ پوستت ' + state.suggestion.depth + ' با زیرپوست ' + state.suggestion.undertone + ' به نظر می‌رسد. پیشنهاد: ' + names.join('، ') + '.' }));
            suggestBox.appendChild(el('p', { class: 'pls-muted', text: 'این پیشنهاد کلی است و نور عکس رویش اثر دارد.' }));
            renderTabs();
          }
          renderCompare();
        }
        /* @pro-end */
        render();
      }).catch(function (e) {
        state.busy = false;
        say(e && e.message === 'type' ? 'این فایل عکس نیست.' : 'بارگذاری ابزار تشخیص چهره انجام نشد؛ صفحه را دوباره باز کن.');
      });
    }

    fileSelf.addEventListener('change', function () { onSelfie(fileSelf.files[0]); fileSelf.value = ''; });
    fileCam.addEventListener('change', function () { onSelfie(fileCam.files[0]); fileCam.value = ''; });
    range.addEventListener('input', function () { state.intensity = +range.value / 100; render(); });
    ['pointerdown', 'keydown'].forEach(function (ev) { before.addEventListener(ev, function (e) { if (ev === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; render(true); }); });
    ['pointerup', 'pointerleave', 'keyup', 'blur'].forEach(function (ev) { before.addEventListener(ev, function () { render(); }); });
    save.addEventListener('click', function () {
      view.toBlob(function (b) {
        var a = el('a', { href: URL.createObjectURL(b), download: 'lip-try-on.jpg' }); document.body.appendChild(a); a.click(); a.remove();
      }, 'image/jpeg', 0.92);
    });
    // drag and drop a selfie onto the frame
    stage.addEventListener('dragover', function (e) { e.preventDefault(); });
    stage.addEventListener('drop', function (e) { e.preventDefault(); if (e.dataTransfer.files[0]) onSelfie(e.dataTransfer.files[0]); });

    renderTabs(); renderGrid(); renderName(); renderFinish(); renderBuy(); renderCompare();
    // warm up the model in the background once the widget is visible
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); getLandmarker(base, opts.modelFile).catch(function () {}); } });
      io.observe(root);
    }
    return { selectShadeByHex: function (hex) { useCustom(hex, 'رنگ'); }, loadSelfie: onSelfie, state: state };
  }

  global.ParsianLipStudio = { mount: mount, _internal: { dominantLipstickColour: dominantLipstickColour, groupOf: groupOf, hexToLab: hexToLab } };
  // auto-mount: <div data-parsian-lip-studio='{"assetsBase":"…"}'></div>
  function auto() {
    document.querySelectorAll('[data-parsian-lip-studio]').forEach(function (n) {
      if (n.__pls) return; n.__pls = true;
      var cfg = {}; try { cfg = JSON.parse(n.getAttribute('data-parsian-lip-studio') || '{}'); } catch (e) { /* ignore */ }
      var g = global.ParsianLipStudioConfig || {};
      mount(n, Object.assign({}, g, cfg));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})(window);
