"use client";

import { useEffect, useState } from "react";
import { getTimeRemaining } from "../../lib/countdown";
import { weddingDate } from "../../lib/weddingDate";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

export function Countdown() {
  const [remaining, setRemaining] = useState(() =>
    getTimeRemaining(weddingDate, new Date()),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(getTimeRemaining(weddingDate, new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-labelledby="countdown-title"
      className="px-6 py-20 text-center"
    >
      <h2
        id="countdown-title"
        className="font-body text-[11px] uppercase tracking-[0.32em] text-muted sm:text-xs"
      >
        Counting down to our day
      </h2>

      {remaining.isPast ? (
        <p className="mt-8 font-display text-3xl text-ink">We are married</p>
      ) : (
        <dl className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-2 sm:gap-4">
          {UNITS.map(({ key, label }) => (
            <div
              key={key}
              className="border-y border-gold-soft/70 py-5"
            >
              <dt className="font-body text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                {label}
              </dt>
              <dd className="mt-1 font-display text-4xl font-medium tabular-nums text-ink sm:text-5xl">
                {String(remaining[key]).padStart(2, "0")}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
