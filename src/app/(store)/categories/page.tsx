import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Tag } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { listCategories } from '@/server/catalog';
import { CATEGORY_ICONS } from '@/components/store/CategoryStrip';
import { PageHero } from '@/components/store/PageHero';
import { Reveal } from '@/components/ui/motion';

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).t('nav.categories') };
}

export default async function CategoriesPage() {
  const { t, locale } = await getT();
  const categories = await listCategories(locale);
  return (
    <>
      <PageHero eyebrow={t('home.categories_eyebrow')} title={t('home.categories_title')} />
      <div className="container-x relative z-10 -mt-12 pb-4 md:-mt-16">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 md:gap-6">
          {categories.map((c, i) => {
            const Icon = CATEGORY_ICONS[c.slug] ?? Tag;
            return (
              <Reveal as="li" key={c.id} delay={(i % 3) * 90}>
                <Link href={`/shop?category=${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-hero bg-ink shadow-soft ring-1 ring-gold/25 transition duration-500 hover:-translate-y-1.5 hover:ring-gold/70 hover:shadow-glow">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] group-hover:scale-110" />
                  ) : (
                    <>
                      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#2C4A7C_0%,#12233A_70%)]" />
                      <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-gold transition-transform duration-500 group-hover:scale-110"><Icon size={64} strokeWidth={1} /></span>
                    </>
                  )}
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-ink/60 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur">{t('shop.n_products', { n: c.productCount })}</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 md:p-6">
                    <span>
                      <span className="block h-px w-8 bg-gold transition-all duration-500 group-hover:w-14" />
                      <span className="mt-3 block font-serif text-2xl font-medium leading-tight text-white md:text-3xl">{c.name}</span>
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition duration-300 group-hover:bg-gold-sheen group-hover:text-ink"><ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" /></span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/shop" className="btn-outline px-7 py-3">{t('home.view_all')} <ArrowRight size={15} /></Link>
        </div>
      </div>
    </>
  );
}
