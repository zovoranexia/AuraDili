import type { Locale } from '@/lib/i18n-shared';

/** Five-pointed star centred on (cx, cy); `rotate` in degrees (180 = a tip pointing left, as on the flag of Timor-Leste). */
function star(cx: number, cy: number, outer: number, rotate: number) {
  const inner = outer * 0.382;
  return Array.from({ length: 10 }, (_, k) => {
    const a = ((rotate + k * 36) * Math.PI) / 180;
    const r = k % 2 === 0 ? outer : inner;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

/**
 * Round flag for each store language: Tetun = Timor-Leste, Portuguese = Portugal, English = United Kingdom,
 * Indonesian = Indonesia. Inline SVG, because flag emoji do not render on Windows. No ids, so any number of copies is safe.
 */
export function Flag({ locale, className = 'h-7 w-7' }: { locale: Locale; className?: string }) {
  return (
    <span aria-hidden="true" className={`block shrink-0 overflow-hidden rounded-full ${className}`}>
      {/* the round crop keeps the middle of the flag, except Timor-Leste: its star sits on the left, so show the left edge */}
      <svg viewBox="0 0 60 40" preserveAspectRatio={locale === 'tet' ? 'xMinYMid slice' : 'xMidYMid slice'} className="h-full w-full" focusable="false">
        {locale === 'tet' ? (
          <>
            <rect width="60" height="40" fill="#DC241F" />
            <path d="M0 0 L36 20 L0 40Z" fill="#FFC726" />
            <path d="M0 0 L24 20 L0 40Z" fill="#000" />
            <polygon points={star(10, 20, 6.5, 180)} fill="#fff" />
          </>
        ) : locale === 'pt' ? (
          <>
            <rect width="60" height="40" fill="#D80027" />
            <rect width="24" height="40" fill="#046A38" />
            <circle cx="24" cy="20" r="7.5" fill="#FFDA44" />
            <circle cx="24" cy="20" r="4.6" fill="#D80027" />
            <circle cx="24" cy="20" r="2.6" fill="#fff" />
          </>
        ) : locale === 'en' ? (
          <>
            <rect width="60" height="40" fill="#012169" />
            <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
            <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="2.6" />
            <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
            <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8" />
          </>
        ) : (
          <>
            <rect width="60" height="20" fill="#E70011" />
            <rect y="20" width="60" height="20" fill="#fff" />
          </>
        )}
      </svg>
    </span>
  );
}
