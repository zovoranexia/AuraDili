import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getDictionary, getFallbackDictionary, getLocale } from '@/lib/i18n';
import { I18nProvider } from '@/components/I18nProvider';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: { default: 'Aura Dili — Elevate your everyday look', template: '%s · Aura Dili' },
  description: 'Aura Dili: moda & asesóriu iha Dili, Timor-Leste. Fashion & accessories boutique in Dili, Timor-Leste. Elevate your everyday look.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  manifest: '/manifest.webmanifest',
  applicationName: 'Aura Dili',
};
export const viewport: Viewport = { themeColor: '#12233A', width: 'device-width', initialScale: 1 };

// Runs before first paint: enables the scroll-reveal styles and skips the splash screen on repeat views in the same session.
const BOOT = "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('ad-splash-seen'))document.documentElement.classList.add('loader-skip')}catch(e){}";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale === 'tet' ? 'tet' : locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <noscript><style>{'.js .reveal{opacity:1!important;transform:none!important}.aura-loader{display:none!important}'}</style></noscript>
      </head>
      <body>
        <I18nProvider locale={locale} dict={getDictionary(locale)} fallback={getFallbackDictionary()}>
          <ToastProvider>{children}</ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
