"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../../lib/weddingConfig";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const GOLD = "#BD8055"; // Antique gold

const deadlineLabel = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(new Date(`${weddingConfig.rsvpDeadline}T00:00:00Z`));

const labelClass =
  "block font-inria text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E4938]/70";

const fieldClass =
  "mt-2.5 w-full border-b border-[#BD8055]/55 bg-transparent py-3 font-inria text-[16.5px] text-[#8E4938] placeholder:text-[#8E4938]/38 focus:border-[#8E4938] focus:outline-none focus-visible:border-[#8E4938] transition-colors duration-200";

const pillBase =
  "relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-inria text-[14.5px] transition-all duration-200 focus-within:ring-2 focus-within:ring-[#8E4938]/35 focus-within:ring-offset-2 focus-within:ring-offset-[#FAF1E2]";

const pillOn =
  "border-[#8E4938] bg-[#8E4938] text-[#FAF1E2] shadow-[0_4px_14px_-2px_rgba(142,73,56,0.35)]";
const pillOff =
  "border-[#BD8055]/65 bg-transparent text-[#8E4938] hover:border-[#8E4938]/55 hover:bg-[#8E4938]/[0.04]";

// function wait(ms: number) {
//   return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
// }

/* ─────────────────────────────────────────────
   Decorative pieces
────────────────────────────────────────────── */

function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className="h-2.5 w-12 shrink-0 sm:h-3 sm:w-24"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient
          id="rsvpOrnamentFade"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="120"
          y2="0"
        >
          <stop offset="0" stopColor={GOLD} stopOpacity="0.15" />
          <stop offset="0.55" stopColor="#8E4938" stopOpacity="0.9" />
          <stop offset="1" stopColor="#8E4938" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d="M8 6H120" stroke="url(#rsvpOrnamentFade)" strokeWidth="1" />
      <circle cx="3" cy="6" r="1.6" fill="#8E4938" />
      <path d="M96 2L100.5 6L96 10L91.5 6Z" fill="#8E4938" />
    </svg>
  );
}

function Medallion() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-11 w-11"
    >
      <g stroke={GOLD} strokeWidth="1.1">
        <rect x="14" y="14" width="20" height="20" />
        <rect
          x="14"
          y="14"
          width="20"
          height="20"
          transform="rotate(45 24 24)"
        />
        <circle cx="24" cy="24" r="11.5" strokeOpacity="0.55" />
      </g>
      <circle cx="24" cy="24" r="3" fill="#8E4938" />
    </svg>
  );
}

function CornerMarks() {
  const base = "absolute h-2 w-2 rotate-45 bg-[#BD8055]";
  return (
    <>
      <span aria-hidden="true" className={`${base} -left-1 -top-1`} />
      <span aria-hidden="true" className={`${base} -right-1 -top-1`} />
      <span aria-hidden="true" className={`${base} -bottom-1 -left-1`} />
      <span aria-hidden="true" className={`${base} -bottom-1 -right-1`} />
    </>
  );
}

function DiamondRule() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[220px] items-center gap-3"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8E4938]/50" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#8E4938]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8E4938]/50" />
    </div>
  );
}

function ArchDivider() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-9 w-full"
    >
      <defs>
        <pattern
          id="rsvp-arches"
          width="72"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          {/* Same color as Venue section */}
          <path d="M0 0H72V6Q72 22 36 33Q0 22 0 6Z" fill="#EBD8BC" />
          <path
            d="M0 6Q0 22 36 33Q72 22 72 6"
            fill="none"
            stroke="#BD8055"
            strokeWidth="1"
          />
          <circle cx="36" cy="34" r="1.6" fill="#BD8055" />
        </pattern>
      </defs>
      <rect width="100%" height="36" fill="url(#rsvp-arches)" />
    </svg>
  );
}

