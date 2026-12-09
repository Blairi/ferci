import { useMemo } from 'react';
import { config } from '../data/config';
import { AnimatedSection } from '../components/AnimatedSection';
import { useElapsedTime } from '../hooks/useElapsedTime';

export function FirstMonth() {
  const { firstMonth } = config;
  const elapsed = useElapsedTime(firstMonth.startDate);

  const formattedStart = useMemo(() => {
    const start = new Date(firstMonth.startDate);

    if (Number.isNaN(start.getTime())) return null;

    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(start);
  }, [firstMonth.startDate]);

  const units = [
    { key: 'days', label: firstMonth.units.days },
    { key: 'hours', label: firstMonth.units.hours },
    { key: 'minutes', label: firstMonth.units.minutes },
    { key: 'seconds', label: firstMonth.units.seconds },
  ];

  return (
    <AnimatedSection id="primer-mes" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{firstMonth.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
            {firstMonth.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty font-serif text-lg italic text-muted">
            {firstMonth.subtitle}
          </p>
        </header>

        <div
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-beige bg-beige sm:grid-cols-4"
          role="timer"
          aria-live="off"
          aria-label="Tiempo que llevamos juntos"
        >
          {units.map(({ key, label }) => (
            <div key={key} className="bg-cream px-3 py-8 text-center sm:py-10">
              <span className="block font-serif text-5xl font-light leading-none tabular-nums text-ink sm:text-6xl">
                {elapsed ? String(elapsed[key]).padStart(2, '0') : '--'}
              </span>
              <span className="mt-3 block text-[0.58rem] uppercase tracking-[0.28em] text-muted">
                {label}
              </span>
            </div>
          ))}
        </div>

        {formattedStart && (
          <p className="mt-6 text-center text-[0.6rem] uppercase tracking-[0.22em] text-muted">
            {firstMonth.datePrefix} {formattedStart}
          </p>
        )}

        <p className="mx-auto mt-12 max-w-lg text-center font-script text-2xl leading-snug text-rose sm:text-3xl">
          {firstMonth.note}
        </p>
      </div>
    </AnimatedSection>
  );
}
