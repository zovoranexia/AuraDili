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

/**
 * Manifesto text whose words light up one by one as it scrolls into view (scroll-linked, no layout shift).
 * Without JavaScript, or with prefers-reduced-motion, every word is fully visible (see .scroll-words in globals.css).
 */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // 0 when the paragraph's top is at 90% of the viewport height, 1 when it has travelled up to about 25%
      const p = Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.65)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="scroll-word" style={{ ['--i' as string]: ((i / words.length) * 0.9).toFixed(3) } as React.CSSProperties}>{w}{' '}</span>
      ))}
    </p>
  );
}
