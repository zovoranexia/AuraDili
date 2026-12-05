'use client';
import { useEffect, useRef } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll reveal: fades + lifts the children in the first time they enter the viewport.
 * Hidden-until-revealed only applies when JS runs (`.js` on <html>, see globals.css), so content never stays invisible.
 */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: React.ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'li' | 'ul' | 'header' }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || typeof IntersectionObserver === 'undefined') { el.classList.add('is-in'); return; }
    const io = new IntersectionObserver((entries) => {
      // also reveal elements that were scrolled past (or restored above the fold) so nothing stays invisible
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style = delay ? ({ ['--reveal-delay' as string]: `${delay}ms` } as React.CSSProperties) : undefined;
  return <Tag ref={ref as never} className={`reveal ${className}`} style={style}>{children}</Tag>;
}

/**
 * Parallax layer: moves vertically at `speed` × the scroll distance while it is near the viewport
 * (0.2 = drifts slower than the page, negative = faster). Disabled for prefers-reduced-motion.
 */
export function Parallax({ children, speed = 0.2, className = '', style }: { children?: React.ReactNode; speed?: number; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    let visible = true;
    const update = () => {
      raf = 0;
      if (!visible) return;
      const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
      // distance of the parent's centre from the viewport centre -> 0 when centred, so layers line up in the middle of the screen
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
      el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); }, { rootMargin: '200px 0px' })
      : null;
    io?.observe(el.parentElement ?? el);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); io?.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [speed]);
  return <div ref={ref} className={`parallax ${className}`} style={style}>{children}</div>;
}
