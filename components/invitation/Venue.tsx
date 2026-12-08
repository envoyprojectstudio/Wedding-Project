"use client";

import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { primaryButton } from "../../components/invitation/styles";
import { weddingConfig } from "../../lib/weddingConfig";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────────
   Decorative pieces – warm terracotta / antique gold
────────────────────────────────────────────── */

/** Same line-dot-diamond ornament used beside "शुभ विवाह" in the hero. */
function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className="h-2.5 w-16 shrink-0 sm:h-3 sm:w-24"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient
          id="venueOrnamentFade"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="120"
          y2="0"
        >
          <stop offset="0" stopColor="#BD8055" stopOpacity="0.15" />
          <stop offset="0.55" stopColor="#8E4938" stopOpacity="0.9" />
          <stop offset="1" stopColor="#8E4938" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d="M8 6H120" stroke="url(#venueOrnamentFade)" strokeWidth="1" />
      <circle cx="3" cy="6" r="1.6" fill="#8E4938" />
      <path d="M96 2L100.5 6L96 10L91.5 6Z" fill="#8E4938" />
    </svg>
  );
}

/** Geometric medallion: two interlaced squares around a dot. */
function Medallion() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-10 w-10"
    >
      <g stroke="#BD8055" strokeWidth="1.1">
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

/** Small terracotta diamonds pinned to the corners of the card. */
function CornerMarks() {
  const base = "absolute h-2.5 w-2.5 rotate-45 bg-[#8E4938]";
  return (
    <>
      <span aria-hidden="true" className={`${base} -left-[5px] -top-[5px]`} />
      <span aria-hidden="true" className={`${base} -right-[5px] -top-[5px]`} />
      <span
        aria-hidden="true"
        className={`${base} -bottom-[5px] -left-[5px]`}
      />
      <span
        aria-hidden="true"
        className={`${base} -bottom-[5px] -right-[5px]`}
      />
    </>
  );
}

/** Refined diamond rule. */
function DiamondRule() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[160px] items-center gap-3"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#BD8055]/70" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#8E4938]/80" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#BD8055]/70" />
    </div>
  );
}

/** Layered ridgelines with pagoda silhouette. */
function MountainBase() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-52"
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 200V128L90 98L170 124L290 56L380 108L470 82L600 134L720 70L820 116L930 46L1040 112L1150 88L1260 130L1350 100L1440 124V200Z"
          fill="#EBD8BC"
          fillOpacity="0.55"
        />
        <path
          d="M0 200V152L140 122L240 146L380 104L520 150L660 116L800 156L940 112L1080 152L1220 124L1340 152L1440 136V200Z"
          fill="#D9AD73"
          fillOpacity="0.35"
        />
        {/* Front ridge matches the darker section bg */}
        <path
          d="M0 200V176L200 156L360 174L560 150L760 176L980 152L1180 174L1440 158V200Z"
          fill="#EBD8BC"
        />
      </svg>

      <svg
        viewBox="0 0 64 72"
        className="absolute bottom-3 left-1/2 h-16 -translate-x-1/2 sm:h-20"
      >
        <g fill="#8E4938" fillOpacity="0.45">
          <path d="M32 0L33.2 9H30.8Z" />
          <path d="M22 20Q32 12 42 20L45 23H19Z" />
          <rect x="26" y="23" width="12" height="9" />
          <path d="M17 36Q32 27 47 36L50 39H14Z" />
          <rect x="23" y="39" width="18" height="9" />
          <path d="M12 52Q32 42 52 52L55 55H9Z" />
          <rect x="20" y="55" width="24" height="9" />
          <rect x="6" y="64" width="52" height="4" />
          <rect x="2" y="68" width="60" height="4" />
        </g>
      </svg>
    </div>
  );
}

