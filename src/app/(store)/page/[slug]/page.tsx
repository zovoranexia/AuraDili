import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CreditCard, Gem, MapPin, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { getCmsPage } from '@/server/storefront';
import { formatDate } from '@/lib/time';
import { Markdown } from '@/components/store/Markdown';
import { PageHero } from '@/components/store/PageHero';
import { Reveal } from '@/components/ui/motion';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const { locale } = await getT();
  const p = await getCmsPage(params.slug, locale);
  return p ? { title: p.title } : {};
}

export default async function CmsPage(props: Props) {
  const params = await props.params;
  const { t, locale } = await getT();
  const page = await getCmsPage(params.slug, locale);
  if (!page) notFound();
  const meta = t('cms.updated', { date: formatDate(page.updatedAt, locale) });

  if (page.slug === 'about') return <AboutPage title={page.title} body={page.body} meta={meta} />;

  return (
    <>
      <PageHero eyebrow="Aura Dili" title={page.title} meta={meta} />
      <div className="container-x relative z-10 -mt-14 pb-4 md:-mt-20">
        <article className="mx-auto max-w-3xl rounded-hero bg-white p-6 shadow-soft ring-1 ring-gold/20 md:p-10">
          <Markdown source={page.body} />
          {page.slug === 'cod-terms' ? <Link href="/checkout" className="btn-primary mt-6">{t('cms.back_checkout')}</Link> : null}
        </article>
      </div>
    </>
  );
}

/**
 * "About us": the CMS text (editable in the admin), the three brand promises, a three-step "how it works" journey
 * and a call to action. No product photos here: the catalogue and the category pages already show those.
 */
async function AboutPage({ title, body, meta }: { title: string; body: string; meta: string }) {
  const { t } = await getT();

  const pillars = [
    { icon: <ShieldCheck size={22} strokeWidth={1.4} />, title: t('home.story_p1_title'), text: t('home.story_p1_text') },
    { icon: <MapPin size={22} strokeWidth={1.4} />, title: t('home.story_p2_title'), text: t('home.story_p2_text') },
    { icon: <Gem size={22} strokeWidth={1.4} />, title: t('home.story_p3_title'), text: t('home.story_p3_text') },
  ];
  const steps = [
    { icon: <ShoppingBag size={22} strokeWidth={1.5} />, title: t('about.step1_title'), text: t('about.step1_text') },
    { icon: <CreditCard size={22} strokeWidth={1.5} />, title: t('about.step2_title'), text: t('about.step2_text') },
    { icon: <Truck size={22} strokeWidth={1.5} />, title: t('about.step3_title'), text: t('about.step3_text') },
  ];

  return (
    <>
      <PageHero eyebrow="Aura Dili" title={title} meta={meta} />
      <div className="container-x relative z-10 -mt-14 md:-mt-20">
        <Reveal as="div" className="mx-auto max-w-3xl rounded-hero bg-white p-6 shadow-soft ring-1 ring-gold/20 md:p-10">
          <div className="[&_p:first-of-type]:text-[1.05rem] [&_p:first-of-type]:text-ink/80"><Markdown source={body} /></div>
        </Reveal>

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="group relative overflow-hidden rounded-card bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold-sheen transition-transform duration-700 group-hover:scale-x-100" />
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold">{p.icon}</span>
              <h3 className="mt-5 font-serif text-2xl font-medium">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-taupe">{p.text}</p>
            </Reveal>
          ))}
        </ul>

        {/* how it works: three numbered steps joined by a fine gold line */}
        <section className="mt-16 md:mt-24" aria-labelledby="steps-title">
          <Reveal className="text-center">
            <p className="eyebrow justify-center after:block after:h-px after:w-8 after:bg-gold">{t('about.steps_eyebrow')}</p>
            <h2 id="steps-title" className="mx-auto mt-3 max-w-2xl text-3xl [text-wrap:balance] md:text-5xl">{t('about.steps_title')}</h2>
          </Reveal>
          <ol className="relative mx-auto mt-12 grid max-w-4xl gap-12 md:grid-cols-3 md:gap-6">
            <span aria-hidden="true" className="absolute left-[16.7%] right-[16.7%] top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent md:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 130} className="relative text-center">
                <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-gold shadow-soft ring-[6px] ring-cream">{s.icon}</span>
                <span className="mt-4 block text-[11px] font-semibold tracking-[0.3em] text-gold-dark">0{i + 1}</span>
                <h3 className="mt-1 font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[16rem] text-sm leading-relaxed text-taupe">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <Reveal className="relative isolate mt-16 overflow-hidden rounded-hero bg-ink px-6 py-12 text-center text-white md:mt-24 md:py-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,#2C4A7C_0%,#16294A_50%,#12233A_100%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(201,165,106,.22)_1px,transparent_1.6px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_70%)]" />
          <h2 className="font-serif text-3xl font-medium italic text-sheen [text-wrap:balance] md:text-5xl">{t('home.story_title')}</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn-gold px-7 py-3.5">{t('hero.cta')} <ArrowRight size={15} /></Link>
            <Link href="/contact" className="btn-outline-light px-7 py-3.5">{t('nav.contact')}</Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
