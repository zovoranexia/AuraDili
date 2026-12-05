import Link from 'next/link';
import { ArrowRight, Footprints, Gem, Layers, ShoppingBag, Shirt, Sparkles, Tag, type LucideIcon } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { listCategories } from '@/server/catalog';
import { Reveal } from '@/components/ui/motion';

/** Line icon used on a category tile while the category has no photo yet (photos are uploaded in the admin). */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  dresses: Sparkles, tops: Shirt, bottoms: Layers, bags: ShoppingBag, shoes: Footprints, 'accessories-beauty': Gem,
};

export async function CategoryStrip({ categories }: { categories: Awaited<ReturnType<typeof listCategories>> }) {
  const { t } = await getT();
  if (!categories.length) return null;
  return (
    <section className="container-x mt-16" aria-labelledby="cat-title">
      <Reveal className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t('home.categories_eyebrow')}</p>
          <h2 id="cat-title" className="mt-2 text-3xl md:text-4xl">{t('home.categories_title')}</h2>
        </div>
        <Link href="/categories" className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-brand hover:underline sm:text-sm">{t('home.categories_all')} <ArrowRight size={15} /></Link>
      </Reveal>
      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {categories.map((c, i) => {
          const Icon = CATEGORY_ICONS[c.slug] ?? Tag;
          return (
            <Reveal as="li" key={c.id} delay={i * 70}>
              <Link href={`/shop?category=${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-ink shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <>
                    <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#2C4A7C_0%,#12233A_70%)]" />
                    <span aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-gold/20 transition-transform duration-700 group-hover:scale-125" />
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-gold transition-transform duration-500 group-hover:scale-110"><Icon size={46} strokeWidth={1.1} /></span>
                  </>
                )}
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3.5 text-sm font-semibold text-white">
                  {c.name}
                  <ArrowRight size={15} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
