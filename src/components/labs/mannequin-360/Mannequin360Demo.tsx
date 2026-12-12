'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, RotateCcw, ZoomIn } from 'lucide-react';
import { useCt } from '@/lib/content-i18n/client';
import './mannequin-360.css';

type LookId = 'dress' | 'suit' | 'bridal';

const FRAME_COUNT = 8;
const ANGLE_BUTTONS = [0, 90, 180, 270];

function framePaths(id: LookId) {
  return Array.from({ length: FRAME_COUNT }, (_, index) => `/labs/mannequin-360/${id}-${index}.jpg`);
}

const LOOKS: Record<LookId, { label: string; name: string; description: string; accent: string; garment: string; detail: string; frames: string[]; colorLabel: string }> = {
  dress: {
    label: 'لباس مجلسی',
    name: 'لباس مجلسی ساتن',
    description: 'مدل فوتورئال با ساتن زرشکی، کمر فیت و زیپ پشت لباس',
    accent: '#d8899b',
    garment: '#9d385d',
    detail: '#f3c2c8',
    frames: framePaths('dress'),
    colorLabel: 'زرشکی',
  },
  suit: {
    label: 'کت‌وشلوار',
    name: 'کت‌وشلوار کلاسیک',
    description: 'مدل فوتورئال با یقه ساتن، دو دکمه و شلوار دوخت‌دار',
    accent: '#8e9baa',
    garment: '#26323e',
    detail: '#c9d2d9',
    frames: framePaths('suit'),
    colorLabel: 'ذغالی',
  },
  bridal: {
    label: 'لباس عروس',
    name: 'لباس عروس مرواریدی',
    description: 'مدل فوتورئال با تور بلند، پارچه مرواریدی و دنباله',
    accent: '#d9c6a6',
    garment: '#f2eee5',
    detail: '#c8a875',
    frames: framePaths('bridal'),
    colorLabel: 'شیری',
  },
};

function normalizeAngle(angle: number) {
  return (angle + 360) % 360;
}

function nearestAngle(angle: number) {
  return ANGLE_BUTTONS.reduce((nearest, value) => (Math.abs(value - angle) < Math.abs(nearest - angle) ? value : nearest), 0);
}

function viewLabel(angle: number) {
  const frame = Math.round(normalizeAngle(angle) / 45) % FRAME_COUNT;
  return ['نمای جلو', 'سه‌رخ راست', 'نیم‌رخ راست', 'پشت راست', 'نمای پشت', 'پشت چپ', 'نیم‌رخ چپ', 'سه‌رخ چپ'][frame];
}

function turntableFrames(angle: number) {
  const progress = (normalizeAngle(angle) / 360) * FRAME_COUNT;
  return {
    frame: Math.round(progress) % FRAME_COUNT,
  };
}

