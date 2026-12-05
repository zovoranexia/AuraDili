import Link from 'next/link';
import { ChevronRight, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { normalizePhone } from '@/lib/phone';
import type { StoreConfig } from '@/server/storefront';
import { Logo } from './Logo';
import { TikTokIcon } from './Icons';
import { NewsletterForm } from './NewsletterForm';
import { PhoneLinks } from './PhoneLinks';
import { PaymentBadges } from './PaymentBadges';

// The right gutter (sm:pr-[4.75rem] below 1384px) keeps footer content clear of the floating <BackToTop /> button.
const GUTTER = 'sm:pr-[4.75rem] min-[1384px]:pr-6';

/** Navy footer with a curved top edge: newsletter invitation, brand + links + contact columns, payment logos and the legal bar. */
export async function Footer({ store, paymentMethods }: { store: StoreConfig['store']; paymentMethods: StoreConfig['paymentLogos'] }) {
  const { t } = await getT();
  const wa = normalizePhone(store.whatsapp);
  const socials = [
    { href: store.instagram, label: 'Instagram', icon: <Instagram size={18} /> },
    { href: store.facebook, label: 'Facebook', icon: <Facebook size={18} /> },
    { href: store.tiktok, label: 'TikTok', icon: <TikTokIcon /> },
  ].filter((s) => s.href);
  const safe = (u: string) => (/^https?:\/\//.test(u) ? u : '#');
  const links: [string, string][] = [
    ['/', 'nav.home'], ['/shop', 'nav.shop'], ['/categories', 'nav.categories'], ['/page/about', 'nav.about'], ['/contact', 'nav.contact'], ['/track', 'nav.track'], ['/page/shipping-returns', 'footer.shipping_returns'],
  ];
  const iconCls = 'grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/30 text-gold';

  return (
    <footer className="no-print relative mt-24 overflow-x-clip text-cream/90">
      <div className="relative overflow-hidden bg-ink" style={{ borderTopLeftRadius: '50% 56px', borderTopRightRadius: '50% 56px' }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(44,74,124,.55),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(44,74,124,.35),transparent_50%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(201,165,106,.18)_1px,transparent_1.6px)] [background-size:26px_26px] [mask-image:linear-gradient(180deg,black,transparent_60%)]" />

        <div className={`container-x relative pt-20 ${GUTTER}`}>
          {/* newsletter invitation */}
          <div className="relative overflow-hidden rounded-hero border border-gold/25 bg-white/[0.04] p-6 backdrop-blur-sm md:p-9">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
            <div className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-10">
              <div>
                <h2 className="font-serif text-3xl font-medium text-white md:text-4xl"><span className="text-sheen">{t('footer.newsletter_title')}</span></h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/70">{t('footer.newsletter_text')}</p>
              </div>
              <NewsletterForm />
            </div>
          </div>

          {/* brand, links, contact */}
          <div className="grid gap-12 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <Logo variant="full" className="h-32 w-auto" />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">{store.tagline}</p>
              {socials.length ? (
                <ul className="mt-5 flex gap-3" aria-label={t('footer.social_title')}>
                  {socials.map((s) => (
                    <li key={s.label}><a href={safe(s.href)} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold">{s.icon}</a></li>
                  ))}
                </ul>
              ) : null}
            </div>

            <nav aria-label={t('footer.links_title')}>
              <h3 className="font-serif text-xl text-white">{t('footer.links_title')}</h3>
              <span aria-hidden="true" className="mt-2 block h-px w-10 bg-gold-sheen" />
              <ul className="mt-4 space-y-2.5 text-sm">
                {links.map(([href, key]) => (
                  <li key={href}>
                    <Link href={href} className="group relative inline-block text-cream/75 transition duration-300 hover:translate-x-1 hover:text-white">
                      <ChevronRight size={14} aria-hidden="true" className="absolute -left-4 top-1/2 -translate-y-1/2 text-gold opacity-0 transition duration-300 group-hover:opacity-100" />
                      {t(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="font-serif text-xl text-white">{t('nav.contact')}</h3>
              <span aria-hidden="true" className="mt-2 block h-px w-10 bg-gold-sheen" />
              <ul className="mt-4 space-y-3.5 text-sm text-cream/80">
                {store.address ? <li className="flex items-center gap-3"><span className={iconCls}><MapPin size={16} aria-hidden="true" /></span>{store.address}</li> : null}
                {wa.valid ? <li><a href={`https://wa.me/${wa.wa}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white"><span className={iconCls}><MessageCircle size={16} aria-hidden="true" /></span>WhatsApp {wa.display}</a></li> : null}
                {store.phone ? <li className="flex items-center gap-3"><span className={iconCls}><Phone size={16} aria-hidden="true" /></span><span><PhoneLinks value={store.phone} className="hover:text-white" /></span></li> : null}
                {store.email ? <li><a href={`mailto:${store.email}`} className="flex items-center gap-3 transition-colors hover:text-white"><span className={iconCls}><Mail size={16} aria-hidden="true" /></span>{store.email}</a></li> : null}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 py-6"><PaymentBadges methods={paymentMethods} /></div>
        </div>

        <div className="relative border-t border-white/10">
          <span aria-hidden="true" className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className={`container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/60 max-sm:pb-[4.75rem] sm:flex-row ${GUTTER}`}>
            <p>{t('footer.copyright', { year: new Date().getFullYear(), store: store.name })}</p>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              <li><Link href="/page/terms" className="hover:text-white">{t('footer.terms')}</Link></li>
              <li><Link href="/page/privacy" className="hover:text-white">{t('footer.privacy')}</Link></li>
              <li><Link href="/page/cod-terms" className="hover:text-white">{t('footer.cod_terms')}</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
