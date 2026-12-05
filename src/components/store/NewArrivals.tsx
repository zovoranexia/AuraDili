import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getT } from '@/lib/i18n';
import type { ProductCard as Card } from '@/server/catalog';
import { Reveal } from '@/components/ui/motion';
import { ProductCard } from './ProductCard';

/** Second product row under the featured carousel: a static grid (always visible, no scrolling) of the newest products not shown above. */
export async function NewArrivals({ products }: { products: Card[] }) {
  const { t } = await getT();
  if (!products.length) return null;
  return (
    <section className="container-x mt-14" aria-labelledby="new-title">
      <Reveal className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t('home.new_eyebrow')}</p>
          <h2 id="new-title" className="mt-2 text-3xl md:text-4xl">{t('home.new_title')}</h2>
        </div>
        <Link href="/shop" className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:underline sm:inline-flex">{t('home.view_all')} <ArrowRight size={15} /></Link>
      </Reveal>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 80}><ProductCard product={p} /></Reveal>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <Link href="/shop" className="btn-outline px-7 py-3">{t('home.view_all')} <ArrowRight size={15} /></Link>
      </div>
    </section>
  );
}
