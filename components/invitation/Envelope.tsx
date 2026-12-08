"use client";

import { useId, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { WaxSeal } from "./WaxSeal";
import { weddingConfig } from "../../lib/weddingConfig";
import { cn } from "../../lib/utils";

const OPEN_EASE = [0.65, 0, 0.35, 1] as const;

/* Geometry lives in a 300 x 200 box (the envelope is 3:2). */
const ENV_W = 300;
const FLAP_TIP_Y = 124; // wavy flap reaches 62% of the height
const POCKET_V_Y = 104;

/**
 * Builds the flap outline: straight top edge, then two softly undulating
 * edges that meet at a point, echoing the scalloped flap of the reference.
 */
function buildFlapPath(): string {
  const startY = 10;
  const steps = 56;
  const cycles = 2.5;
  const amplitude = 4.2;
  const dx = -ENV_W / 2;
  const dy = FLAP_TIP_Y - startY;
  const len = Math.hypot(dx, dy);
  const nx = dy / len;
  const ny = -dx / len;

  const right: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const taper = Math.min(1, t * 6, (1 - t) * 6);
    const off = amplitude * taper * Math.sin(2 * Math.PI * cycles * t);
    right.push([ENV_W + dx * t + nx * off, startY + dy * t + ny * off]);
  }

  const fmt = (n: number) => n.toFixed(2);
  const rightPart = right.slice(1).map(([x, y]) => `L${fmt(x)} ${fmt(y)}`);
  const leftPart = right
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => `L${fmt(ENV_W - x)} ${fmt(y)}`);

  return `M0 0 H${ENV_W} V${startY} ${rightPart.join(" ")} ${leftPart.join(" ")} Z`;
}

const FLAP_PATH = buildFlapPath();
const POCKET_PATH = `M0 0 L${ENV_W / 2} ${POCKET_V_Y} L${ENV_W} 0 V200 H0 Z`;

interface EnvelopeProps {
  onOpened: () => void;
}

