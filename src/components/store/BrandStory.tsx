import Link from 'next/link';
import { ArrowRight, Gem, MapPin, ShieldCheck } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { Parallax, Reveal } from '@/components/ui/motion';

/** Parallax brand band: big emblem drifting behind the statement, three promises as glass cards. */
export async function BrandStory() {
  const { t } = await getT();
  const pillars = [
    { icon: <ShieldCheck size={22} strokeWidth={1.4} />, title: t('home.story_p1_title'), text: t('home.story_p1_text') },
    { icon: <MapPin size={22} strokeWidth={1.4} />, title: t('home.story_p2_title'), text: t('home.story_p2_text') },
    { icon: <Gem size={22} strokeWidth={1.4} />, title: t('home.story_p3_title'), text: t('home.story_p3_text') },
  ];
  return (
    <section className="relative isolate mt-20 overflow-hidden bg-ink py-20 text-white md:py-28" aria-labelledby="story-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_30%,#24406A_0%,#12233A_55%,#0B1626_100%)]" />
      <Parallax speed={0.22} className="pointer-events-none absolute left-[3%] top-[8%] -z-10">
        <span className="absolute -left-20 top-10 h-72 w-72 rounded-full border border-gold/10" />
        <span className="absolute left-6 top-32 h-40 w-40 rounded-full border border-gold/15" />
      </Parallax>
      <Parallax speed={-0.12} className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute right-[10%] top-[18%] h-52 w-52 rounded-full border border-gold/15" />
        <span className="absolute right-[16%] top-[26%] h-24 w-24 rounded-full border border-gold/20" />
        <span className="absolute bottom-[16%] left-[48%] h-2.5 w-2.5 rounded-full bg-gold/60" />
      </Parallax>

      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-light justify-center after:block after:h-px after:w-8 after:bg-gold">{t('home.story_eyebrow')}</p>
          <h2 id="story-title" className="mt-4 font-serif text-4xl font-medium leading-tight text-white [text-wrap:balance] md:text-6xl"><span className="text-sheen italic">{t('home.story_title')}</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-cream/75 md:text-base">{t('home.story_text')}</p>
          <Link href="/page/about" className="btn-outline-light mt-7 px-6 py-3">{t('home.story_cta')} <ArrowRight size={15} /></Link>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="glass rounded-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold">{p.icon}</span>
              <h3 className="mt-4 font-serif text-2xl font-medium text-white">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/70">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
