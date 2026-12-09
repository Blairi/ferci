import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { PhotoLightbox } from './PhotoLightbox';

const aspectByOrientation = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

const layoutPatterns = [
  {
    span: 'lg:col-span-5',
    offset: '',
    polaroid: true,
  },
  {
    span: 'lg:col-span-7',
    offset: 'lg:mt-12',
  },
  {
    span: 'sm:col-span-2 lg:col-span-6 lg:col-start-4',
    offset: 'lg:mt-4',
    featured: true,
  },
];

export function PhotoGallery({ memories }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {memories.map((memory, index) => {
          const pattern = layoutPatterns[index % layoutPatterns.length];
          const polaroid = memory.polaroid ?? pattern.polaroid;
          const featured = memory.featured ?? pattern.featured;
          const featuredPortrait =
            featured && memory.orientation !== 'landscape';
          const aspect = featured
            ? memory.orientation === 'landscape'
              ? 'aspect-[16/10]'
              : 'aspect-[3/4]'
            : aspectByOrientation[memory.orientation] ?? 'aspect-[4/3]';
          const span = featuredPortrait
            ? 'sm:col-span-2 lg:col-span-6 lg:col-start-4'
            : pattern.span;
          const caption = memory.date || memory.description;
          const label = memory.date || memory.alt || 'Recuerdo';

          return (
            <motion.figure
              key={memory.id}
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 28 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.8,
                delay: prefersReducedMotion ? 0 : (index % 2) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${span} ${pattern.offset}`}
            >
              <div
                className={
                  polaroid
                    ? 'rotate-[-2deg] bg-white p-3 pb-4 shadow-[0_24px_60px_-40px_rgba(37,37,37,0.7)] transition-transform duration-700 hover:rotate-0'
                    : ''
                }
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative block w-full overflow-hidden bg-cream-deep text-left ${aspect}`}
                  aria-label={`Ampliar recuerdo: ${label}`}
                >
                  <img
                    src={memory.src}
                    alt={memory.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/0 bg-cream/0 text-cream opacity-0 transition-all duration-500 group-hover:border-cream/60 group-hover:bg-ink/20 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" strokeWidth={1.4} />
                    </span>
                  </span>

                  {featured && caption && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent px-6 pb-6 pt-16 text-cream sm:px-8 sm:pb-8">
                      {memory.date && (
                        <span className="block font-script text-2xl sm:text-3xl">
                          {memory.date}
                        </span>
                      )}
                      {memory.description && (
                        <span className="mt-1 block max-w-md font-serif text-sm italic text-cream/75 sm:text-base">
                          {memory.description}
                        </span>
                      )}
                    </span>
                  )}
                </button>

                {!featured && caption && (
                  <figcaption
                    className={`px-1 text-center ${
                      polaroid ? 'pt-3' : 'pt-4'
                    }`}
                  >
                    {memory.date && (
                      <p className="font-script text-xl leading-tight text-ink/80">
                        {memory.date}
                      </p>
                    )}
                    {memory.description && (
                      <p className="mt-1 font-serif text-sm italic text-muted">
                        {memory.description}
                      </p>
                    )}
                  </figcaption>
                )}
              </div>
            </motion.figure>
          );
        })}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <PhotoLightbox
            memories={memories}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onChange={setActiveIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
