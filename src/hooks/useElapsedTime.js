import { useEffect, useState } from 'react';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function getElapsed(startDate) {
  const start = new Date(startDate).getTime();

  if (Number.isNaN(start)) return null;

  const diff = Math.max(0, Date.now() - start);

  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
  };
}

export function useElapsedTime(startDate) {
  const [elapsed, setElapsed] = useState(() => getElapsed(startDate));

  useEffect(() => {
    setElapsed(getElapsed(startDate));

    const interval = window.setInterval(() => {
      setElapsed(getElapsed(startDate));
    }, SECOND);

    return () => window.clearInterval(interval);
  }, [startDate]);

  return elapsed;
}
