/**
 * Aura Dili emblem (rising sun, waves and leaf) drawn as line art with the logo's gold → rose-gold gradient.
 * Same artwork as design/source/mark.svg. `draw` animates the strokes (see globals.css): "loader" for the splash
 * screen (staggered), "once" for the hero. Give every instance on a page its own `id` (gradient reference).
 */
export function AuraMark({ id = 'am', draw, strokeWidth = 2.4, className = '' }: { id?: string; draw?: 'loader' | 'once'; strokeWidth?: number; className?: string }) {
  const cls = (n?: 2 | 3 | 4) => (draw === 'loader' ? `draw${n ? ` d${n}` : ''}` : draw === 'once' ? 'draw-once' : undefined);
  return (
    <svg viewBox="0 0 260 140" fill="none" stroke={`url(#${id})`} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="28" y1="0" x2="256" y2="0">
          <stop offset="0" stopColor="#E9D3A0" />
          <stop offset="0.5" stopColor="#CDA96C" />
          <stop offset="1" stopColor="#D9A78E" />
        </linearGradient>
      </defs>
      <path pathLength={1} className={cls()} d="M86 96 A34 34 0 0 1 154 96" />
      <path pathLength={1} className={cls(2)} d="M120 50 V34 M146.4 58.3 L155.6 45.2 M93.6 58.3 L84.4 45.2 M161.7 76.5 L176.2 69.8 M78.3 76.5 L63.8 69.8" />
      <path pathLength={1} className={cls(3)} d="M28 108 C62 92 92 106 124 100 C160 94 186 84 214 62" />
      <path pathLength={1} className={cls(4)} d="M40 117 C72 103 100 115 130 109 C164 103 192 94 214 62" />
      <path pathLength={1} className={cls(4)} d="M214 62 C220 44 236 34 252 32 C250 50 236 66 214 62 Z M218 60 L242 40" />
    </svg>
  );
}
