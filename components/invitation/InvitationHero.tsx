"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { weddingConfig } from "../../lib/weddingConfig";
import { weddingDateLabel } from "../../lib/weddingDate";
import { CalendarDays, MapPin } from "lucide-react";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const u = (n: number) => `calc(var(--u) * ${n})`;

const place = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: u(x),
  top: u(y),
  width: u(w),
  height: u(h),
});

const IMAGES = {
  background: "/assests/img/bgHero.webp",
  backgroundMobile: "/assests/img/bgHero-mobile.webp",
  ganesh: "/assests/img/ganesh.webp",
  flowerRight: "/assests/img/flower-2.webp",
  flowerLeft: "/assests/img/flower-1.webp",
  curtainLeft: "/assests/img/curtain-1.webp",
  curtainRight: "/assests/img/curtain-2.webp",
  brideGroom: "/assests/img/brideGroom.webp",
};

const layerImg = "absolute max-w-none select-none pointer-events-none";

function useHeroImagesReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;

    const srcs = [
      isDesktop ? IMAGES.background : IMAGES.backgroundMobile,
      IMAGES.curtainLeft,
      IMAGES.curtainRight,
      IMAGES.ganesh,
      IMAGES.flowerLeft,
      IMAGES.flowerRight,
      IMAGES.brideGroom,
    ];

    const finish = () => {
      if (!cancelled) setReady(true);
    };

    const timeout = setTimeout(finish, 4000);

    Promise.all(
      srcs.map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode().catch(() => {});
      })
    ).then(() => {
      clearTimeout(timeout);
      finish();
    });

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  return ready;
}

function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      style={{
        width: u(120),
        height: u(12),
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <defs>
        <linearGradient
          id="ornamentFade"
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
      <path d="M8 6H120" stroke="url(#ornamentFade)" strokeWidth="1" />
      <circle cx="3" cy="6" r="1.6" fill="#8E4938" />
      <path d="M96 2L100.5 6L96 10L91.5 6Z" fill="#8E4938" />
    </svg>
  );
}

