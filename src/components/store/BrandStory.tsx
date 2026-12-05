import Link from 'next/link';
import { ArrowRight, Gem, MapPin, ShieldCheck } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { Parallax, Reveal, ScrollWords } from '@/components/ui/motion';

/**
 * Brand band on navy, deliberately photo-free so it does not repeat the hero: a slow marquee of the tagline,
 * a large manifesto whose words light up as you scroll, and the three brand promises in a numbered row.
 */
export async function BrandStory() {
  const { t } = await getT();
  const pillars = [
    { icon: <ShieldCheck size={20} strokeWidth={1.5} />, title: t('home.story_p1_title'), text: t('home.story_p1_text') },
    { icon: <MapPin size={20} strokeWidth={1.5} />, title: t('home.story_p2_title'), text: t('home.story_p2_text') },
    { icon: <Gem size={20} strokeWidth={1.5} />, title: t('home.story_p3_title'), text: t('home.story_p3_text') },
  ];
  const slogan = t('home.story_title').replace(/\.$/, '');
  return (
    <section className="relative isolate mt-20 overflow-hidden bg-ink pb-20 text-white md:pb-28" aria-labelledby="story-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,#24406A_0%,#16294A_40%,#0E1C30_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(201,165,106,.2)_1px,transparent_1.6px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_50%_45%,black,transparent_70%)]" />
      <Parallax speed={0.16} className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -left-28 top-[28%] h-80 w-80 rounded-full border border-gold/10" />
        <span className="absolute -right-24 top-[42%] h-96 w-96 rounded-full border border-gold/10" />
        <span className="absolute right-[18%] top-[34%] h-2 w-2 rounded-full bg-gold/60" />
      </Parallax>

      {/* marquee of the tagline (decorative: the same words are the heading below) */}
      <div aria-hidden="true" className="marquee overflow-hidden border-b border-gold/15 py-5">
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center">
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="flex items-center">
                  <span className="glow-text whitespace-nowrap px-8 font-serif text-4xl font-medium italic tracking-wide md:px-12 md:text-6xl">{slogan}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/brand/mark.png" alt="" width={405} height={155} loading="lazy" className="h-auto w-14 drop-shadow-[0_0_14px_rgba(201,165,106,.55)] md:w-20" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x pt-16 md:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow eyebrow-light justify-center after:block after:h-px after:w-8 after:bg-gold">{t('home.story_eyebrow')}</p>
            <h2 id="story-title" className="sr-only">{t('home.story_title')}</h2>
          </Reveal>
          <ScrollWords text={t('home.story_text')} className="mt-8 font-serif text-[1.7rem] font-medium leading-[1.3] text-cream [text-wrap:balance] md:text-5xl md:leading-[1.25]" />
          <Reveal delay={100} className="mt-10">
            <Link href="/page/about" className="btn-gold px-7 py-3.5">{t('home.story_cta')} <ArrowRight size={15} /></Link>
          </Reveal>
        </div>

        <ul className="mt-16 grid border-y border-gold/20 md:mt-24 md:grid-cols-3 md:divide-x md:divide-gold/20">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="group relative px-2 py-8 transition-colors duration-500 hover:bg-white/[0.03] md:px-10 md:py-10">
              <span className="font-serif text-5xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(201,165,106,.55)] transition duration-500 group-hover:[-webkit-text-stroke:1px_#C9A56A]">0{i + 1}</span>
              <div className="mt-4 flex items-center gap-3 text-gold">{p.icon}<h3 className="font-serif text-2xl font-medium text-white">{p.title}</h3></div>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/70">{p.text}</p>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold-sheen transition-transform duration-700 group-hover:scale-x-100" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
