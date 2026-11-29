'use client';

import { useCt } from '@/lib/content-i18n/client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, CircleCheck, Info, Minus, Pause, Play, Plus, ShoppingCart, Trash2, Volume2, VolumeX, X } from 'lucide-react';
import { formatTomanFa, type DemoReel } from '@/config/products/shoppable-reels';
import { track } from '@/lib/analytics';
import DemoProductCard from './DemoProductCard';
import { ProductGlyph, ProductThumb, toneStyle } from './ReelSurface';

interface CartLine {
  key: string;
  reelId: string;
  option: string | null;
  qty: number;
}

interface Props {
  reels: DemoReel[];
}

export const DEMO_SELECT_EVENT = 'labs:demo-select';

/**
 * دموی تعاملی Shoppable Reels.
 * - فقط ویدئوی فعال src می‌گیرد؛ بقیه فقط پوستر دارند (بارگذاری تنبل).
 * - خارج از دید یا در تب پنهان، ویدئو متوقف می‌شود.
 * - سبد خرید کاملاً محلی و جدا از خرید واقعی است.
 */
export default function ShoppableReelsDemo({ reels }: Props) {
  const ct = useCt();
  const money = (toman: number) => (ct.isFa ? ct.l(formatTomanFa(toman)) : `$${Math.round(toman / 100000).toLocaleString(ct.num)}`);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [flash, setFlash] = useState<{ kind: 'play' | 'pause'; id: number } | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [bump, setBump] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const openedRef = useRef(false);
  const playedRef = useRef<Set<string>>(new Set());
  const swipe = useRef<{ x: number; y: number; t: number } | null>(null);

  const reel = reels[index];
  const hasVideo = Boolean(reel.video);
  const rtl = true; // صفحه فقط فارسی (RTL) است

  /* reduced motion */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  /* in-view tracking + demo_opened */
  useEffect(() => {
    const el = playerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !openedRef.current) {
          openedRef.current = true;
          track('demo_opened');
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* pause when tab hidden */
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) videoRefs.current.forEach((v) => v?.pause());
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  /* external selection (hero cards) */
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      const i = reels.findIndex((r) => r.id === id);
      if (i >= 0) {
        setIndex(i);
        setUserPaused(false);
      }
    };
    window.addEventListener(DEMO_SELECT_EVENT, onSelect);
    return () => window.removeEventListener(DEMO_SELECT_EVENT, onSelect);
  }, [reels]);

  /* drive playback of the active video only */
  const shouldPlay = hasVideo && inView && !userPaused && !reduced;
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i !== index) {
        v.pause();
        v.currentTime = 0;
      }
    });
    const v = videoRefs.current[index];
    if (!v) {
      setPlaying(false);
      return;
    }
    v.muted = muted;
    if (shouldPlay) {
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [index, shouldPlay, muted]);

  /* reset bars on reel change */
  useEffect(() => {
    barRefs.current.forEach((b, i) => {
      if (b) b.style.width = i < index ? '100%' : '0%';
    });
  }, [index]);

  /* progress via rAF while playing */
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = videoRefs.current[index];
      const bar = barRefs.current[index];
      if (v && bar && v.duration) bar.style.width = `${(v.currentTime / v.duration) * 100}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, index]);

  const go = useCallback(
    (next: number) => {
      const n = (next + reels.length) % reels.length;
      setIndex(n);
    },
    [reels.length],
  );

  const togglePlay = () => {
    const v = videoRefs.current[index];
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => undefined);
      setFlash((f) => ({ kind: 'play', id: (f?.id ?? 0) + 1 }));
    } else {
      setUserPaused(true);
      v.pause();
      setFlash((f) => ({ kind: 'pause', id: (f?.id ?? 0) + 1 }));
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, t: Date.now() };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - s.t < 800) {
      // RTL: کشیدن به راست = ریلز بعدی
      const forward = rtl ? dx > 0 : dx < 0;
      go(index + (forward ? 1 : -1));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index + (rtl ? 1 : -1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + (rtl ? -1 : 1));
    } else if (e.key === ' ' && e.target === e.currentTarget && hasVideo) {
      e.preventDefault();
      togglePlay();
    }
  };

  const selectProduct = () => {
    track('product_selected', { reel: reel.id });
    const panel = panelRef.current;
    if (!panel) return;
    if (window.matchMedia('(max-width: 860px)').matches) {
      panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    panel.focus({ preventScroll: true });
  };

  const addToCart = (r: DemoReel, option: string | null, qty: number) => {
    const key = `${r.id}:${option ?? ''}`;
    setOrdered(false);
    setCart((c) => {
      const found = c.find((l) => l.key === key);
      if (found) return c.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l));
      return [...c, { key, reelId: r.id, option, qty }];
    });
    setBump((b) => b + 1);
    track('demo_add_to_cart', { reel: r.id, qty });
  };

  const count = cart.reduce((n, l) => n + l.qty, 0);
  const total = cart.reduce((n, l) => n + l.qty * (reels.find((r) => r.id === l.reelId)?.priceToman ?? 0), 0);

  const openCart = () => {
    drawerRef.current?.showModal();
    setCartOpen(true);
  };
  const closeCart = () => {
    drawerRef.current?.close();
  };

  const submitDemoOrder = () => {
    setOrdered(true);
    setCart([]);
  };

  const trackStyle = useMemo(() => ({ transform: `translateX(${(rtl ? 1 : -1) * index * 100}%)` }), [index, rtl]);

  return (
    <section id="demo" ref={sectionRef} className="lb-sec lb-demo" aria-labelledby="lb-demo-title">
      <div className="lb-wrap">
        <div className="lb-demo__stage">
          <div className="lb-demo__top">
            <div>
              <h2 className="lb-h2" id="lb-demo-title">
                {ct("خودت امتحانش کن")}
              </h2>
              <p className="lb-demo__note">
                <Info size={15} aria-hidden />
                {ct("این بخش، دموی تعاملی محصول است. نام‌ها و قیمت‌ها نمونه‌اند و هیچ خریدی انجام نمی‌شود.")}
              </p>
            </div>
            <button
              ref={cartBtnRef}
              type="button"
              className="lb-btn lb-btn--ghost lb-btn--sm lb-cartbtn"
              onClick={openCart}
              aria-label={ct.t("سبد خرید آزمایشی، ${count.toLocaleString(ct.num)} کالا", [count.toLocaleString(ct.num)])}
            >
              <ShoppingCart size={18} aria-hidden />
              {ct("سبد آزمایشی")}
              {count > 0 && (
                <span key={bump} className="lb-cartbtn__count lb-cartbtn__count--bump lb-num" aria-hidden>
                  {count.toLocaleString(ct.num)}
                </span>
              )}
            </button>
          </div>

          <div className="lb-demo__grid">
            {/* Player */}
            <div className="lb-demo__player-col">
              <div
                ref={playerRef}
                className="lb-player"
                role="region"
                aria-roledescription={ct("کاروسل")}
                aria-label={ct.t("ریلز ${(index + 1).toLocaleString(ct.num)} از ${reels.length.toLocaleString(ct.num)}: ${reel.product}", [(index + 1).toLocaleString(ct.num), reels.length.toLocaleString(ct.num), reel.product])}
                tabIndex={0}
                onKeyDown={onKeyDown}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipe.current = null)}
              >
                <div className="lb-player__bars" aria-hidden>
                  {reels.map((r, i) => (
                    <span key={r.id} className={`lb-player__bar${i < index ? ' lb-player__bar--done' : ''}`}>
                      <i ref={(el) => { barRefs.current[i] = el; }} />
                    </span>
                  ))}
                </div>

                <div className="lb-player__ctl">
                  <button
                    type="button"
                    onClick={togglePlay}
                    disabled={!hasVideo}
                    aria-label={playing ? ct('توقف ویدئو') : ct('پخش ویدئو')}
                  >
                    {playing ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    disabled={!hasVideo}
                    aria-label={muted ? ct('روشن کردن صدا') : ct('قطع صدا')}
                    aria-pressed={!muted}
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                </div>

                <div className="lb-player__track" style={trackStyle}>
                  {reels.map((r, i) => {
                    const active = i === index;
                    return (
                      <div
                        key={r.id}
                        className="lb-player__slide"
                        aria-hidden={!active}
                        // غیرفعال‌سازی فوکوس اسلایدهای پنهان
                        {...(!active ? { inert: true } : {})}
                      >
                        <div className="lb-reel" style={toneStyle(r)}>
                          {r.video ? (
                            <video
                              ref={(el) => { videoRefs.current[i] = el; }}
                              src={active ? r.video : undefined}
                              poster={r.poster}
                              muted
                              playsInline
                              preload={active ? 'metadata' : 'none'}
                              onPlay={() => {
                                if (!active) return;
                                setPlaying(true);
                                if (!playedRef.current.has(r.id)) {
                                  playedRef.current.add(r.id);
                                  track('reel_played', { reel: r.id });
                                }
                              }}
                              onPause={() => active && setPlaying(false)}
                              onEnded={() => {
                                if (active) go(index + 1);
                              }}
                              aria-label={ct.t("ویدئوی ${r.product}", [r.product])}
                            />
                          ) : (
                            <div className="lb-reel__placeholder">
                              <span className="lb-reel__glyph">
                                <ProductGlyph id={r.id} />
                              </span>
                              <span className="lb-reel__missing">{ct("ویدئوی نمونه به‌زودی اضافه می‌شود")}</span>
                            </div>
                          )}
                          <span className="lb-reel__shade" />
                          <span className="lb-reel__demo-flag">{ct("دادهٔ دمو")}</span>
                          {(r.caption || r.credit) && (
                            <span className="lb-reel__meta">
                              {r.caption && <span className="lb-reel__caption">{r.caption}</span>}
                              {r.credit && (
                                <a
                                  className="lb-reel__credit"
                                  href={r.credit.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={active ? 0 : -1}
                                >
                                  {ct("ویدئو: ")}<span className="lb-latin">{r.credit.author} / Pexels</span>
                                </a>
                              )}
                            </span>
                          )}
                          <button
                            type="button"
                            className="lb-reel__chip"
                            onClick={selectProduct}
                            tabIndex={active ? 0 : -1}
                            aria-label={ct.t("مشاهدهٔ محصول: ${r.product}، ${formatTomanFa(r.priceToman)}", [r.product, ct.isFa ? formatTomanFa(r.priceToman) : money(r.priceToman)])}
                          >
                            <ProductThumb reel={r} className="lb-reel__chip-thumb" />
                            <span className="lb-reel__chip-text">
                              <span className="lb-reel__chip-name">{r.product}</span>
                              <span className="lb-reel__chip-price lb-num">{money(r.priceToman)}</span>
                            </span>
                            <span className="lb-reel__chip-add" aria-hidden>
                              <Plus size={18} />
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="lb-player__tap"
                  onClick={togglePlay}
                  disabled={!hasVideo}
                  tabIndex={-1}
                  aria-hidden
                />
                {flash && (
                  <span key={flash.id} className="lb-player__flash" onAnimationEnd={() => setFlash(null)} aria-hidden>
                    {flash.kind === 'play' ? <Play size={26} /> : <Pause size={26} />}
                  </span>
                )}
              </div>

              <div className="lb-player__nav">
                <button type="button" className="lb-iconbtn" onClick={() => go(index - 1)} aria-label={ct("ریلز قبلی")}>
                  <ChevronRight size={20} />
                </button>
                <span className="lb-num" aria-live="polite">
                  {(index + 1).toLocaleString(ct.num)} / {reels.length.toLocaleString(ct.num)}
                </span>
                <button type="button" className="lb-iconbtn" onClick={() => go(index + 1)} aria-label={ct("ریلز بعدی")}>
                  <ChevronLeft size={20} />
                </button>
              </div>
            </div>

            {/* Product panel */}
            <div className="lb-demo__panel-col">
              <DemoProductCard key={reel.id} reel={reel} onAdd={addToCart} panelRef={panelRef} />
            </div>

            {/* Rail */}
            <div className="lb-demo__rail-col">
              <div className="lb-rail" role="group" aria-label={ct("همهٔ ریلزهای دمو")} data-lenis-prevent>
                {reels.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    className="lb-rail__item"
                    style={toneStyle(r)}
                    aria-current={i === index}
                    aria-label={ct.t("نمایش ریلز ${r.product}", [r.product])}
                    onClick={() => {
                      setIndex(i);
                      setUserPaused(false);
                    }}
                  >
                    {r.poster ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.poster} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <span className="lb-rail__glyph" aria-hidden>
                        <ProductGlyph id={r.id} size={30} />
                      </span>
                    )}
                    <span className="lb-rail__label">{r.product}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo cart drawer */}
      <dialog
        ref={drawerRef}
        className="lb-drawer"
        aria-labelledby="lb-cart-title"
        onClose={() => {
          setCartOpen(false);
          cartBtnRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeCart();
        }}
      >
        {cartOpen && (
          <div className="lb-drawer__sheet">
            <div className="lb-drawer__head">
              <h3 id="lb-cart-title">{ct("سبد خرید آزمایشی")}</h3>
              <button type="button" className="lb-iconbtn" onClick={closeCart} aria-label={ct("بستن سبد")}>
                <X size={18} />
              </button>
            </div>

            <div className="lb-drawer__body" data-lenis-prevent>
              {ordered ? (
                <div className="lb-drawer__done" role="status">
                  <span className="lb-drawer__done-icon">
                    <CircleCheck size={30} aria-hidden />
                  </span>
                  <h4>{ct("سفارش آزمایشی ثبت شد")}</h4>
                  <p>{ct("این فقط دمو بود؛ هیچ پرداخت یا سفارش واقعی ثبت نشد. روی سایت تو، مشتری از همین‌جا به صفحهٔ پرداخت فروشگاه می‌رود.")}</p>
                </div>
              ) : cart.length === 0 ? (
                <div className="lb-drawer__empty">
                  <ShoppingCart size={40} aria-hidden />
                  <p>{ct("سبد خالی است. از روی یکی از ریلزها محصولی انتخاب کن و به سبد اضافه کن.")}</p>
                </div>
              ) : (
                <ul>
                  {cart.map((l) => {
                    const r = reels.find((x) => x.id === l.reelId)!;
                    return (
                      <li key={l.key} className="lb-line">
                        <ProductThumb reel={r} className="lb-reel__chip-thumb" />
                        <div className="lb-line__info">
                          <div className="lb-line__name">{r.product}</div>
                          <div className="lb-line__meta lb-num">
                            {l.option ? ct.t("سایز ${l.option}، ", [l.option]) : ''}
                            {money(r.priceToman * l.qty)}
                          </div>
                        </div>
                        <div className="lb-qty" role="group" aria-label={ct.t("تعداد ${r.product}", [r.product])}>
                          <button
                            type="button"
                            aria-label={ct("افزایش")}
                            disabled={l.qty >= 9}
                            onClick={() => setCart((c) => c.map((x) => (x.key === l.key ? { ...x, qty: x.qty + 1 } : x)))}
                          >
                            <Plus size={14} />
                          </button>
                          <output className="lb-num">{l.qty.toLocaleString(ct.num)}</output>
                          <button
                            type="button"
                            aria-label={l.qty === 1 ? ct('حذف از سبد') : ct('کاهش')}
                            onClick={() =>
                              setCart((c) =>
                                l.qty === 1 ? c.filter((x) => x.key !== l.key) : c.map((x) => (x.key === l.key ? { ...x, qty: x.qty - 1 } : x)),
                              )
                            }
                          >
                            {l.qty === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="lb-drawer__foot">
              {ordered ? (
                <>
                  <a href="#pricing" className="lb-btn lb-btn--primary lb-btn--block" onClick={closeCart}>
                    {ct("مشاهده پلن‌ها")}
                  </a>
                  <button type="button" className="lb-btn lb-btn--ghost lb-btn--block" onClick={closeCart}>
                    {ct("ادامهٔ دمو")}
                  </button>
                </>
              ) : (
                <>
                  <div className="lb-drawer__total">
                    <span>{ct("جمع نمونه")}</span>
                    <span className="lb-num">{money(total)}</span>
                  </div>
                  <button type="button" className="lb-btn lb-btn--ink lb-btn--block" disabled={cart.length === 0} onClick={submitDemoOrder}>
                    {ct("ثبت سفارش آزمایشی")}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
