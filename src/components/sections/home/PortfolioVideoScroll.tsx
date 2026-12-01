'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const VIDEO_SRC = '/parsian_portfolio.mp4';
const SCROLL_VIEWPORTS = 7.5;

const VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG = `
  uniform sampler2D uTexture;
  uniform float uProgress;
  uniform float uVignette;
  uniform float uGrain;
  uniform vec2 uTexAspect;
  uniform vec2 uScreenAspect;
  varying vec2 vUv;

  float random(vec2 co) {
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
  }

  vec2 coverUv(vec2 uv) {
    float screenRatio = uScreenAspect.x / uScreenAspect.y;
    float texRatio = uTexAspect.x / uTexAspect.y;
    vec2 scale = vec2(1.0);
    if (screenRatio > texRatio) {
      scale.y = texRatio / screenRatio;
    } else {
      scale.x = screenRatio / texRatio;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    float ab = uProgress * 0.006;
    vec4 r = texture2D(uTexture, uv + vec2(ab, 0.0));
    vec4 g = texture2D(uTexture, uv);
    vec4 b = texture2D(uTexture, uv - vec2(ab, 0.0));
    vec4 col = vec4(r.r, g.g, b.b, 1.0);
    col.rgb += (random(vUv + uProgress) - 0.5) * uGrain;
    vec2 vig = vUv * (1.0 - vUv.yx);
    col.rgb *= pow(vig.x * vig.y * 15.0, uVignette);
    gl_FragColor = col;
  }
`;

interface Props {
  messages: Record<string, string>;
}

export default function PortfolioVideoScroll({ messages }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLVideoElement>(null);
  const modeRef = useRef<'webgl' | 'fallback'>('fallback');

  const label = messages['portfolio.videoLabel'] ?? messages['portfolio.diapositiveLabel'] ?? 'SHOWREEL';
  const hint = messages['portfolio.videoHint'] ?? messages['portfolio.diapositiveHint'] ?? 'Scroll to explore';

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) {
      modeRef.current = 'fallback';
      section.classList.add('portfolio-video__section--fallback');
      fallbackRef.current?.play().catch(() => {});
      return;
    }

    modeRef.current = 'webgl';
    section.classList.remove('portfolio-video__section--fallback');

    gsap.registerPlugin(ScrollTrigger);

    const video = document.createElement('video');
    video.src = VIDEO_SRC;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const w = window.innerWidth;
    const h = window.innerHeight;

    // No WebGL (disabled GPU, blocklisted driver): skip the effect instead of
    // throwing, which would take down the whole page.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    } catch {
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x06050c, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;

    const uniforms = {
      uTexture: { value: texture },
      uProgress: { value: 0 },
      uVignette: { value: 0.55 },
      uGrain: { value: 0.035 },
      uTexAspect: { value: new THREE.Vector2(16, 9) },
      uScreenAspect: { value: new THREE.Vector2(w, h) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    let duration = 48.5;
    let scrollTrigger: ScrollTrigger | null = null;
    let animId = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      renderer.render(scene, camera);
    };
    render();

    const setupScroll = () => {
      scrollTrigger?.kill();
      const scrollLen = window.innerHeight * SCROLL_VIEWPORTS;

      scrollTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${scrollLen}`,
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const t = self.progress * duration;
          if (Number.isFinite(t) && video.readyState >= 2) {
            video.currentTime = Math.min(t, duration - 0.05);
          }
          uniforms.uProgress.value = self.progress;
        },
        onEnter: () => {
          video.load();
        },
      });
    };

    const onMeta = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        duration = video.duration;
      }
      if (video.videoWidth && video.videoHeight) {
        uniforms.uTexAspect.value.set(video.videoWidth, video.videoHeight);
      }
      setupScroll();
      ScrollTrigger.refresh();
    };

    video.addEventListener('loadedmetadata', onMeta);
    if (video.readyState >= 1) onMeta();
    else video.load();

    const onResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      renderer.setSize(nw, nh);
      uniforms.uScreenAspect.value.set(nw, nh);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      video.removeEventListener('loadedmetadata', onMeta);
      scrollTrigger?.kill();
      texture.dispose();
      material.dispose();
      mesh.geometry.dispose();
      renderer.dispose();
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, []);

  return (
    <div className="portfolio-video">
      <section ref={sectionRef} id="portfolio-video" className="portfolio-video__section" aria-label={label}>
        <canvas ref={canvasRef} className="portfolio-video__canvas" />

        <video
          ref={fallbackRef}
          className="portfolio-video__fallback"
          src={VIDEO_SRC}
          muted
          playsInline
          loop
          preload="metadata"
          aria-hidden
        />

        <div className="portfolio-video__overlay">
          <div className="portfolio-video__overlay-top">
            <span className="portfolio-video__label font-en">{label}</span>
          </div>
          <p className="portfolio-video__hint font-en">{hint}</p>
        </div>
      </section>
    </div>
  );
}
