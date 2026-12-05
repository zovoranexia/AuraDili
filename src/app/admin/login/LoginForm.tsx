'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { api, errorMessage } from '@/lib/client/api';
import { LOCALES, LOCALE_NAME, type Locale } from '@/lib/i18n-shared';
import { Flag } from '@/components/store/Flags';
import { cn } from '@/lib/client/cn';
import { Spinner } from '@/components/admin/ui';

export function LoginForm({ next }: { next: string }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { user } = await api<{ user: { isStaff: boolean } | null }>('/api/auth/login', { body: { email, password } });
      if (!user?.isStaff) {
        await api('/api/auth/logout', { method: 'POST', body: {} });
        setError(t('admin.login.notStaff'));
        return;
      }
      router.replace(next);
      router.refresh();
    } catch (err) {
      setError(errorMessage(t, err));
    } finally { setBusy(false); }
  }
  async function setLocale(l: Locale) {
    await api('/api/locale', { body: { locale: l } });
    router.refresh();
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* brand panel: the logo on navy with soft gold rings (a slim band on phones) */}
      <aside className="relative isolate flex items-center justify-center overflow-hidden bg-ink px-6 py-10 text-white lg:py-0">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,#2C4A7C_0%,#16294A_45%,#0B1626_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(201,165,106,.22)_1px,transparent_1.6px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_50%_45%,black,transparent_72%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 lg:block">
          <span className="orbit absolute inset-0 rounded-full border border-dashed border-gold/25" />
          <span className="orbit-rev absolute inset-[14%] rounded-full border border-gold/20"><span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(201,165,106,.6)]" /></span>
        </div>
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/logo-full.png" alt="Aura Dili" width={760} height={380} className="h-auto w-[min(62vw,360px)] drop-shadow-[0_8px_40px_rgba(201,165,106,.3)] lg:w-[min(32vw,440px)]" />
          <p className="mt-4 hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold/90 lg:flex"><span className="h-px w-8 bg-gold/70" />{t('admin.login.subtitle')}<span className="h-px w-8 bg-gold/70" /></p>
        </div>
      </aside>

      {/* form panel */}
      <main className="flex items-center justify-center bg-gradient-to-b from-cream to-cream-deep px-5 py-10 sm:px-8">
        <div className="w-full max-w-sm">
          <form onSubmit={submit} className="space-y-5" noValidate>
            <div>
              <span className="mb-3 block h-0.5 w-10 bg-gold-sheen" />
              <h1 className="text-4xl font-medium md:text-5xl">{t('admin.login.title')}</h1>
              <p className="mt-2 text-sm text-taupe lg:hidden">{t('admin.login.subtitle')}</p>
            </div>
            {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</div>}
            <div>
              <label className="label" htmlFor="email">{t('common.email')}</label>
              <div className="relative">
                <Mail size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-taupe/70" />
                <input id="email" className="input !pl-10" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="password">{t('common.password')}</label>
              <div className="relative">
                <Lock size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-taupe/70" />
                <input id="password" className="input !pl-10" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            <button type="submit" className="btn-primary btn-block !py-3.5 text-base shadow-soft hover:-translate-y-0.5" disabled={busy || !email || !password}>
              {busy ? <Spinner className="!text-white" /> : <Lock size={16} />} {t('admin.login.submit')}
            </button>
            <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-taupe"><ShieldCheck size={15} aria-hidden="true" className="mt-px shrink-0 text-gold-dark" />{t('admin.login.secure')}</p>
          </form>
          <div className="mt-8 flex justify-center gap-2" role="group" aria-label={t('common.language')}>
            {LOCALES.map((l) => (
              <button
                key={l} type="button" onClick={() => setLocale(l)} aria-pressed={l === locale} aria-label={LOCALE_NAME[l]} title={LOCALE_NAME[l]}
                className={cn('grid h-10 w-10 place-items-center rounded-full transition duration-200', l === locale ? 'bg-gold-sheen shadow-[0_0_16px_rgba(201,165,106,.6)]' : 'opacity-60 hover:scale-110 hover:opacity-100')}
              >
                <Flag locale={l} className="h-7 w-7 ring-1 ring-black/15" />
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
