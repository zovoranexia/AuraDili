'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Heart, Menu, Search, ShoppingBag, User, X, PackageSearch } from 'lucide-react';
import { useT } from '@/components/I18nProvider';
import { useAuth } from '@/lib/client/auth';
import { useCart } from '@/lib/client/cart';
import { useWishlist } from '@/lib/client/wishlist';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

const NAV = [
  { href: '/', key: 'nav.home' },
  { href: '/shop', key: 'nav.shop' },
  { href: '/categories', key: 'nav.categories' },
  { href: '/page/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
] as const;

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold-sheen px-1 text-[10px] font-bold text-ink">{n > 99 ? '99+' : n}</span>;
}

/** Navy header (the logo is designed for it): glassy while the page is at the top, solid with a gold hairline once scrolled. */
export function Header() {
  const t = useT();
  const path = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const { count, ready, setDrawerOpen } = useCart();
  const wish = useWishlist();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const active = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));
  function search(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop');
  }

  const iconBtn = 'relative grid h-10 w-10 place-items-center rounded-full text-cream transition-colors hover:bg-white/10 hover:text-gold';
  const searchForm = (id: string, cls: string) => (
    <form onSubmit={search} role="search" className={cls}>
      <label htmlFor={id} className="sr-only">{t('nav.search_label')}</label>
      <input id={id} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('nav.search_placeholder')} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-cream/50" maxLength={80} />
      <button type="submit" aria-label={t('common.search')} className="text-cream/70 hover:text-gold"><Search size={18} /></button>
    </form>
  );

  return (
    <header className={`no-print sticky top-0 z-50 backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${scrolled ? 'bg-ink/95 shadow-[0_1px_0_rgba(201,165,106,.35),0_12px_30px_-18px_rgba(0,0,0,.6)]' : 'bg-ink/80 shadow-[0_1px_0_rgba(255,255,255,.06)]'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[90] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">{t('nav.skip')}</a>
      <div className={`container-x flex items-center gap-4 transition-[height] duration-300 lg:gap-8 ${scrolled ? 'h-[64px]' : 'h-[76px]'}`}>
        <Logo className={`w-auto transition-[height] duration-300 ${scrolled ? 'h-[46px]' : 'h-[54px] md:h-[58px]'}`} />
        <nav aria-label={t('nav.main')} className="hidden items-center gap-7 xl:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined}
              className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors hover:text-gold ${active(n.href) ? 'text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gold-sheen' : 'text-cream/90'}`}>
              {t(n.key)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {searchForm('hdr-search', 'hidden h-10 w-[200px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 transition-colors focus-within:border-gold/60 md:flex xl:w-[270px]')}
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Link href={user ? '/account' : '/login'} aria-label={user ? t('nav.account') : t('nav.login')} className={iconBtn}><User size={21} /></Link>
          <Link href="/wishlist" aria-label={t('nav.wishlist')} className={`${iconBtn} hidden sm:grid`}>
            <Heart size={21} /><Badge n={wish.ids.size} />
          </Link>
          <button type="button" onClick={() => setDrawerOpen(true)} aria-label={`${t('nav.cart')}${ready && count ? ` (${count})` : ''}`} className={iconBtn}>
            <ShoppingBag size={21} /><Badge n={ready ? count : 0} />
          </button>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label={t('nav.menu')} className={`${iconBtn} xl:hidden`}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-ink xl:hidden">
          <div className="container-x space-y-4 py-4">
            {searchForm('hdr-search-m', 'flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 md:hidden')}
            <nav aria-label={t('nav.main')} className="grid gap-1">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`rounded-xl px-3 py-2.5 text-sm font-medium ${active(n.href) ? 'bg-white/10 text-gold' : 'text-cream hover:bg-white/5'}`}>{t(n.key)}</Link>
              ))}
              <Link href="/wishlist" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-cream hover:bg-white/5">{t('nav.wishlist')} {wish.ids.size ? `(${wish.ids.size})` : ''}</Link>
              <Link href="/track" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-cream hover:bg-white/5"><PackageSearch size={16} />{t('nav.track')}</Link>
              {!user ? <Link href="/register" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-cream hover:bg-white/5">{t('nav.register')}</Link> : null}
            </nav>
            <LanguageSwitcher className="sm:hidden" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
