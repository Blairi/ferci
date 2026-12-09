import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  Coffee,
  Compass,
  Flower,
  Heart,
  Sparkles,
  Star,
} from 'lucide-react';
import { config } from '../data/config';
import { surprises } from '../data/surprises';
import { AnimatedSection } from '../components/AnimatedSection';

const icons = {
  heart: Heart,
  coffee: Coffee,
  compass: Compass,
  sparkles: Sparkles,
  star: Star,
  flower: Flower,
};

export function Surprises() {
  const { surprises: copy } = config;
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState([]);

  const toggle = (id) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <AnimatedSection
      id="sorpresas"
      className="bg-cream-deep px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
            {copy.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty font-serif text-lg italic text-muted">
            {copy.subtitle}
          </p>
          <p className="mt-6 text-[0.58rem] uppercase tracking-[0.26em] text-muted/70">
            {copy.hint}
          </p>
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {surprises.map((item, index) => {
            const Icon = icons[item.icon] ?? Heart;
            const isOpen = openIds.includes(item.id);

            return (
              <motion.article
                key={item.id}
                layout
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                }
                className={`relative flex flex-col border transition-colors duration-500 ${
                  isOpen
                    ? 'border-rose/60 bg-white/85'
                    : 'border-beige bg-white/45'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`surprise-${item.id}`}
                  className="group flex w-full flex-1 flex-col p-6 text-left sm:p-7"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-[0.58rem] uppercase tracking-[0.24em] text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500 ${
                        isOpen
                          ? 'border-rose/60 bg-rose/10 text-rose'
                          : 'border-beige text-rose'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.4} />
                    </span>
                  </span>

                  <h3 className="mt-6 text-balance font-serif text-2xl font-light leading-snug text-ink">
                    {item.title}
                  </h3>

                  <span className="mt-6 flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.22em] text-muted transition-colors duration-500 group-hover:text-ink">
                    {isOpen ? 'Cerrar sobre' : 'Abrir sobre'}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                    >
                      <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.4} />
                    </motion.span>
                  </span>

                  <span
                    className="relative mt-8 block h-24 w-32 self-center"
                    aria-hidden="true"
                  >
                    <span className="absolute inset-x-0 bottom-0 h-16 border border-rose/30 bg-cream/80" />
                    <span
                      className="absolute inset-x-0 bottom-16 h-8 border-x border-t border-rose/30 bg-cream"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                    />
                    <motion.span
                      animate={{ scale: isOpen ? 1.12 : 1 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.35,
                      }}
                      className="absolute bottom-5 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-rose text-cream shadow-sm"
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.4} />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`surprise-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-rose/20 px-6 pb-7 pt-5 sm:px-7">
                        <p className="text-pretty font-serif text-lg italic leading-relaxed text-ink/75">
                          {item.message}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
