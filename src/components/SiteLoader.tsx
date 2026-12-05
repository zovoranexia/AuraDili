'use client';
import { useEffect, useState } from 'react';

const MIN_MS = 1900; // long enough to see the logo being revealed
const KEY = 'ad-splash-seen';

/**
 * Brand splash screen: the real Aura Dili logo is revealed with a soft gold light sweep on navy.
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
      <div className="relative flex flex-col items-center px-6">
        <span aria-hidden="true" className="loader-glow absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-[58%] rounded-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/logo-full.png" alt="" width={760} height={380} className="loader-logo relative h-auto w-[min(78vw,420px)]" />
        <div className="loader-bar mt-8 h-px w-40 opacity-80" />
      </div>
    </div>
  );
}