export function Venue() {
  const { venue } = weddingConfig;
  const reduceMotion = useReducedMotion();

  const mapSrc = `https://maps.google.com/maps?q=${venue.latitude},${venue.longitude}&z=15&hl=en&output=embed`;

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: reduceMotion ? 0.01 : 0.9,
      ease: REVEAL_EASE,
    },
  };

  return (
    <section
      aria-labelledby="venue-title"
      className="relative isolate overflow-hidden bg-[#EBD8BC] px-5 pb-48 pt-24 text-center text-[#8E4938] sm:px-6 sm:pb-60 sm:pt-28"
    >
      <motion.div {...reveal} className="relative z-10 mx-auto max-w-3xl">
        {/* Section label */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <Ornament />
          <p
            lang="ne"
            className="whitespace-nowrap font-devanagari text-2xl font-medium text-[#8E4938] sm:text-3xl"
          >
            Venue
          </p>
          <Ornament flip />
        </div>
        <p className="sr-only">Venue</p>

        {/* Unified invitation card */}
        <div className="relative mx-auto mt-10 w-full max-w-md sm:mt-12 sm:max-w-lg">
          {/* Soft glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(189,128,85,0.22),transparent_70%)] blur-xl"
          />

          {/* Lighter ivory card on the darker warm background */}
          <div className="relative rounded-sm bg-[#F5E8D4] p-2 shadow-[0_24px_60px_-18px_rgba(142,73,56,0.28)] ring-1 ring-[#BD8055]/55 sm:p-2.5">            <CornerMarks />

            {/* Inner gold hairline */}
            <div className="relative rounded-[2px] border border-[#BD8055]/45 px-5 pb-8 pt-8 sm:px-9 sm:pb-10 sm:pt-10">
              <Medallion />

              <h2
                id="venue-title"
                className="mt-4 font-script text-[3rem] leading-[1.05] tracking-tight text-[#8E4938] tangerine-bold sm:text-[4.25rem]"
              >
                {venue.name}
              </h2>

              <div className="mt-5">
                <DiamondRule />
              </div>

              {/* Arch-shaped map window */}
              <div className="relative mx-auto mt-7 w-full max-w-[22rem] sm:mt-8">
                <div className="rounded-t-[999px] rounded-b-[3px] border border-[#BD8055]/70 p-1.5 shadow-[0_14px_30px_-14px_rgba(142,73,56,0.35)]">
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-t-[999px] rounded-b-[2px] bg-[#F5E8D4] ring-1 ring-[#8E4938]/20">
                    <iframe
                      title={`Google Map showing ${venue.name}`}
                      src={mapSrc}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 h-full w-full border-0"
                      style={{
                        filter:
                          "sepia(0.35) saturate(0.9) hue-rotate(-8deg) contrast(0.96) brightness(1.04)",
                      }}
                    />

                    {/* Warm wash */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#8E4938]/[0.06] mix-blend-multiply"
                    />
                    {/* Vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_56px_rgba(142,73,56,0.18)]"
                    />
                  </div>
                </div>

                {/* Keystone diamond */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#BD8055] bg-[#FAF1E2]"
                />
              </div>

              {/* Address */}
              <div className="mt-7 flex flex-col items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8E4938] text-[#FAF1E2] shadow-[0_6px_14px_-4px_rgba(142,73,56,0.45)]">
                  <MapPin
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <p className="max-w-[19rem] font-inria text-[15px] font-medium leading-relaxed tracking-wide text-[#8E4938] sm:text-base">
                  {venue.address}
                </p>
              </div>

              {/* CTA */}
              <div className="mt-7 flex justify-center">
                <a
                  href={venue.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${primaryButton} group inline-flex items-center gap-2.5 px-9 py-3.5 text-[13px] tracking-[0.08em] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]`}
                >
                  <Navigation
                    className="h-3.5 w-3.5 opacity-90 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  Get directions
                  <ExternalLink
                    className="h-3.5 w-3.5 opacity-70"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <MountainBase />
    </section>
  );
}