import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getT } from '@/lib/i18n';
import { getSetting } from '@/server/settings';
import { normalizePhone } from '@/lib/phone';
import { ContactForm } from '@/components/store/ContactForm';
import { PageHero } from '@/components/store/PageHero';
import { PhoneLinks } from '@/components/store/PhoneLinks';
import { Reveal } from '@/components/ui/motion';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t('contact.title'), description: t('contact.subtitle') };
}

export default async function ContactPage() {
  const { t } = await getT();
  const store = await getSetting('store');
  const wa = normalizePhone(store.whatsapp);

  // quick-contact cards: one per channel that is configured
  const cards = [
    wa.valid ? {
      key: 'wa', icon: <MessageCircle size={22} strokeWidth={1.5} />, label: 'WhatsApp',
      value: <a href={`https://wa.me/${wa.wa}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{wa.display}</a>,
    } : null,
    store.phone ? {
      key: 'tel', icon: <Phone size={22} strokeWidth={1.5} />, label: t('contact.call'),
      value: <PhoneLinks value={store.phone} className="hover:text-brand" />,
    } : null,
    store.email ? {
      key: 'mail', icon: <Mail size={22} strokeWidth={1.5} />, label: 'E-mail',
      value: <a href={`mailto:${store.email}`} className="break-all hover:text-brand">{store.email}</a>,
    } : null,
  ].filter((c): c is NonNullable<typeof c> => !!c);

  return (
    <>
      <PageHero eyebrow={t('nav.contact')} title={t('contact.title')} subtitle={t('contact.subtitle')} />
      <div className="container-x relative z-10 -mt-12 pb-4 md:-mt-16">
        {cards.length ? (
          <ul className={`mx-auto grid max-w-5xl gap-4 md:gap-6 ${cards.length === 1 ? 'md:grid-cols-1' : cards.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
            {cards.map((c, i) => (
              <Reveal as="li" key={c.key} delay={i * 100} className="group relative overflow-hidden rounded-card bg-white p-6 text-center shadow-soft ring-1 ring-gold/20 transition duration-300 hover:-translate-y-1">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold-sheen transition-transform duration-700 group-hover:scale-x-100" />
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-gold ring-4 ring-gold/15 transition duration-300 group-hover:ring-gold/35">{c.icon}</span>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">{c.label}</p>
                <p className="mt-1 font-serif text-xl text-ink">{c.value}</p>
              </Reveal>
            ))}
          </ul>
        ) : null}

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:mt-10 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="rounded-hero bg-white p-6 shadow-card ring-1 ring-cream-line md:p-9">
            <h2 className="font-serif text-3xl font-medium">{t('contact.form_title')}</h2>
            <div className="mt-6"><ContactForm /></div>
          </Reveal>

          <Reveal delay={120} className="relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-hero bg-ink p-7 text-white md:p-9">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,#2C4A7C_0%,#16294A_55%,#12233A_100%)]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(rgba(201,165,106,.22)_1px,transparent_1.6px)] [background-size:22px_22px] [mask-image:linear-gradient(160deg,black,transparent_70%)]" />
            <div className="space-y-7" aria-label={t('contact.info')}>
              <h2 className="font-serif text-3xl font-medium text-sheen">{t('contact.info')}</h2>
              {store.address ? (
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold"><MapPin size={19} strokeWidth={1.5} /></span>
                  <div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{t('contact.address_title')}</p><p className="mt-1 text-[15px] text-cream/90">{store.address}</p></div>
                </div>
              ) : null}
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold"><Clock size={19} strokeWidth={1.5} /></span>
                <div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{t('contact.hours_title')}</p><p className="mt-1 text-sm leading-relaxed text-cream/75">{t('contact.hours')}</p></div>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/logo-full.png" alt="" width={760} height={380} loading="lazy" className="mx-auto h-auto w-48 opacity-90" />
          </Reveal>
        </div>
      </div>
    </>
  );
}
