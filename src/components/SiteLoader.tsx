'use client';
import { useEffect, useState } from 'react';
import { AuraMark } from '@/components/store/AuraMark';

const MIN_MS = 1900; // long enough to see the emblem being drawn
const KEY = 'ad-splash-seen';

/**
 * Brand splash screen: the emblem is drawn stroke by stroke, then the wordmark fades in.
 * Shown once per browser session (an inline script in <head> sets `loader-skip` on <html> for repeat views, so there is no flash).
 * The CSS animation in globals.css hides it by itself after ~3.2 s even if this component never hydrates.
 */
export function SiteLoader() {
  const [state, setState] = useState<'show' | 'done' | 'gone'>('show');

  useEffect(() => {
    const started = performance.now();
    let hide: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      hide = setTimeout(() => {
        setState('done');
        try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
        hide = setTimeout(() => setState('gone'), 700);
      }, wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => { window.removeEventListener('load', finish); if (hide) clearTimeout(hide); };
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`aura-loader no-print${state === 'done' ? ' is-done' : ''}`} role="img" aria-label="Aura Dili" aria-busy={state === 'show'}>
      <div className="flex flex-col items-center px-6">
        <AuraMark id="am-loader" draw="loader" strokeWidth={2.2} className="h-auto w-[min(62vw,300px)]" />
        <div className="loader-word mt-5 text-center">
          <p className="font-serif text-[2.6rem] font-medium leading-none tracking-wide text-sheen sm:text-6xl">Aura Dili</p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.34em] text-gold/80">Elevate your everyday look</p>
        </div>
        <div className="loader-bar mt-8 h-px w-40 opacity-80" />
      </div>
    </div>
  );
}
