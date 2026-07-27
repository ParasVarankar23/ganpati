"use client";

import { useEffect, useState } from "react";

import OpeningLoader from "@/components/loader/OpeningLoader";

import Hero from "@/components/hero/Hero";
import Invitation from "@/components/invitation/Invitation";
import Countdown from "@/components/countdown/Countdown";
import Location from "@/components/location/Location";
import Gallery from "@/components/gallery/Gallery";
import Footer from "@/components/footer/Footer";

import MusicPlayer from "@/components/audio/MusicPlayer";

import FlowerRain from "@/components/effects/FlowerRain";
import GoldenParticles from "@/components/effects/GoldenParticles";
import TempleBell from "@/components/effects/TempleBell";
import FloatingDiyas from "@/components/effects/FloatingDiyas";
import MouseGlow from "@/components/effects/MouseGlow";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [autoScrollActive, setAutoScrollActive] = useState(false);
  const [showEntryButton, setShowEntryButton] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    if (!entered) {
      const timer = window.setTimeout(() => setShowEntryButton(true), 900);
      return () => window.clearTimeout(timer);
    }
    setShowEntryButton(false);
    return undefined;
  }, [entered]);

  useEffect(() => {
    if (!entered) return;

    let cancelled = false;
    setAutoScrollActive(true);

    const sections = Array.from(document.querySelectorAll("[data-auto-section]"));

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const easeInOutCubic = (value) =>
      value < 0.5
        ? 4 * value * value * value
        : 1 - Math.pow(-2 * value + 2, 3) / 2;

    const smoothScrollTo = (targetY, duration) =>
      new Promise((resolve) => {
        const startY = window.scrollY || window.pageYOffset || 0;
        const distance = targetY - startY;
        const startTime = performance.now();

        const step = (now) => {
          if (cancelled) {
            resolve();
            return;
          }

          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = easeInOutCubic(progress);

          window.scrollTo(0, startY + distance * eased);

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };

        requestAnimationFrame(step);
      });

    const runAutoScroll = async () => {
      await sleep(450);

      for (let index = 0; index < sections.length; index += 1) {
        if (cancelled) return;

        const section = sections[index];
        const targetY = Math.max(
          0,
          section.getBoundingClientRect().top + window.scrollY - 90
        );

        await smoothScrollTo(targetY, 1800);

        if (cancelled) return;

        if (index < sections.length - 1) {
          await sleep(2600);
        }
      }

      setAutoScrollActive(false);
    };

    runAutoScroll();

    const stopAutoScroll = () => {
      if (!cancelled) {
        cancelled = true;
        setAutoScrollActive(false);
      }
    };

    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchmove", stopAutoScroll, { passive: true });
    window.addEventListener("keydown", stopAutoScroll);

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", stopAutoScroll);
      window.removeEventListener("touchmove", stopAutoScroll);
      window.removeEventListener("keydown", stopAutoScroll);
    };
  }, [entered]);

  return (
    <>
      {!entered ? (
        <OpeningLoader onEnter={() => setEntered(true)} showEntryButton={showEntryButton} />
      ) : (
        <>
          <MusicPlayer play={entered} />

          <main className="relative overflow-x-hidden bg-[#120909] text-white">
            {/* Premium Effects */}
            <MouseGlow />
            <GoldenParticles />
            <FlowerRain />
            <TempleBell />
            <FloatingDiyas />

            {/* Website Sections */}
            <section data-auto-section="hero" className="scroll-mt-10">
              <Hero />
            </section>

            <section data-auto-section="invitation" className="scroll-mt-10">
              <Invitation />
            </section>

            <section data-auto-section="countdown" className="scroll-mt-10">
              <Countdown />
            </section>

            <section data-auto-section="gallery" className="scroll-mt-10">
              <Gallery />
            </section>

            <section data-auto-section="location" className="scroll-mt-10">
              <Location />
            </section>

            <section data-auto-section="footer" className="scroll-mt-10">
              <Footer />
            </section>
          </main>

        </>
      )}
    </>
  );
}