'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, RotateCcw, ZoomIn } from 'lucide-react';
import './mannequin-360.css';

type LookId = 'dress' | 'suit' | 'bridal';

const LOOKS: Record<LookId, { label: string; name: string; description: string; accent: string; garment: string; detail: string }> = {
  dress: {
    label: 'لباس مجلسی',
    name: 'لباس مجلسی ساتن',
    description: 'نمایش درخشش پارچه، برش کمر و پشت لباس',
    accent: '#d8899b',
    garment: '#9d385d',
    detail: '#f3c2c8',
  },
  suit: {
    label: 'کت‌وشلوار',
    name: 'کت‌وشلوار کلاسیک',
    description: 'نمایش یقه، دکمه‌ها، جیب و فرم پشت کت',
    accent: '#8e9baa',
    garment: '#26323e',
    detail: '#c9d2d9',
  },
  bridal: {
    label: 'لباس عروس',
    name: 'لباس عروس مرواریدی',
    description: 'نمایش تور، دنباله و جزئیات پشت لباس',
    accent: '#d9c6a6',
    garment: '#f2eee5',
    detail: '#c8a875',
  },
};

const ANGLES = [0, 45, 90, 180];

function normalizeAngle(angle: number) {
  return (angle + 360) % 360;
}

function nearestAngle(angle: number) {
  return ANGLES.reduce((nearest, value) => (Math.abs(value - angle) < Math.abs(nearest - angle) ? value : nearest), 0);
}

function viewLabel(angle: number) {
  const normalized = normalizeAngle(angle);
  if (normalized >= 337.5 || normalized < 22.5) return 'نمای جلو';
  if (normalized < 67.5) return 'نمای ۴۵ درجه';
  if (normalized < 112.5) return 'نمای نیم‌رخ';
  if (normalized < 247.5) return 'نمای پشت';
  if (normalized < 292.5) return 'نمای نیم‌رخ';
  return 'نمای ۴۵ درجه';
}

export default function Mannequin360Demo() {
  const [look, setLook] = useState<LookId>('dress');
  const [rotation, setRotation] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const drag = useRef<{ x: number; rotation: number } | null>(null);
  const active = LOOKS[look];
  const angle = normalizeAngle(rotation);
  const view = useMemo(() => viewLabel(angle), [angle]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setRotation((value) => value + 0.9), 48);
    return () => window.clearInterval(timer);
  }, [playing]);

  const stopAnd = (next: number) => {
    setPlaying(false);
    setRotation(normalizeAngle(next));
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setPlaying(false);
    drag.current = { x: event.clientX, rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const delta = event.clientX - drag.current.x;
    setRotation(drag.current.rotation - delta * 0.85);
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stopAnd(rotation - 15);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stopAnd(rotation + 15);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      stopAnd(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      stopAnd(180);
    }
  };

  return (
    <section className="mannequin360" aria-label="دموی نمایش ۳۶۰ درجه لباس روی مانکن">
      <div className="mannequin360__toolbar">
        <div>
          <span className="mannequin360__eyebrow">LIVE PRODUCT VIEWER</span>
          <h3>یک لباس، تمام زاویه‌ها</h3>
        </div>
        <span className="mannequin360__angle" aria-live="polite">
          {Math.round(angle)}° · {view}
        </span>
      </div>

      <div className="mannequin360__looks" role="tablist" aria-label="انتخاب نوع لباس">
        {(Object.keys(LOOKS) as LookId[]).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={look === id}
            className={look === id ? 'is-active' : ''}
            onClick={() => {
              setLook(id);
              setPlaying(true);
            }}
          >
            <span style={{ background: LOOKS[id].accent }} aria-hidden />
            {LOOKS[id].label}
          </button>
        ))}
      </div>

      <div className={`mannequin360__workspace ${zoomed ? 'is-zoomed' : ''}`}>
        <div
          className="mannequin360__stage"
          tabIndex={0}
          role="slider"
          aria-label="زاویهٔ چرخش مانکن"
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={Math.round(angle)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          style={{ '--m360-angle': `${rotation}deg`, '--m360-accent': active.accent, '--m360-garment': active.garment, '--m360-detail': active.detail } as React.CSSProperties}
        >
          <div className="mannequin360__glow" aria-hidden />
          <div className="mannequin360__floor" aria-hidden />
          <div className={`mannequin360__figure mannequin360__figure--${look}`} data-view={view} style={{ transform: `rotateY(${rotation}deg)` }} aria-hidden>
            <div className="mannequin360__head" />
            <div className="mannequin360__neck" />
            <div className="mannequin360__arm mannequin360__arm--left" />
            <div className="mannequin360__arm mannequin360__arm--right" />
            <div className="mannequin360__garment" />
            <div className="mannequin360__legs" />
          </div>
          <span className="mannequin360__drag-hint">برای چرخاندن بکش</span>
          <span className="mannequin360__view-badge">{view}</span>
        </div>

        <aside className="mannequin360__details">
          <span className="mannequin360__detail-label">CURRENT LOOK</span>
          <h4>{active.name}</h4>
          <p>{active.description}</p>
          <div className="mannequin360__detail-row">
            <span>زاویهٔ مشاهده</span>
            <strong>{view}</strong>
          </div>
          <div className="mannequin360__detail-row">
            <span>رنگ نمونه</span>
            <span className="mannequin360__swatch"><i style={{ background: active.garment }} />{look === 'dress' ? 'زرشکی' : look === 'suit' ? 'ذغالی' : 'شیری'}</span>
          </div>
          <button type="button" className="mannequin360__product-link">مشاهدهٔ محصول <ChevronLeft size={16} aria-hidden /></button>
        </aside>
      </div>

      <div className="mannequin360__controls">
        <div className="mannequin360__angle-buttons" aria-label="زاویه‌های از پیش تعیین‌شده">
          {ANGLES.map((value) => (
            <button key={value} type="button" className={Math.abs(nearestAngle(angle) - value) < 1 ? 'is-active' : ''} onClick={() => stopAnd(value)}>
              {value}°
            </button>
          ))}
        </div>
        <div className="mannequin360__actions">
          <button type="button" aria-label="۱۵ درجه به چپ" onClick={() => stopAnd(rotation - 15)}><ChevronLeft size={18} aria-hidden /></button>
          <button type="button" aria-label={playing ? 'توقف چرخش' : 'شروع چرخش'} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}</button>
          <button type="button" aria-label="۱۵ درجه به راست" onClick={() => stopAnd(rotation + 15)}><ChevronRight size={18} aria-hidden /></button>
          <button type="button" aria-label="بزرگ‌نمایی" className={zoomed ? 'is-active' : ''} onClick={() => setZoomed((value) => !value)}><ZoomIn size={16} aria-hidden /></button>
          <button type="button" aria-label="بازگشت به نمای جلو" onClick={() => stopAnd(0)}><RotateCcw size={16} aria-hidden /></button>
          <Maximize2 size={16} className="mannequin360__max-icon" aria-hidden />
        </div>
      </div>
    </section>
  );
}