export function Envelope({ onOpened }: EnvelopeProps) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const [isOpening, setIsOpening] = useState(false);
  const [isFlapOnTop, setIsFlapOnTop] = useState(true);
  const hasStartedRef = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const namesRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const grainId = `grain-${uid}`;
  const flapGradId = `flap-${uid}`;
  const pocketGradId = `pocket-${uid}`;

  const handleOpen = async () => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    setIsOpening(true);

    if (shouldReduceMotion) {
      onOpened();
      return;
    }

    const stage = stageRef.current!;
    const caption = captionRef.current!;
    const names = namesRef.current!;
    const seal = sealRef.current!;
    const flap = flapRef.current!;
    const card = cardRef.current!;

    animate(caption, { opacity: 0 }, { duration: 0.4 });
    animate(names, { opacity: 0 }, { duration: 0.5 });
    await animate(
      seal,
      { y: -8, scale: 1.06 },
      { duration: 0.25, ease: "easeOut" },
    );
    await animate(
      seal,
      { y: 14, scale: 0.8, opacity: 0 },
      { duration: 0.45, ease: "easeIn" },
    );

    await animate(flap, { rotateX: -180 }, { duration: 1, ease: OPEN_EASE });
    setIsFlapOnTop(false);

    await animate(card, { y: "-120%" }, { duration: 1.1, ease: OPEN_EASE });
    await animate(
      stage,
      { opacity: 0, y: -24 },
      { duration: 0.6, ease: "easeInOut" },
    );

    onOpened();
  };

  return (
    <div
      ref={stageRef}
      className="flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-16"
    >
      <button
        type="button"
        onClick={handleOpen}
        disabled={isOpening}
        aria-label={`Open the wedding invitation for ${weddingConfig.couple.first} and ${weddingConfig.couple.second}`}
        className={cn(
          "relative aspect-[3/2] w-[min(84vw,520px)] touch-manipulation rounded-sm outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-[#BD8055] focus-visible:ring-offset-[10px] focus-visible:ring-offset-[#FAF1E2]",
          isOpening
            ? "cursor-default"
            : "cursor-pointer motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99]",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0">
          {/* Shared paper grain + gradients */}
          <svg
            width="0"
            height="0"
            className="absolute"
            focusable="false"
            aria-hidden="true"
          >
            <defs>
              <filter id={grainId} x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.65"
                  numOctaves="4"
                  seed="12"
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0.18 0"
                  result="tint"
                />
                <feComposite in="tint" in2="SourceAlpha" operator="in" />
              </filter>
              {/* Flap – warm ivory → champagne */}
              <linearGradient id={flapGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FAF1E2" />
                <stop offset="45%" stopColor="#F5E8D4" />
                <stop offset="100%" stopColor="#EBD8BC" />
              </linearGradient>
              {/* Pocket – slightly deeper */}
              <linearGradient id={pocketGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F7EDDC" />
                <stop offset="50%" stopColor="#EBD8BC" />
                <stop offset="100%" stopColor="#E2C9A8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Back of the envelope */}
          <div className="paper-texture absolute inset-0 rounded-[4px] bg-[#F5E8D4] shadow-[0_22px_40px_-16px_rgba(142,73,56,0.22),0_3px_10px_rgba(142,73,56,0.08)]" />

          {/* Invitation card */}
          <div
            ref={cardRef}
            className="absolute bottom-[8%] left-[7%] right-[7%] top-[8%] flex flex-col items-center justify-center overflow-hidden rounded-[3px]"
            style={{
              zIndex: 10,
              backgroundColor: "#EBD8BC",
              border: "1px solid rgba(142, 73, 56, 0.18)",
              boxShadow: "inset 0 0 0 1px rgba(250, 241, 226, 0.45)",
            }}
          >
            {/* soft paper texture overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.3]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0 0.32 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* content */}
            <div className="relative z-10 flex flex-col items-center px-4 text-center">
              <p
                className="font-devanagari text-[11px] font-medium tracking-wide sm:text-[12px]"
                style={{ color: "#8E4938" }}
              >
                शुभ विवाह
              </p>

              <div
                className="my-2 h-px w-10 opacity-60"
                style={{ backgroundColor: "#BD8055" }}
                aria-hidden="true"
              />

              <p
                className="font-body text-[8px] uppercase tracking-[0.28em] sm:text-[9px]"
                style={{ color: "#8E4938" }}
              >
                Together with their families
              </p>

              <p
                className="mt-1.5 font-script tangerine-bold leading-none"
                style={{
                  color: "#8E4938",
                  fontSize: "clamp(18px, 4.2vw, 26px)",
                }}
              >
                {weddingConfig.couple.first} &amp; {weddingConfig.couple.second}
              </p>
            </div>
          </div>

          {/* Pocket */}
          <div
            className="absolute inset-0"
            style={{
              zIndex: 20,
              filter: "drop-shadow(0 -2px 6px rgba(142,73,56,0.10))",
            }}
          >
            <svg
              viewBox={`0 0 ${ENV_W} 200`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path d={POCKET_PATH} fill={`url(#${pocketGradId})`} />
              <path
                d={POCKET_PATH}
                fill="#000"
                filter={`url(#${grainId})`}
                opacity="1"
              />
              <path
                d={`M0 200 L${ENV_W / 2 - 22} ${POCKET_V_Y - 3} M${ENV_W} 200 L${ENV_W / 2 + 22} ${POCKET_V_Y - 3}`}
                fill="none"
                stroke="rgba(142,73,56,0.12)"
                strokeWidth="0.7"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Wavy flap */}
          <div
            className="absolute inset-0"
            style={{
              zIndex: isFlapOnTop ? 30 : 5,
              perspective: "1200px",
              filter: "drop-shadow(0 5px 10px rgba(142,73,56,0.14))",
            }}
          >
            <div
              ref={flapRef}
              className="absolute inset-x-0 top-0"
              style={{
                height: `${(FLAP_TIP_Y / 200) * 100}%`,
                transformOrigin: "50% 0%",
              }}
            >
              <svg
                viewBox={`0 0 ${ENV_W} ${FLAP_TIP_Y}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <path d={FLAP_PATH} fill={`url(#${flapGradId})`} />
                <path
                  d={FLAP_PATH}
                  fill="#000"
                  filter={`url(#${grainId})`}
                  opacity="1"
                />
                <path
                  d={FLAP_PATH}
                  fill="none"
                  stroke="rgba(189,128,85,0.22)"
                  strokeWidth="0.55"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>

          {/* Soft light */}
          <div className="pointer-events-none absolute inset-0 z-[35] bg-[radial-gradient(ellipse_at_28%_12%,rgba(250,241,226,0.55),transparent_55%)]" />

          {/* Wax seal */}
          <div className="pointer-events-none absolute inset-x-0 top-[62%] z-40 flex -translate-y-1/2 justify-center">
            <div ref={sealRef}>
              <WaxSeal />
            </div>
          </div>
        </div>
      </button>

      <p
        ref={captionRef}
        className="font-body text-[11px] uppercase tracking-[0.32em] text-[#8E4938]/70"
      >
        Tap the seal to open
      </p>
    </div>
  );
}