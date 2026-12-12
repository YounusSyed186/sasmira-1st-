"use client";

import React from "react";

interface HeroAnnotationsProps {
  annotationsRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroAnnotations({ annotationsRef }: HeroAnnotationsProps) {
  return (
    <div
      ref={annotationsRef}
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 z-25 will-change-opacity"
    >
      {/* Upper-Right Annotation (matches reference) */}
      <div className="absolute top-[21%] right-[3.5%] xl:right-[4.5%] flex items-start gap-2.5">
        <div className="relative flex items-center mt-2">
          <span className="h-[5px] w-[5px] rounded-full bg-[var(--archival-ivory)] ring-4 ring-[rgba(237,230,218,0.16)]" />
          <span className="h-px w-8 xl:w-12 bg-[var(--technical-line)]" />
        </div>
        <div className="hero-annotation-label max-w-[190px]">
          <div className="text-[var(--archival-ivory)]">KNITTING RESEARCH PLATFORM</div>
          <div className="text-[rgba(166,181,189,0.78)]">
            FOR ADVANCED TEXTILE DEVELOPMENT
          </div>
        </div>
      </div>

      {/* Bottom-Left/Center Blueprint Caption (matches reference) */}
      <div className="hidden xl:flex absolute bottom-[8%] left-[34%] items-center gap-3">
        <div className="hero-annotation-label">
          <div className="text-[var(--archival-ivory)]">CIRCULAR KNITTING SYSTEM</div>
          <div className="text-[rgba(166,181,189,0.75)]">
            TEXTILE RESEARCH · SASMIRA LAB
          </div>
        </div>
      </div>
    </div>
  );
}

