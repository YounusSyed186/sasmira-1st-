"use client";

import React from "react";

interface HeroScrollIndicatorProps {
  indicatorRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroScrollIndicator({ indicatorRef }: HeroScrollIndicatorProps) {
  return (
    <div
      ref={indicatorRef}
      aria-hidden="true"
      className="pointer-events-none hidden md:flex items-center gap-3.5 absolute bottom-8 z-30"
      style={{ left: "var(--grid-margin)" }}
    >
      <div className="relative h-9 w-px bg-[var(--technical-line)] overflow-hidden">
        <div className="hero-scroll-line absolute inset-0 bg-[var(--archival-ivory)]" />
      </div>
      <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--titanium-silver)]">
        Scroll to explore
      </span>
    </div>
  );
}

