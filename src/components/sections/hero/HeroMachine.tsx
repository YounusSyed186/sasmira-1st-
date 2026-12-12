"use client";

import React from "react";
import { heroAssets } from "@/lib/assets/heroAssets";

interface HeroMachineProps {
  scrollMachineRef: React.RefObject<HTMLDivElement | null>;
  introMachineRef: React.RefObject<HTMLDivElement | null>;
  parallaxMachineRef: React.RefObject<HTMLDivElement | null>;
  parallaxForegroundRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroMachine({
  scrollMachineRef,
  introMachineRef,
  parallaxMachineRef,
  parallaxForegroundRef,
}: HeroMachineProps) {
  return (
    <>
      {/* Desktop/Tablet uses unified panoramic midnight-blue laboratory plate in HeroEnvironment (zero double-edge ghosting) */}
      <div className="hidden" aria-hidden="true">
        <div ref={scrollMachineRef} />
        <div ref={introMachineRef} />
        <div ref={parallaxMachineRef} />
        <div ref={parallaxForegroundRef} />
      </div>

      <div className="md:hidden relative w-full my-1 overflow-visible flex justify-center">
        <div className="relative w-[96%] max-w-[380px] aspect-[3/4] max-h-[38svh] flex items-center justify-center">
          <img
            src={heroAssets.machinery.cutout640}
            alt={heroAssets.machinery.alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-auto object-contain object-center drop-shadow-[0_24px_40px_rgba(8,15,20,0.85)] select-none"
          />
        </div>
      </div>
    </>
  );
}

