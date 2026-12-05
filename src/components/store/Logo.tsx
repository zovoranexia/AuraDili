import Link from 'next/link';

/**
 * Official Aura Dili logo (gold / rose-gold artwork with transparent background — designed for the navy surfaces
 * the site uses for its header, footer and hero). `full` includes the tagline, `wordmark` is emblem + name only.
 */
export function Logo({ variant = 'wordmark', className = '' }: { variant?: 'wordmark' | 'full'; className?: string }) {
  const full = variant === 'full';
  return (
    <Link href="/" aria-label="Aura Dili — Elevate your everyday look" className="inline-block shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={full ? '/images/brand/logo-full.png' : '/images/brand/logo-wordmark.png'}
        alt="Aura Dili" className={className || 'h-[52px] w-auto md:h-[58px]'}
        width={760} height={full ? 380 : 305}
      />
    </Link>
  );
}
