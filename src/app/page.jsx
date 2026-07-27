"use client";

import { useState } from "react";

import OpeningLoader from "@/components/loader/OpeningLoader";

import Hero from "@/components/hero/Hero";
import Invitation from "@/components/invitation/Invitation";
import Countdown from "@/components/countdown/Countdown";
import Location from "@/components/location/Location";

import MusicPlayer from "@/components/audio/MusicPlayer";

import FlowerRain from "@/components/effects/FlowerRain";
import GoldenParticles from "@/components/effects/GoldenParticles";
import TempleBell from "@/components/effects/TempleBell";
import FloatingDiyas from "@/components/effects/FloatingDiyas";
import MouseGlow from "@/components/effects/MouseGlow";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered ? (
        <OpeningLoader onEnter={() => setEntered(true)} />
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
            <Hero />

            <Invitation />

            <Countdown />

            <Location />

          </main>
        </>
      )}
    </>
  );
}