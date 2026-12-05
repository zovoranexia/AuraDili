import type { Config } from 'tailwindcss';

// Aura Dili palette, taken from the logo: deep navy (#12233A) + gold / rose-gold gradient, on warm ivory.
//   brand = interactive navy (buttons, links, focus)   ink = the logo navy (dark surfaces, headings)
//   gold  = logo gold   rose = logo rose-gold   cream = ivory page backgrounds   taupe = muted blue-grey text
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#1B3358', dark: '#12233A', light: '#2C4A7C', soft: '#E8EDF5' },
        ink: { DEFAULT: '#12233A', soft: '#1C3150', deep: '#0B1626' },
        cream: { DEFAULT: '#FAF8F4', deep: '#F1ECE3', line: '#E6DFD3' },
        gold: { DEFAULT: '#C9A56A', soft: '#F2E6D0', dark: '#9C7A3C' },
        rose: { DEFAULT: '#D9A78E', soft: '#F6E4DA' },
        taupe: '#5E6B7E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-sheen': 'linear-gradient(115deg, #E9D3A0 0%, #CDA96C 45%, #D9A78E 100%)',
      },
      borderRadius: { card: '20px', hero: '28px' },
      boxShadow: {
        soft: '0 10px 30px -14px rgba(18,35,58,.30)',
        card: '0 2px 16px -6px rgba(18,35,58,.18)',
        glow: '0 0 0 1px rgba(201,165,106,.35), 0 12px 32px -12px rgba(201,165,106,.45)',
      },
      keyframes: {
        'float-slow': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(22px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'fade-up': 'fade-up .9s cubic-bezier(.2,.7,.2,1) both',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
export default config;
