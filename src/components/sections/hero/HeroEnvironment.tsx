"use client";

import React from "react";
import { heroAssets } from "@/lib/assets/heroAssets";

interface HeroEnvironmentProps {
  parallaxRef: React.RefObject<HTMLDivElement | null>;
  lightSpotRef: React.RefObject<HTMLDivElement | null>;
  scrollBgRef: React.RefObject<HTMLDivElement | null>;
  materialBgRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroEnvironment({
  parallaxRef,
  lightSpotRef,
  scrollBgRef,
  materialBgRef,
}: HeroEnvironmentProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--hero-deep-shadow)]"
    >
      {/* Authentic Midnight-Blue Graded SASMIRA Laboratory Panoramic Backdrop */}
      <div ref={scrollBgRef} className="absolute inset-[-3%] will-change-transform">
        <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
          <picture className="block h-full w-full">
            <source media="(min-width: 1280px)" srcSet={heroAssets.environment.desktop1920} type="image/webp" />
            <img
              src={heroAssets.environment.desktop1280}
              alt=""
              fetchPriority="high"
              decoding="async"
              className="hero-environment-image h-full w-full object-cover object-right opacity-95"
            />
          </picture>
        </div>
      </div>

      {/* Conceptual fibre study appears only during the scroll from machine to material. */}
      <div
        ref={materialBgRef}
        data-hero-material
        className="hidden md:block absolute inset-[-3%] opacity-0 will-change-transform"
        style={{ visibility: "hidden" }}
      >
        <img
          src="/assets/sasmira/textures/generated/macro-textile-weave-enhanced.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,15,20,.94)_0%,rgba(8,15,20,.56)_47%,rgba(8,15,20,.3)_100%)]" />
      </div>

      {/* Subtle Bottom-Left Woven Textile Wave Corner (as in reference) */}
      <div
        className="hidden md:block absolute bottom-0 left-0 w-[44vw] h-[34vh] overflow-hidden opacity-45"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 90% at 15% 100%, #000 25%, rgba(0,0,0,0.4) 55%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 90% at 15% 100%, #000 25%, rgba(0,0,0,0.4) 55%, transparent 82%)",
        }}
      >
        <img
          src={heroAssets.environment.bottomWeave}
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-right-bottom"
        />
      </div>

      {/* Left-side quiet shadow gradient for monumental typography contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(8,15,20,0.94) 0%, rgba(16,28,36,0.72) 40%, rgba(16,28,36,0.12) 68%, rgba(8,15,20,0.28) 100%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,15,20,0.62) 0%, rgba(8,15,20,0) 20%, rgba(8,15,20,0) 76%, rgba(8,15,20,0.85) 100%)",
        }}
      />

      <div
        className="hero-ambient-light absolute -top-[18%] right-[-8%] h-[78vh] w-[62vw] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(166,181,189,0.12) 0%, rgba(32,55,68,0.06) 45%, transparent 72%)",
        }}
      />

      <div
        ref={lightSpotRef}
        className="hidden lg:block absolute top-[12%] right-[10%] h-[56vh] w-[42vw] rounded-full opacity-45 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, rgba(237,230,218,0.08) 0%, rgba(166,181,189,0.03) 42%, transparent 70%)",
        }}
      />

      <div className="hero-grain-overlay absolute inset-0" />
    </div>
  );
}