export function InvitationHero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const imagesReady = useHeroImagesReady();
  const { first, second } = weddingConfig.couple;
  const { address } = weddingConfig.venue;

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const fadeVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 1.1,
        ease: REVEAL_EASE,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.9,
        ease: REVEAL_EASE,
      },
    },
  };

  const softScaleVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 1.05,
        ease: REVEAL_EASE,
      },
    },
  };

  const animateState = imagesReady ? "visible" : "hidden";

  return (
    <>
      {/* ══════════════════════════════════════════════
          MOBILE  (< md)
      ══════════════════════════════════════════════ */}
      <motion.section
        aria-labelledby="invitation-title-mobile"
        variants={containerVariants}
        initial="hidden"
        animate={animateState}
        className="relative flex w-full items-center justify-center overflow-hidden bg-[#FAF1E2] md:hidden"
      >
        <div
          className="invitation-stage relative shrink-0 overflow-hidden text-[#8E4938]"
          style={
            {
              "--u": "min(1px, calc(100vw / 402))",
              width: "calc(var(--u) * 402)",
              height: "calc(var(--u) * 874)",
            } as CSSProperties
          }
        >
          {/* Background */}
          <motion.img
            variants={fadeVariants}
            src={IMAGES.backgroundMobile}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
          />

          {/* Curtains */}
          <motion.div
            variants={fadeVariants}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <img
              src={IMAGES.curtainRight}
              alt=""
              className="absolute"
              style={{
                left: "calc(var(--u) * 200)",
                top: "calc(var(--u) * -13)",
                height: "calc(var(--u) * 310)",
                width: "calc(var(--u) * 249)",
              }}
            />
            <img
              src={IMAGES.curtainLeft}
              alt=""
              className="absolute"
              style={{
                left: "calc(var(--u) * -23)",
                top: "calc(var(--u) * -1)",
                height: "calc(var(--u) * 301)",
                width: "calc(var(--u) * 222)",
              }}
            />
          </motion.div>

          {/* Ganesh */}
          <motion.img
            variants={softScaleVariants}
            src={IMAGES.ganesh}
            alt="Lord Ganesh"
            className="absolute"
            style={{
              left: "calc(var(--u) * 165)",
              top: "calc(var(--u) * 33)",
              width: "calc(var(--u) * 67)",
              height: "calc(var(--u) * 67)",
            }}
          />

          {/* शुभ विवाह + ornaments */}
          <motion.div
            variants={itemVariants}
            className="absolute flex items-center justify-center"
            style={{
              left: "calc(var(--u) * 70)",
              top: "calc(var(--u) * 108)",
              width: "calc(var(--u) * 262)",
              height: "calc(var(--u) * 36)",
              gap: "calc(var(--u) * 8)",
            }}
          >
            <svg
              viewBox="0 0 120 12"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
              style={{
                width: "calc(var(--u) * 48)",
                height: "calc(var(--u) * 8)",
              }}
            >
              <defs>
                <linearGradient
                  id="ornamentFadeMobile"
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
              <path d="M8 6H120" stroke="url(#ornamentFadeMobile)" strokeWidth="1.2" />
              <circle cx="3" cy="6" r="1.8" fill="#8E4938" />
              <path d="M96 2L100.5 6L96 10L91.5 6Z" fill="#8E4938" />
            </svg>

            <p
              className="whitespace-nowrap text-center font-devanagari font-medium text-[#8E4938]"
              style={{
                fontSize: "calc(var(--u) * 24)",
                lineHeight: 1.2,
              }}
            >
              शुभ विवाह
            </p>

            <svg
              viewBox="0 0 120 12"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
              style={{
                width: "calc(var(--u) * 48)",
                height: "calc(var(--u) * 8)",
                transform: "scaleX(-1)",
              }}
            >
              <path d="M8 6H120" stroke="url(#ornamentFadeMobile)" strokeWidth="1.2" />
              <circle cx="3" cy="6" r="1.8" fill="#8E4938" />
              <path d="M96 2L100.5 6L96 10L91.5 6Z" fill="#8E4938" />
            </svg>
          </motion.div>

          {/* Invitation message */}
          <motion.p
            variants={itemVariants}
            className="absolute text-center font-inria text-[#8E4938]"
            style={{
              left: "calc(var(--u) * 87)",
              top: "calc(var(--u) * 176)",
              width: "calc(var(--u) * 236)",
              fontSize: "calc(var(--u) * 15)",
              lineHeight: 1.45,
            }}
          >
            With joyous hearts, 
            <br />
            we, invite you to
            <br />
            the wedding of
          </motion.p>

          {/* Names */}
          <motion.h1
            id="invitation-title-mobile"
            variants={itemVariants}
            className="absolute whitespace-nowrap text-center font-script tangerine-bold text-[#8E4938]"
            style={{
              left: "calc(var(--u) * 92)",
              top: "calc(var(--u) * 241)",
              width: "calc(var(--u) * 233)",
              fontSize: "calc(var(--u) * 45)",
            }}
          >
            {first} &amp; {second}
          </motion.h1>

          {/* Flowers */}
          <motion.img
            variants={fadeVariants}
            src={IMAGES.flowerLeft}
            alt=""
            className="absolute"
            style={{
              left: "calc(var(--u) * -37)",
              top: "calc(var(--u) * 547)",
              height: "calc(var(--u) * 326)",
              width: "calc(var(--u) * 249)",
            }}
            aria-hidden="true"
          />
          <motion.img
            variants={fadeVariants}
            src={IMAGES.flowerRight}
            alt=""
            className="absolute"
            style={{
              left: "calc(var(--u) * 189)",
              top: "calc(var(--u) * 505)",
              height: "calc(var(--u) * 369)",
              width: "calc(var(--u) * 282)",
            }}
            aria-hidden="true"
          />

          {/* Bride & Groom */}
          <motion.img
            variants={softScaleVariants}
            src={IMAGES.brideGroom}
            alt={`${first} and ${second}`}
            className="absolute"
            style={{
              left: "calc(var(--u) * 55)",
              top: "calc(var(--u) * 399)",
              height: "calc(var(--u) * 383)",
              width: "calc(var(--u) * 286)",
            }}
          />

          {/* Bottom cream bar */}
          <motion.div
            variants={itemVariants}
            className="absolute"
            style={{
              left: "calc(var(--u) * 44)",
              top: "calc(var(--u) * 757)",
              height: "calc(var(--u) * 75)",
              width: "calc(var(--u) * 313)",
              backgroundColor: "#EBD8BC",
              opacity: 0.95,
              borderRadius: "2px",
              boxShadow: "0 2px 10px rgba(142, 73, 56, 0.08)",
            }}
          />

          {/* Date group */}
          <motion.div
            variants={itemVariants}
            className="absolute flex items-center"
            style={{
              left: "calc(var(--u) * 58)",
              top: "calc(var(--u) * 781)",
              gap: "calc(var(--u) * 5)",
            }}
          >
            <CalendarDays
              className="shrink-0"
              color="#BD8055"
              strokeWidth={1.6}
              aria-hidden="true"
              style={{
                width: "calc(var(--u) * 15)",
                height: "calc(var(--u) * 15)",
              }}
            />
            <span
              className="whitespace-nowrap font-inria font-medium uppercase tracking-wider text-[#8E4938]"
              style={{
                fontSize: "calc(var(--u) * 12)",
              }}
            >
              {weddingDateLabel}
            </span>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={fadeVariants}
            aria-hidden="true"
            className="absolute bg-[#BD8055]/50"
            style={{
              left: "calc(var(--u) * 198)",
              top: "calc(var(--u) * 770)",
              height: "calc(var(--u) * 48)",
              width: 1,
            }}
          />

          {/* Venue group */}
          <motion.div
            variants={itemVariants}
            className="absolute flex items-start"
            style={{
              left: "calc(var(--u) * 212)",
              top: "calc(var(--u) * 778)",
              gap: "calc(var(--u) * 5)",
            }}
          >
            <MapPin
              className="mt-0.5 shrink-0"
              color="#BD8055"
              strokeWidth={1.6}
              aria-hidden="true"
              style={{
                width: "calc(var(--u) * 12)",
                height: "calc(var(--u) * 12)",
              }}
            />
            <span
              className="font-inria font-medium uppercase tracking-wider text-[#8E4938]"
              style={{
                fontSize: "calc(var(--u) * 10.5)",
                lineHeight: 1.25,
                maxWidth: "calc(var(--u) * 130)",
              }}
            >
              {address}
            </span>
          </motion.div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════════
          DESKTOP  (≥ md)
      ══════════════════════════════════════════════ */}
      <motion.section
        aria-labelledby="invitation-title"
        variants={containerVariants}
        initial="hidden"
        animate={animateState}
        className="relative hidden w-full overflow-hidden bg-[#FAF1E2] [container-type:inline-size] md:block"
      >
        <div
          className="relative left-1/2 -translate-x-1/2 text-[#8E4938]"
          style={
            {
              "--u": "max(0.22px, calc(100cqw / 1440))",
              width: u(1440),
              height: u(1180),
            } as CSSProperties
          }
        >
          {/* Background */}
          <motion.img
            variants={fadeVariants}
            className={layerImg}
            style={place(-1680, -120, 3200, 1380)}
            src={IMAGES.background}
            alt=""
            aria-hidden="true"
          />

          {/* Curtains */}
          <motion.div
            variants={fadeVariants}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <img
              className={layerImg}
              style={place(-25, -1, 560, 720)}
              src={IMAGES.curtainLeft}
              alt=""
            />
            <img
              className={layerImg}
              style={place(850, -1, 620, 740)}
              src={IMAGES.curtainRight}
              alt=""
            />
          </motion.div>

          {/* Flowers */}
          <motion.img
            variants={fadeVariants}
            className={layerImg}
            style={place(-30, 640, 500, 540)}
            src={IMAGES.flowerLeft}
            alt=""
            aria-hidden="true"
          />
          <motion.img
            variants={fadeVariants}
            className={layerImg}
            style={place(1025, 615, 440, 570)}
            src={IMAGES.flowerRight}
            alt=""
            aria-hidden="true"
          />

          {/* Ganesh */}
          <motion.img
            variants={softScaleVariants}
            className={layerImg}
            style={place(596, 55, 198, 198)}
            src={IMAGES.ganesh}
            alt="Lord Ganesh"
          />

          {/* शुभ विवाह + ornaments */}
          <motion.div
            variants={itemVariants}
            className="absolute flex items-center justify-center"
            style={{
              ...place(380, 270, 640, 70),
              gap: u(18),
            }}
          >
            <Ornament />
            <p
              className="whitespace-nowrap text-center font-devanagari font-medium text-[#8E4938]"
              style={{ fontSize: u(50), lineHeight: u(66) }}
            >
              शुभ विवाह
            </p>
            <Ornament flip />
          </motion.div>

          {/* Invitation message */}
          <motion.p
            variants={itemVariants}
            className="absolute text-center font-inria montserrat-regular text-[#8E4938]"
            style={{
              ...place(320, 370, 800, 150),
              fontSize: u(35),
              lineHeight: u(46),
            }}
          >
            With joyous hearts, 
            <br />
           we, invite you to
            <br />
            the wedding of
          </motion.p>

          {/* Names */}
          <motion.h1
            id="invitation-title"
            ref={titleRef}
            tabIndex={-1}
            variants={itemVariants}
            className="absolute text-center font-script font-normal outline-none tangerine-bold text-[#8E4938]"
            style={{
              ...place(220, 540, 1000, 120),
              fontSize: u(82),
              lineHeight: u(98),
              letterSpacing: "0.01em",
            }}
          >
            {first} &amp; {second}
          </motion.h1>

          {/* Bride & Groom */}
          <motion.img
            variants={softScaleVariants}
            className={layerImg}
            style={place(540, 635, 385, 460)}
            src={IMAGES.brideGroom}
            alt={`${first} and ${second}`}
          />

          {/* Bottom cream bar */}
          <motion.div
            variants={itemVariants}
            className="absolute grid items-center rounded-sm"
            style={{
              ...place(410, 1066, 620, 78),
              gridTemplateColumns: "1fr auto 1fr",
              backgroundColor: "#EBD8BC",
              paddingInline: u(22),
              columnGap: u(16),
              boxShadow: "0 2px 12px rgba(142, 73, 56, 0.08)",
            }}
          >
            {/* Date */}
            <div
              className="flex min-w-0 items-center justify-center text-center"
              style={{ gap: u(9) }}
            >
              <CalendarDays
                className="shrink-0"
                color="#BD8055"
                strokeWidth={1.6}
                aria-hidden="true"
                style={{ width: u(22), height: u(22) }}
              />
              <span
                className="font-inria font-medium uppercase tracking-wider text-[#8E4938]"
                style={{
                  fontSize: u(15.5),
                  lineHeight: 1.2,
                }}
              >
                {weddingDateLabel}
              </span>
            </div>

            {/* Divider */}
            <div
              className="bg-[#BD8055]/45"
              style={{ width: 1, height: u(28) }}
              aria-hidden="true"
            />

            {/* Venue */}
            <div
              className="flex min-w-0 items-center justify-start text-left"
              style={{ gap: u(9) }}
            >
              <MapPin
                className="shrink-0"
                color="#BD8055"
                strokeWidth={1.6}
                aria-hidden="true"
                style={{ width: u(22), height: u(22) }}
              />
              <span
                className="font-inria font-medium uppercase tracking-wider text-[#8E4938]"
                style={{
                  fontSize: u(13.5),
                  lineHeight: 1.3,
                }}
              >
                {address}
              </span>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}