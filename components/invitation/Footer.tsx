"use client";

import { weddingConfig } from "../../lib/weddingConfig";
import { weddingDateLabel } from "../../lib/weddingDate";

const GOLD = "#d4b06a";

/** Line-dot-diamond ornament */
function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className="h-2.5 w-14 shrink-0 sm:h-3 sm:w-20"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient
          id="footerOrnamentFade"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="120"
          y2="0"
        >
          <stop offset="0" stopColor={GOLD} stopOpacity="0.15" />
          <stop offset="0.55" stopColor={GOLD} stopOpacity="0.9" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d="M8 6H120" stroke="url(#footerOrnamentFade)" strokeWidth="1" />
      <circle cx="3" cy="6" r="1.6" fill={GOLD} />
      <path d="M96 2L100.5 6L96 10L91.5 6Z" fill={GOLD} />
    </svg>
  );
}

/** Small geometric medallion */
function Medallion() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-10 w-10"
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
        <circle cx="24" cy="24" r="11.5" strokeOpacity="0.5" />
      </g>
      <circle cx="24" cy="24" r="2.8" fill={GOLD} />
    </svg>
  );
}

/** Thin diamond rule */
function DiamondRule() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[200px] items-center gap-3"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4b06a]/50" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#d4b06a]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4b06a]/50" />
    </div>
  );
}

export function Footer() {
  const { first, second } = weddingConfig.couple;
  const { footer, venue } = weddingConfig;

  return (
    <footer className="relative overflow-hidden bg-[#1f100f] px-6 py-16 text-center sm:py-20">
      {/* Soft top gold keyline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4b06a]/40 to-transparent"
      />

      {/* Very subtle radial glow behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#681721]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-lg">
        <Medallion />

        {/* Ornament + label */}
        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4">
          <Ornament />
          <p className="font-inria text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4b06a]/90">
            With love
          </p>
          <Ornament flip />
        </div>

        {/* Names */}
        <p className="mt-6 font-script text-[2.75rem] leading-none text-[#f8e9d4] tangerine-bold sm:text-5xl">
          <span className="block">{first}</span>
          <span className="my-1 block font-script text-3xl text-[#d4b06a] sm:text-4xl">
            &amp;
          </span>
          <span className="block">{second}</span>
        </p>

        <div className="mt-7">
          <DiamondRule />
        </div>

        {/* Warm closing message */}
        <p className="mx-auto mt-7 max-w-sm font-inria text-[15px] leading-relaxed text-[#f8e9d4]/80 sm:text-base">
          {footer.message ||
            "Thank you for celebrating this joyous day with us. Your presence is the greatest gift."}
        </p>

        {/* Date · Venue */}
        <p className="mt-8 font-inria text-[11px] uppercase tracking-[0.22em] text-[#d4b06a]/85">
          {weddingDateLabel}
          <span className="mx-2 text-[#d4b06a]/40">·</span>
          {venue.name}
        </p>
      </div>
    </footer>
  );
}