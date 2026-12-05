import { Parallax } from '@/components/ui/motion';

/** Navy page header used by the information pages (About, Terms, Privacy, ...): gold eyebrow, large gold-sheen title, soft parallax rings. */
export function PageHero({ eyebrow, title, subtitle, meta }: { eyebrow: string; title: string; subtitle?: string; meta?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-24 pt-12 text-white md:pb-32 md:pt-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_20%,#2C4A7C_0%,#16294A_45%,#0E1C30_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(201,165,106,.22)_1px,transparent_1.6px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" />
      <Parallax speed={0.2} className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -left-20 top-6 h-64 w-64 rounded-full border border-gold/15" />
        <span className="absolute left-16 top-24 h-28 w-28 rounded-full border border-gold/10" />
        <span className="absolute -right-16 top-10 h-72 w-72 rounded-full border border-gold/15" />
        <span className="absolute right-[22%] top-[58%] h-2 w-2 rounded-full bg-gold/60" />
      </Parallax>
      <div className="container-x text-center">
        <p className="eyebrow eyebrow-light justify-center after:block after:h-px after:w-8 after:bg-gold">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl font-medium leading-tight text-sheen [text-wrap:balance] md:text-7xl">{title}</h1>
        {subtitle ? <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg">{subtitle}</p> : null}
        {meta ? <p className="mt-4 text-xs tracking-wide text-cream/60">{meta}</p> : null}
      </div>
    </section>
  );
}