export default function Mannequin360Demo() {
  const ct = useCt();
  const [look, setLook] = useState<LookId>('dress');
  const [rotation, setRotation] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const drag = useRef<{ x: number; rotation: number } | null>(null);
  const active = LOOKS[look];
  const angle = normalizeAngle(rotation);
  const view = useMemo(() => ct(viewLabel(angle)), [angle, ct]);
  const frames = useMemo(() => turntableFrames(angle), [angle]);
  const modelFrame = active.frames[frames.frame];

  useEffect(() => {
    active.frames.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, [active.frames]);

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
    <section className="mannequin360" aria-label={ct('دموی نمایش ۳۶۰ درجه لباس روی مانکن')}>
      <div className="mannequin360__toolbar">
        <div>
          <span className="mannequin360__eyebrow">LIVE PRODUCT VIEWER</span>
          <h3>{ct('یک لباس، تمام زاویه‌ها')}</h3>
        </div>
        <span className="mannequin360__angle" aria-live="polite">
          {Math.round(angle)}° · {view}
        </span>
      </div>

      <div className="mannequin360__looks" role="tablist" aria-label={ct('انتخاب نوع لباس')}>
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
            {ct(LOOKS[id].label)}
          </button>
        ))}
      </div>

      <div className={`mannequin360__workspace ${zoomed ? 'is-zoomed' : ''}`}>
        <div
          className="mannequin360__stage"
          tabIndex={0}
          role="slider"
          aria-label={ct('زاویهٔ چرخش مانکن')}
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={Math.round(angle)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          style={{ '--m360-accent': active.accent } as React.CSSProperties}
        >
          <div className="mannequin360__glow" aria-hidden />
          <div className="mannequin360__floor" aria-hidden />
          <div className="mannequin360__model-window" aria-hidden>
            <span className="mannequin360__model-image" style={{ backgroundImage: `url(${modelFrame})` }} />
            {playing && (
              <video key={look} muted playsInline loop autoPlay
                src={`/labs/mannequin-360/${look}-spin.mp4`}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                onLoadedMetadata={({ currentTarget: video }) => {
                  video.currentTime = angle / 360 * video.duration;
                  video.playbackRate = 0.8;
                }}
                onTimeUpdate={({ currentTarget: video }) => {
                  if (video.duration) setRotation(video.currentTime / video.duration * 360);
                }}
              />
            )}
          </div>
          <span className="mannequin360__drag-hint">{ct('برای چرخاندن بکش')}</span>
          <span className="mannequin360__view-badge">{ct('مدل فوتورئال')} · {view}</span>
        </div>

        <aside className="mannequin360__details">
          <span className="mannequin360__detail-label">CURRENT LOOK</span>
          <h4>{ct(active.name)}</h4>
          <p>{ct(active.description)}</p>
          <div className="mannequin360__detail-row">
            <span>{ct('زاویهٔ مشاهده')}</span>
            <strong>{view}</strong>
          </div>
          <div className="mannequin360__detail-row">
            <span>{ct('رنگ نمونه')}</span>
            <span className="mannequin360__swatch"><i style={{ background: active.garment }} />{ct(active.colorLabel)}</span>
          </div>
          <div className="mannequin360__detail-row">
            <span>{ct('منبع نمایش')}</span>
            <strong>{ct('۸ نمای فوتورئال')}</strong>
          </div>
          <button type="button" className="mannequin360__product-link">{ct('مشاهدهٔ محصول')} <ChevronLeft size={16} aria-hidden /></button>
        </aside>
      </div>

      <div className="mannequin360__controls">
        <div className="mannequin360__angle-buttons" aria-label={ct('زاویه‌های از پیش تعیین‌شده')}>
          {ANGLE_BUTTONS.map((value) => (
            <button key={value} type="button" className={Math.abs(nearestAngle(angle) - value) < 1 ? 'is-active' : ''} onClick={() => stopAnd(value)}>
              {value}°
            </button>
          ))}
        </div>
        <div className="mannequin360__actions">
          <button type="button" aria-label={ct('۱۵ درجه به چپ')} onClick={() => stopAnd(rotation - 15)}><ChevronLeft size={18} aria-hidden /></button>
          <button type="button" aria-label={ct(playing ? 'توقف چرخش' : 'شروع چرخش')} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}</button>
          <button type="button" aria-label={ct('۱۵ درجه به راست')} onClick={() => stopAnd(rotation + 15)}><ChevronRight size={18} aria-hidden /></button>
          <button type="button" aria-label={ct('بزرگ‌نمایی')} className={zoomed ? 'is-active' : ''} onClick={() => setZoomed((value) => !value)}><ZoomIn size={16} aria-hidden /></button>
          <button type="button" aria-label={ct('بازگشت به نمای جلو')} onClick={() => stopAnd(0)}><RotateCcw size={16} aria-hidden /></button>
          <Maximize2 size={16} className="mannequin360__max-icon" aria-hidden />
        </div>
      </div>
    </section>
  );
}
