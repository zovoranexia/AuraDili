import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { formatUSD } from '@/lib/money';
import type { StoreBanner } from '@/server/storefront';
import type { ProductCard } from '@/server/catalog';
import { Parallax, Reveal } from '@/components/ui/motion';

// where each of the (up to three) product tiles sits in the collage, and how it is tilted
const TILES = [
  { pos: 'left-[27%] top-[5%] w-[40%]', tilt: '-rotate-3', speed: 0.06 },
  { pos: 'left-[7%] bottom-[7%] w-[30%] md:left-[1%] md:bottom-[4%]', tilt: 'rotate-[5deg]', speed: -0.05 },
  { pos: 'right-[7%] top-[26%] w-[29%] md:right-[2%] md:top-[22%] md:w-[31%]', tilt: 'rotate-[4deg]', speed: 0.12 },
] as const;

/**
 * Mid-page promotional banner (managed in the admin CMS, placement PROMO).
 * Navy card with a gold hairline, a faint dot grid, a slow light sweep and a collage of real products on the right.
 * Falls back to the banner's own photo, then to the logo emblem, when there are no product photos.
 */
export async function PromoBanner({ banner, products = [] }: { banner: StoreBanner | undefined; products?: ProductCard[] }) {
  const { t } = await getT();
  if (!banner) return null;
  const tiles = products.filter((p) => p.image).slice(0, TILES.length);
  return (
    <section className="container-x mt-16" aria-label={banner.badge || t('home.promo_label')}>
      <Reveal className="relative isolate grid overflow-hidden rounded-hero bg-gold-sheen p-px shadow-glow">
        <div className="relative grid overflow-hidden rounded-[27px] bg-ink md:grid-cols-[1fr_1.05fr]">
          {/* depth: glow, dot grid fading to the right, rings, light sweep */}
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_45%,#2C4A7C_0%,#16294A_45%,#12233A_75%)]" />
          <div aria-hidden="true" className="absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(201,165,106,.28)_1px,transparent_1.6px)] [background-size:22px_22px] [mask-image:linear-gradient(100deg,black,transparent_62%)]" />
          <Parallax speed={0.1} className="pointer-events-none absolute inset-0">
            <span className="absolute -left-16 -top-20 h-64 w-64 rounded-full border border-gold/15" />
            <span className="absolute -bottom-24 left-[34%] h-72 w-72 rounded-full border border-gold/10" />
            <span className="absolute right-[38%] top-[16%] h-2 w-2 rounded-full bg-gold/70" />
            <span className="absolute bottom-[20%] right-[8%] h-1.5 w-1.5 rounded-full bg-rose/70" />
          </Parallax>
          <span aria-hidden="true" className="promo-sweep pointer-events-none absolute -inset-y-4 left-0 w-1/5 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

          <div className="relative z-10 flex flex-col items-start gap-3 p-8 md:p-12">
            {banner.badge ? <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-gold backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{banner.badge}</span> : null}
            <h2 className="font-serif text-5xl font-medium leading-none text-white md:text-7xl"><span className="text-sheen">{banner.title}</span></h2>
            {banner.highlight ? <p className="font-serif text-2xl italic text-cream md:text-3xl">{banner.highlight}</p> : null}
            {banner.subtitle ? <p className="max-w-sm text-sm leading-relaxed text-cream/70">{banner.subtitle}</p> : null}
            <Link href={banner.ctaUrl} className="btn-gold mt-3 px-7 py-3.5">{banner.ctaLabel || t('hero.cta')} <ArrowRight size={15} /></Link>
          </div>

          <div className="relative min-h-[320px] md:min-h-[380px]">
            {tiles.length ? (
              tiles.map((p, i) => (
                <Parallax key={p.id} speed={TILES[i].speed} className={`absolute ${TILES[i].pos}`}>
                  <Link href={`/product/${p.slug}`} className={`group relative block aspect-[4/5] overflow-hidden rounded-[0.9rem] rounded-br-[2.5rem] rounded-tl-[2.5rem] shadow-[0_24px_44px_-20px_rgba(0,0,0,.75)] ring-1 ring-gold/50 transition duration-500 hover:z-10 hover:-translate-y-1.5 hover:ring-gold ${TILES[i].tilt}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image!} alt={p.name} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                    <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 text-[11px] font-semibold text-white">
                      <span className="rounded-full bg-ink/75 px-2.5 py-1 backdrop-blur">{formatUSD(p.priceCents)}</span>
                      {p.discountPercent > 0 ? <span className="hidden rounded-full bg-gold-sheen px-2 py-1 text-ink sm:inline">-{p.discountPercent}%</span> : null}
                    </span>
                  </Link>
                </Parallax>
              ))
            ) : banner.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={banner.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center [mask-image:linear-gradient(to_right,transparent,black_30%)]" />
            ) : (
              <Parallax speed={0.12} className="absolute inset-0 grid place-items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/brand/mark.png" alt="" width={405} height={155} loading="lazy" className="h-auto w-[80%] max-w-[400px] drop-shadow-[0_8px_30px_rgba(201,165,106,.3)]" />
              </Parallax>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
