import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getT } from '@/lib/i18n';
import type { StoreBanner } from '@/server/storefront';
import { Parallax, Reveal } from '@/components/ui/motion';
import { AuraMark } from './AuraMark';

/** Mid-page promotional banner (managed in the admin CMS, placement PROMO): gold-sheen card with the offer on navy. */
export async function PromoBanner({ banner }: { banner: StoreBanner | undefined }) {
  const { t } = await getT();
  if (!banner) return null;
  return (
    <section className="container-x mt-16" aria-label={banner.badge || t('home.promo_label')}>
      <Reveal className="relative isolate grid overflow-hidden rounded-hero bg-gold-sheen p-px shadow-glow">
        <div className="relative grid overflow-hidden rounded-[27px] bg-ink md:grid-cols-[1.1fr_1fr]">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,#24406A_0%,#12233A_62%)]" />
          <div className="relative z-10 flex flex-col items-start gap-3 p-8 md:p-12">
            {banner.badge ? <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-gold"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{banner.badge}</span> : null}
            <h2 className="font-serif text-4xl font-medium text-white md:text-6xl"><span className="text-sheen">{banner.title}</span></h2>
            {banner.highlight ? <p className="font-serif text-2xl italic text-cream md:text-3xl">{banner.highlight}</p> : null}
            {banner.subtitle ? <p className="max-w-sm text-sm leading-relaxed text-cream/70">{banner.subtitle}</p> : null}
            <Link href={banner.ctaUrl} className="btn-gold mt-3 px-7 py-3.5">{banner.ctaLabel || t('hero.cta')} <ArrowRight size={15} /></Link>
          </div>
          <div className="relative min-h-[170px] md:min-h-[300px]">
            {banner.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={banner.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center [mask-image:linear-gradient(to_right,transparent,black_30%)]" />
            ) : (
              <Parallax speed={0.12} className="absolute inset-0 grid place-items-center">
                <AuraMark id="am-promo" strokeWidth={1.8} className="h-auto w-[78%] max-w-[420px] opacity-90" />
              </Parallax>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
