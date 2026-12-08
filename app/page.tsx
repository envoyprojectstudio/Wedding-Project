"use client";

import { useEffect, useState } from "react";
import { Countdown } from "../components/invitation/Countdown";
import { Envelope } from "../components/invitation/Envelope";
import { EventSchedule } from "../components/invitation/EventSchedule";
import { Footer } from "../components/invitation/Footer";
import { InvitationHero } from "../components/invitation/InvitationHero";
import { Reveal } from "../components/invitation/Reveal";
import { RsvpForm } from "../components/invitation/RsvpForm";
import { Venue } from "../components/invitation/Venue";

// Hero images that should be warmed up while the envelope is still closed
const HERO_IMAGES = [
  "/assests/img/curtain-1.webp",
  "/assests/img/curtain-2.webp",
  "/assests/img/ganesh.webp",
  "/assests/img/flower-1.webp",
  "/assests/img/flower-2.webp",
  "/assests/img/brideGroom.webp",
];

export default function Index() {
  const [isOpened, setIsOpened] = useState(false);

  // Start downloading hero images while the envelope is showing,
  // so they are already cached when the hero section mounts.
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const bg = isDesktop
      ? "/assests/img/bgHero.webp"
      : "/assests/img/bgHero-mobile.webp";

    [bg, ...HERO_IMAGES].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <main className=" min-h-dvh overflow-x-clip ">
      {isOpened ? (
        <>
          <InvitationHero />
          {/* <Reveal>
            <Countdown />
          </Reveal> */}
          <Reveal>
            <Venue />
          </Reveal>
          {/* <Reveal>
            <EventSchedule />
          </Reveal> */}
          <Reveal>
            <RsvpForm />
          </Reveal>
          <Footer />
        </>
      ) : (
        <Envelope onOpened={() => setIsOpened(true)} />
      )}
    </main>
  );
}