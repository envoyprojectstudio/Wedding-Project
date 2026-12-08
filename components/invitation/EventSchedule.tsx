"use client";

import { weddingConfig } from "../../lib/weddingConfig";

export function EventSchedule() {
  return (
    <section aria-labelledby="schedule-title" className="px-6 py-20 text-center">
      <p className="font-body text-[11px] uppercase tracking-[0.32em] text-muted sm:text-xs">
        Schedule
      </p>
      <h2
        id="schedule-title"
        className="mt-4 font-display text-4xl font-medium text-ink sm:text-5xl"
      >
        Order of the Day
      </h2>

      <div className="mx-auto mt-12 w-full max-w-xs rounded-t-[10rem] bg-sage px-8 pb-12 pt-20 text-ivory shadow-[0_24px_48px_-28px_rgba(62,76,54,0.8)]">
        <ol>
          {weddingConfig.events.map((event) => (
            <li
              key={event.label}
              className="border-t border-gold-soft/40 py-7 first:border-t-0 first:pt-0 last:pb-0"
            >
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-parchment">
                {event.time}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium">
                {event.label}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/85">
                {event.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
