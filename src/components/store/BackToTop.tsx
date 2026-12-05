'use client';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useT } from '@/components/I18nProvider';

const R = 22;
const CIRC = 2 * Math.PI * R;

/**
 * Floating "Back to top" button: appears after scrolling down, scrolls smoothly (instantly when the user prefers reduced motion).
 * A gold ring around it fills as you read down the page, a soft glow pulses behind it, and on hover it lifts while the arrow bounces.
 */
export function BackToTop() {
  const t = useT();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setShow(window.scrollY > 480);
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  function toTop() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // keyboard / screen-reader users: continue from the top of the page instead of staying on a now-hidden button
    (document.getElementById('main') as HTMLElement | null)?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t('common.back_to_top')}
      title={t('common.back_to_top')}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`btt no-print group fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full text-gold transition duration-300 ease-out focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span aria-hidden="true" className="btt-glow absolute inset-0 rounded-full" />
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ink shadow-[0_8px_22px_-6px_rgba(0,0,0,.55)] ring-1 ring-gold/25 transition duration-300 group-hover:-translate-y-1 group-hover:bg-ink-soft group-hover:ring-gold/60 group-hover:shadow-[0_0_0_1px_rgba(201,165,106,.5),0_14px_30px_-8px_rgba(201,165,106,.6)] group-active:translate-y-0 group-active:scale-95" />
      <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute inset-0 h-full w-full -rotate-90 transition duration-300 group-hover:-translate-y-1">
        <circle cx="24" cy="24" r={R} fill="none" stroke="rgba(201,165,106,.18)" strokeWidth="2" />
        <circle cx="24" cy="24" r={R} fill="none" stroke="#C9A56A" strokeWidth="2" strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - progress)} className="transition-[stroke-dashoffset] duration-150" />
      </svg>
      <ArrowUp size={20} strokeWidth={2.2} aria-hidden="true" className="btt-arrow relative transition duration-300 group-hover:-translate-y-1.5 group-active:translate-y-0" />
    </button>
  );
}
