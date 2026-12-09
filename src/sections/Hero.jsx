import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Flower } from 'lucide-react';
import { config } from '../data/config';
import { scrollToSection } from '../utils/scroll';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { hero } = config;

  const handleStart = () => {
    scrollToSection('primer-mes');
  };

  const fade = (delay) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 1,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink px-6 pb-28 pt-20 text-cream sm:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(199,170,131,0.2),transparent_42%),radial-gradient(circle_at_82%_78%,rgba(216,183,178,0.14),transparent_45%)]"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            {...fade(0.1)}
            className="flex items-center justify-center gap-4 text-[0.62rem] uppercase tracking-widest text-cream/50 lg:justify-start"
          >
            <span className="h-px w-8 bg-rose" aria-hidden="true" />
            {hero.eyebrow}
          </motion.p>

          <motion.p
            {...fade(0.25)}
            className="mt-6 text-[0.58rem] uppercase tracking-[0.3em] text-cream/40"
          >
            {hero.subtitle}
          </motion.p>

          <motion.h1
            {...fade(0.4)}
            className="mt-4 text-balance font-serif text-6xl font-light leading-[0.95] text-cream sm:text-7xl lg:text-[6.2rem]"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            {...fade(0.6)}
            className="mx-auto mt-6 max-w-md text-pretty font-script text-2xl leading-snug text-cream/75 sm:text-3xl lg:mx-0"
          >
            {hero.intro}
          </motion.p>

          <motion.div {...fade(0.8)} className="mt-8">
            <button type="button" onClick={handleStart} className="btn-light">
              <Flower className="h-3.5 w-3.5" strokeWidth={1.4} />
              {hero.cta}
            </button>
          </motion.div>
        </div>

        <motion.figure
          {...fade(0.3)}
          className="order-1 mx-auto w-full max-w-[16rem] sm:max-w-sm lg:order-2 lg:max-w-md"
        >
          <div className="relative overflow-hidden border border-cream/15 bg-white/5 p-2 shadow-[0_35px_90px_-45px_rgba(0,0,0,0.9)] sm:p-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#1b1816]">
              <motion.img
                src={hero.photo}
                alt={hero.photoAlt}
                loading="eager"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 1.08, filter: 'blur(16px)' }
                }
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.7,
                  delay: prefersReducedMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
          <figcaption className="mt-4 text-center font-script text-xl text-cream/55 lg:text-left">
            {hero.photoCaption}
          </figcaption>
        </motion.figure>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('primer-mes')}
        {...fade(1)}
        className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/45 transition-colors hover:text-cream"
        aria-label={hero.scrollHint}
      >
        <span className="text-[0.58rem] uppercase tracking-[0.28em]">
          {hero.scrollHint}
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }
          }
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.2} />
        </motion.span>
      </motion.button>
    </section>
  );
}