function MountainBase() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-48"
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 200V120L110 92L200 122L320 60L420 110L520 86L650 132L760 72L870 118L980 50L1090 114L1200 90L1310 128L1440 104V200Z"
          fill="#EBD8BC"
          fillOpacity="0.45"
        />
        <path
          d="M0 200V150L150 120L260 144L400 102L540 148L680 114L820 154L960 110L1100 150L1240 122L1440 148V200Z"
          fill="#D9AD73"
          fillOpacity="0.35"
        />
        <path
          d="M0 200V178L220 158L380 176L580 152L780 178L1000 154L1200 176L1440 160V200Z"
          fill="#BD8055"
          fillOpacity="0.25"
        />
        {/* gold ridge line */}
        <path
          d="M0 120L110 92L200 122L320 60L420 110L520 86L650 132L760 72L870 118L980 50L1090 114L1200 90L1310 128L1440 104"
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function RsvpForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle",
  );
  const [attending, setAttending] = useState(true);
  const reduceMotion = useReducedMotion();
  const [error, setError] = useState("");

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: reduceMotion ? 0.01 : 0.9,
      ease: REVEAL_EASE,
    },
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("submitting");
    setError("");

    const formData = new FormData(event.currentTarget);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      attending: formData.get("attending") === "yes",
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("submitted");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your response."
      );

      setStatus("idle");
    }
  }

  return (
    <section
      aria-labelledby="rsvp-title"
      className="relative isolate overflow-hidden bg-[#EBD8BC] px-5 pb-48 pt-32 text-center text-[#8E4938] sm:px-6 sm:pb-56 sm:pt-36"
    >
      <ArchDivider />

      {/* Gold keyline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-3 top-12 border border-[#BD8055]/35 sm:inset-x-6 sm:bottom-6"
      />

      <motion.div {...reveal} className="relative z-10 mx-auto max-w-xl">
        <Medallion />

        {/* Section label */}
        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4">
          <Ornament />
          <p
            lang="ne"
            className="whitespace-nowrap font-devanagari text-xl font-medium text-[#8E4938] sm:text-3xl"
          >
            RSVP
          </p>
          <Ornament flip />
        </div>
        <p className="sr-only">RSVP</p>

        {/* Title */}
        <h2
          id="rsvp-title"
          className="mt-6 font-script text-[3.25rem] leading-[1.05] tracking-tight text-[#8E4938] tangerine-bold sm:text-7xl"
        >
          Kindly reply
        </h2>

        {/* Deadline */}
        <p className="mt-4 font-inria text-[15px] text-[#8E4938]/80 sm:text-base">
          Please reply by{" "}
          <span className="font-medium text-[#8E4938]">{deadlineLabel}</span>.
        </p>

        {/* Form card */}
        <div className="relative mx-auto mt-11 w-full max-w-[480px] text-left sm:mt-12">
          <div className="relative rounded-sm bg-[#F5E8D4] px-6 py-9 text-[#8E4938] shadow-[0_20px_48px_-18px_rgba(142,73,56,0.18)] ring-1 ring-[#BD8055]/55 sm:px-10 sm:py-11">            <CornerMarks />
            {/* Inner hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[2px] border border-[#BD8055]/25"
            />

            <div className="relative">
              {status === "submitted" ? (
                <div role="status" className="py-8 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#8E4938]/[0.08] ring-1 ring-[#8E4938]/15">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7 text-[#8E4938]"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="font-script text-5xl leading-none text-[#8E4938] tangerine-bold sm:text-6xl">
                    Thank you
                  </p>
                  <div className="mt-6">
                    <DiamondRule />
                  </div>
                  <p className="mx-auto mt-6 max-w-[280px] font-inria text-[15px] leading-relaxed text-[#8E4938]/75">
                    Your response has been received successfully.
                    Thank you for sharing this special moment with us!
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-7"
                  aria-busy={status === "submitting"}
                >
                  {/* Full name */}
                  <div>
                    <label htmlFor="rsvp-name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="rsvp-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className={fieldClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="rsvp-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="rsvp-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>

                  {/* Attendance */}
                  <fieldset>
                    <legend className={labelClass}>Will you attend?</legend>
                    <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                      <label
                        className={`${pillBase} ${attending ? pillOn : pillOff}`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value="yes"
                          checked={attending}
                          onChange={() => setAttending(true)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${attending
                            ? "border-white/40 bg-white/15"
                            : "border-[#BD8055]/50"
                            }`}
                        >
                          {attending && (
                            <span className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </span>
                        Joyfully accepts
                      </label>

                      <label
                        className={`${pillBase} ${!attending ? pillOn : pillOff}`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value="no"
                          checked={!attending}
                          onChange={() => setAttending(false)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${!attending
                            ? "border-white/40 bg-white/15"
                            : "border-[#BD8055]/50"
                            }`}
                        >
                          {!attending && (
                            <span className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </span>
                        Regretfully declines
                      </label>
                    </div>
                  </fieldset>

                  {/* Message */}
                  <div>
                    <label htmlFor="rsvp-message" className={labelClass}>
                      Message for the couple
                      <span className="ml-1.5 font-normal normal-case tracking-normal text-[#8E4938]/45">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="rsvp-message"
                      name="message"
                      rows={3}
                      placeholder="Dietary needs or a note for us"
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  {/* Submit */}
                  <div className="flex justify-center pt-3">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group inline-flex min-w-[210px] items-center justify-center gap-2.5 bg-[#8E4938] px-9 py-3.5 text-[13px] tracking-[0.1em] text-[#FAF1E2] shadow-[0_6px_20px_-6px_rgba(142,73,56,0.4)] transition-all duration-200 hover:bg-[#7A3E2F] hover:shadow-[0_8px_24px_-6px_rgba(142,73,56,0.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#8E4938] disabled:hover:shadow-[0_6px_20px_-6px_rgba(142,73,56,0.4)]"
                    >
                      {status === "submitting" ? (
                        <>
                          <span
                            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                            aria-hidden="true"
                          />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send response
                          <span
                            aria-hidden="true"
                            className="text-base leading-none transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      <MountainBase />
    </section>
  );
}