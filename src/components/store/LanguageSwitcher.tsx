'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/client/api';
import { LOCALES, LOCALE_NAME, type Locale } from '@/lib/i18n-shared';
import { Flag } from './Flags';
import { useLocale, useT } from '@/components/I18nProvider';

/** TET | PT | EN | ID — persists in a cookie (and on the profile when signed in), then re-renders server content. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const t = useT();
  const router = useRouter();
  const [busy, setBusy] = useState<Locale | null>(null);

  async function change(l: Locale) {
    if (l === locale || busy) return;
    setBusy(l);
    try {
      await api('/api/locale', { body: { locale: l } });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }
  return (
    <div className={`inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 ${className}`} role="group" aria-label={t('nav.language')}>
      {LOCALES.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l} type="button" lang={l === 'tet' ? 'tet' : l} onClick={() => change(l)} aria-pressed={on} aria-label={LOCALE_NAME[l]} title={LOCALE_NAME[l]}
            className={`grid h-8 w-8 place-items-center rounded-full transition duration-200 ${on ? 'bg-gold-sheen shadow-[0_0_14px_rgba(201,165,106,.55)]' : 'opacity-60 hover:scale-110 hover:opacity-100'} ${busy === l ? 'animate-pulse' : ''}`}
          >
            <Flag locale={l} className="h-6 w-6 ring-1 ring-black/20" />
          </button>
        );
      })}
    </div>
  );
}
