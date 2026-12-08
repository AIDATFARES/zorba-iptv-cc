'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

const SPEED = 38; // px per second

/**
 * Real player screenshots as a sideways strip that drifts on its own (endless
 * loop via a duplicated set), slows nothing and stops on hover, touch, focus,
 * while the lightbox is open or when off-screen. Swipe and arrows work too.
 * Reduced motion: no drift at all. Optional filter chips above (channels page).
 */
export default function ScreenGallery({ filters = false }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const dialogRef = useRef(null);
  const scrollerRef = useRef(null);
  const hold = useRef({ hover: false, touch: false, focus: false, visible: true });
  const pos = useRef(0);

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];
  const loop = [...items, ...items];

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setPlaying(false); return undefined; }
    const io = new IntersectionObserver(([e]) => { hold.current.visible = e.isIntersecting; });
    io.observe(el);
    let raf;
    let last = performance.now();
    pos.current = el.scrollLeft;
    const tick = (t) => {
      const dt = Math.min(64, t - last) / 1000;
      last = t;
      const h = hold.current;
      if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft; // user scrolled
      if (playing && !open && !h.hover && !h.touch && !h.focus && h.visible) {
        const half = el.scrollWidth / 2;
        pos.current += SPEED * dt;
        if (half > 0 && pos.current >= half) pos.current -= half;
        el.scrollLeft = Math.round(pos.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [playing, open, filter]);

  const nudge = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const tile = el.querySelector('li');
    el.scrollBy({ left: dir * ((tile?.offsetWidth || 300) + 14), behavior: 'smooth' });
  };

  const show = (i) => { setIndex(i % count); setOpen(true); };
  const touchTimer = useRef(null);

  return (
    <div className="strip">
      <div className="strip__bar">
        {filters ? (
          <div className="mosaic__filters" role="group" aria-label="Filter screenshots">
            {screenFilters.map((f) => {
              const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
              return (
                <button key={f.id} type="button" className={`chip${filter === f.id ? ' chip--active' : ''}`} aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setIndex(0); pos.current = 0; if (scrollerRef.current) scrollerRef.current.scrollLeft = 0; }}>
                  {f.label} <span className="chip__count">{n}</span>
                </button>
              );
            })}
          </div>
        ) : <span />}
        <div className="strip__controls">
          <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="round-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the moving strip' : 'Play the moving strip'} aria-pressed={!playing}>
            {playing ? <span className="strip__pause" aria-hidden="true" /> : <Icon name="play" />}
          </button>
          <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="strip__viewport"
        onMouseEnter={() => { hold.current.hover = true; }}
        onMouseLeave={() => { hold.current.hover = false; }}
        onTouchStart={() => { clearTimeout(touchTimer.current); hold.current.touch = true; }}
        onTouchEnd={() => { touchTimer.current = setTimeout(() => { hold.current.touch = false; }, 2500); }}
        onFocus={() => { hold.current.focus = true; }}
        onBlur={() => { hold.current.focus = false; }}
      >
        <ul className="strip__track" key={filter}>
          {loop.map((s, i) => {
            const [w, h] = screenSize(s.image);
            const dup = i >= count;
            return (
              <li key={`${s.id}-${i}`} className="strip__tile" aria-hidden={dup ? 'true' : undefined}>
                <button type="button" onClick={() => show(i)} tabIndex={dup ? -1 : undefined} aria-label={`Preview screenshot: ${s.title}`}>
                  <span className="mosaic__media">
                    <Image src={s.image} alt={dup ? '' : `Zorba IPTV player screenshot: ${s.title}`} width={w} height={h} sizes="320px" loading={i < 4 ? 'eager' : 'lazy'} unoptimized />
                    <span className="mosaic__tag"><span className="live-dot" aria-hidden="true" /> {s.tag}</span>
                  </span>
                  <span className="mosaic__body">
                    <span className="mosaic__title">{s.title}</span>
                    <span className="mosaic__meta">
                      <span className="mosaic__real"><Icon name="check" />Real player screenshot</span>
                      <span className="mosaic__cta">Tap to enlarge →</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`Zorba IPTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
