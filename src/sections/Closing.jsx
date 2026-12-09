import { ArrowUp, Flower } from 'lucide-react';
import { config } from '../data/config';
import { closingMarqueeRows } from '../data/closingMarquee';
import { AnimatedSection } from '../components/AnimatedSection';
import { ImageMarquee } from '../components/ImageMarquee';
import { scrollToSection } from '../utils/scroll';

export function Closing() {
  const { closing } = config;

  return (
    <AnimatedSection
      id="cierre"
      amount={0.1}
      className="relative isolate overflow-hidden bg-ink px-6 text-cream"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <ImageMarquee rows={closingMarqueeRows} className="opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/95 via-ink/65 to-ink" />
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />
      </div>
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl py-24 text-center sm:py-32">
        <p className="text-[0.62rem] uppercase tracking-widest text-cream/50">
          {closing.eyebrow}
        </p>
        <h2 className="mt-6 text-balance font-serif text-4xl font-light leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
          {closing.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-balance font-serif text-2xl italic leading-snug text-cream/80 sm:text-3xl">
          {closing.message}
        </p>

        <span
          className="mx-auto my-10 flex items-center justify-center gap-4"
          aria-hidden="true"
        >
          <span className="h-px w-14 bg-rose/60" />
          <Flower className="h-3.5 w-3.5 text-rose" strokeWidth={1.2} />
          <span className="h-px w-14 bg-rose/60" />
        </span>

        <p className="mx-auto max-w-xl text-pretty font-serif text-lg leading-relaxed text-cream/70">
          {closing.detail}
        </p>
        <p className="mt-10 font-script text-3xl text-rose sm:text-4xl">
          {closing.signature}
        </p>
      </div>

      <footer className="relative z-10 mx-auto max-w-5xl border-t border-cream/10 pb-10 pt-7">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[0.6rem] uppercase tracking-[0.22em] text-cream/40">
            {closing.footer} · {new Date().getFullYear()}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('inicio')}
            className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.22em] text-cream/50 transition-colors hover:text-cream"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.4} />
            {closing.backToTop}
          </button>
        </div>
      </footer>
    </AnimatedSection>
  );
}
