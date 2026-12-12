"use client";

import React from "react";
import { heroAssets } from "@/lib/assets/heroAssets";

interface HeroTransitionProps {
  transitionLayerRef: React.RefObject<HTMLDivElement | null>;
  weaveEdgeRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroTransition({
  transitionLayerRef,
  weaveEdgeRef,
}: HeroTransitionProps) {
  return (
    <div
      ref={transitionLayerRef}
      aria-hidden="true"
      className="pointer-events-none hidden md:block absolute inset-0 z-35 will-change-transform"
    >
      <div
        ref={weaveEdgeRef}
        className="absolute -top-24 left-0 right-0 h-28 overflow-hidden opacity-90"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 45%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 45%, #000 100%)",
        }}
      >
        <img
          src={heroAssets.textures.macroWeave}
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-center opacity-55 mix-blend-multiply"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(16,28,36,0) 0%, rgba(237,230,218,0.85) 70%, #EDE6DA 100%)",
          }}
        />
      </div>

      <div className="archival-transition-surface absolute inset-0" />
    </div>
  );
}
