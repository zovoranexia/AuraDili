'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Headset, ShieldCheck, Truck } from 'lucide-react';
import { useT } from '@/components/I18nProvider';
import { Parallax } from '@/components/ui/motion';
import type { StoreBanner } from '@/lib/client/types';

/**
 * Full-bleed navy hero with parallax layers. Slides come from the database (admin CMS banners):
 * a slide with a photo shows it in a gold-framed arch, a slide without one shows the animated Aura Dili emblem.
 * Auto-advances, pauses on hover/focus, swipeable, respects prefers-reduced-motion.
 */
export function HeroSlider({ banners }: { banners: StoreBanner[] }) {
  const t = useT();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const n = banners.length;
  const cur = n ? idx % n : 0; // banners can shrink after a refresh while idx points past the end

  const go = useCallback((i: number) => setIdx(((i % n) + n) % n), [n]);
  useEffect(() => {
    if (n < 2 || paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const h = setInterval(() => setIdx((i) => (i + 1) % n), 7000);
    return () => clearInterval(h);
  }, [n, paused]);

  if (!n) return null;
  const trust = [
    { icon: <Truck size={22} strokeWidth={1.5} />, title: t('hero.trust_delivery_title'), sub: t('hero.trust_delivery_sub') },
    { icon: <ShieldCheck size={22} strokeWidth={1.5} />, title: t('hero.trust_payment_title'), sub: t('hero.trust_payment_sub') },
    { icon: <Headset size={22} strokeWidth={1.5} />, title: t('hero.trust_support_title'), sub: t('hero.trust_support_sub') },
  ];

  return (
    <section
      aria-roledescription="carousel" aria-label={t('hero.label')}
      className="relative isolate overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current != null) { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); touch.current = null; } }}
    >
      {/* depth: base glow, giant faint emblem (slow), gold rings (medium), dust (fast) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_38%,#24406A_0%,#12233A_52%,#0B1626_100%)]" />
      <Parallax speed={0.3} className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -left-24 top-[58%] h-72 w-72 rounded-full border border-gold/15" />
        <span className="absolute -left-10 top-[64%] h-44 w-44 rounded-full border border-gold/10" />
        <span className="absolute right-[7%] top-[14%] h-3 w-3 rounded-full bg-gold/70 blur-[1px]" />
        <span className="absolute bottom-[22%] right-[24%] h-2 w-2 rounded-full bg-rose/70" />
        <span className="absolute left-[44%] top-[12%] h-1.5 w-1.5 rounded-full bg-gold/60" />
      </Parallax>
      <Parallax speed={-0.1} className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute left-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-gold/50" />
        <span className="absolute bottom-[18%] right-[40%] h-2.5 w-2.5 rounded-full bg-gold/25" />
        <span className="absolute bottom-[34%] right-[3%] h-1.5 w-1.5 rounded-full bg-rose/50" />
      </Parallax>

      <div className="container-x">
        <div className="grid">
          {banners.map((b, i) => {
            const active = i === cur;
            const H = i === 0 ? 'h1' : 'h2';
            return (
              <div key={b.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${n}`} aria-hidden={!active} inert={!active}
                className={`col-start-1 row-start-1 grid items-center gap-8 pb-20 pt-10 transition-opacity duration-700 sm:pb-32 md:min-h-[620px] md:grid-cols-[1.08fr_.92fr] md:gap-10 md:pt-8 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
                <div className="relative z-10 flex flex-col gap-5 md:pr-6">
                  {b.badge ? <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-white/[0.06] px-3.5 py-1 text-xs font-medium tracking-wide text-gold backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{b.badge}</span> : null}
                  <H className="font-serif text-[2.7rem] font-medium leading-[1.02] text-white [text-wrap:balance] sm:text-6xl lg:text-7xl">
                    {b.title}
                    {b.highlight ? <><br /><em className="text-sheen font-normal italic">{b.highlight}</em></> : null}
                  </H>
                  {b.subtitle ? <p className="max-w-lg text-[15px] leading-relaxed text-cream/75 sm:text-base">{b.subtitle}</p> : null}
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <Link href={b.ctaUrl} className="btn-gold px-7 py-3.5" tabIndex={active ? 0 : -1}>{b.ctaLabel || t('hero.cta')} <ArrowRight size={16} /></Link>
                    <Link href="/categories" className="btn-outline-light px-6 py-3.5" tabIndex={active ? 0 : -1}>{t('home.categories_all')}</Link>
                  </div>
                </div>

                <div className="relative mx-auto w-full max-w-[240px] sm:max-w-[320px] md:max-w-[460px]" aria-hidden={b.image ? undefined : true}>
                  {b.image ? (
                    <div className="relative px-3 pb-6 pt-2">
                      {/* the frame echoes the leaf of the logo: opposite corners are generously rounded */}
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 bottom-6 top-2">
                        <span className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[1.25rem] rounded-br-[6rem] rounded-tl-[6rem] border border-gold/55 md:-translate-x-5 md:translate-y-5" />
                        <span className="absolute -left-6 top-1/3 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(217,167,142,.35),rgba(217,167,142,0)_70%)] blur-xl" />
                      </div>
                      <Parallax speed={-0.05}>
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] rounded-br-[6rem] rounded-tl-[6rem] shadow-[0_30px_60px_-24px_rgba(0,0,0,.7)] ring-1 ring-gold/40">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={b.image} alt="" className="h-full w-full object-cover object-top" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} />
                          <div className="absolute inset-0 bg-gradient-to-tr from-ink/55 via-transparent to-gold/10" />
                        </div>
                      </Parallax>
                      {/* floating glass card, links to the slide's call to action */}
                      <Link href={b.ctaUrl} tabIndex={active ? 0 : -1} className="glass animate-float-slow absolute -left-3 bottom-10 flex items-center gap-3 rounded-2xl !border-white/15 !bg-ink/75 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,.7)] backdrop-blur-xl transition hover:!border-gold/60 sm:-left-8">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink ring-1 ring-gold/40">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/brand/mark.png" alt="" width={405} height={155} className="h-auto w-6" />
                        </span>
                        <span className="text-xs leading-tight">
                          <span className="block font-semibold text-white">{b.badge || 'Aura Dili'}</span>
                          <span className="text-gold">{b.ctaLabel || t('hero.cta')} &rarr;</span>
                        </span>
                      </Link>
                    </div>
                  ) : (
                    <div className="relative aspect-square">
                      <div className="orbit absolute inset-0 rounded-full border border-dashed border-gold/25" />
                      <div className="orbit-rev absolute inset-[9%] rounded-full border border-gold/20"><span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(201,165,106,.6)]" /></div>
                      <div className="absolute inset-[6%] grid place-items-center rounded-full bg-[radial-gradient(circle,rgba(201,165,106,.22),rgba(201,165,106,0)_68%)]">
                        {/* the real emblem from the logo artwork */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/brand/mark.png" alt="" width={405} height={155} className="animate-float-slow h-auto w-[86%] drop-shadow-[0_8px_30px_rgba(201,165,106,.35)]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {n > 1 ? (
        <div className="container-x pointer-events-none absolute inset-x-0 bottom-6 z-20 flex items-center justify-between sm:bottom-[7.25rem]">
          <div className="pointer-events-auto flex gap-2" role="tablist" aria-label={t('hero.label')}>
            {banners.map((b, i) => (
              <button key={b.id} type="button" role="tab" aria-selected={i === cur} aria-label={t('hero.goto', { n: i + 1 })} onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === cur ? 'w-9 bg-gold-sheen' : 'w-2 bg-white/30 hover:bg-white/60'}`} />
            ))}
          </div>
          <div className="pointer-events-auto flex gap-2">
            <button type="button" onClick={() => go(cur - 1)} aria-label={t('hero.prev')} className="glass grid h-10 w-10 place-items-center rounded-full text-cream hover:border-gold/60 hover:text-gold"><ChevronLeft size={20} /></button>
            <button type="button" onClick={() => go(cur + 1)} aria-label={t('hero.next')} className="glass grid h-10 w-10 place-items-center rounded-full text-cream hover:border-gold/60 hover:text-gold"><ChevronRight size={20} /></button>
          </div>
        </div>
      ) : null}

      {/* trust strip, docked to the bottom of the hero (desktop/tablet) */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-white/10 bg-ink-deep/60 backdrop-blur-md sm:block">
        <ul className="container-x grid grid-cols-3 gap-6 py-4">
          {trust.map((x) => (
            <li key={x.title} className="flex items-center gap-3 text-cream/80">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">{x.icon}</span>
              <span className="text-xs leading-tight"><span className="block text-[13px] font-semibold text-white">{x.title}</span>{x.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
