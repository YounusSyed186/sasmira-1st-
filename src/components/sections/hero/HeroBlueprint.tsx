"use client";

import React from "react";

interface HeroBlueprintProps {
  parallaxRef: React.RefObject<HTMLDivElement | null>;
  blueprintRef: React.RefObject<SVGSVGElement | null>;
}

/**
 * Programmatic circular knitting elevation & concentric creel blueprint
 * positioned in the lower-left/center technical zone (as in reference).
 */
export function HeroBlueprint({ parallaxRef, blueprintRef }: HeroBlueprintProps) {
  return (
    <div
      aria-hidden="true"
      ref={parallaxRef}
      className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block will-change-transform"
    >
      <svg
        ref={blueprintRef}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.22]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Bottom-left/center elevation wireframe of circular knitting system */}
        <g transform="translate(340, 695)">
          {/* Axis crosshairs */}
          <line x1="-115" y1="68" x2="115" y2="68" stroke="#A6B5BD" strokeWidth="0.6" strokeDasharray="3 4" />
          <line x1="0" y1="-28" x2="0" y2="155" stroke="#A6B5BD" strokeWidth="0.6" strokeDasharray="3 4" />

          {/* Overhead creel ring elevation */}
          <ellipse cx="0" cy="6" rx="86" ry="20" stroke="#A6B5BD" strokeWidth="0.85" />
          <ellipse cx="0" cy="6" rx="64" ry="14" stroke="#EDE6DA" strokeWidth="0.55" strokeDasharray="2 3" />
          <line x1="-86" y1="6" x2="-86" y2="34" stroke="#A6B5BD" strokeWidth="0.65" />
          <line x1="86" y1="6" x2="86" y2="34" stroke="#A6B5BD" strokeWidth="0.65" />
          <line x1="-54" y1="18" x2="-34" y2="52" stroke="#A6B5BD" strokeWidth="0.5" />
          <line x1="54" y1="18" x2="34" y2="52" stroke="#A6B5BD" strokeWidth="0.5" />

          {/* Cylinder & octagonal base */}
          <rect x="-36" y="48" width="72" height="24" stroke="#A6B5BD" strokeWidth="0.8" />
          <polygon
            points="-46,72 46,72 60,92 60,138 -60,138 -60,92"
            stroke="#A6B5BD"
            strokeWidth="0.85"
          />
          <rect x="-24" y="96" width="48" height="36" stroke="#EDE6DA" strokeWidth="0.55" strokeOpacity="0.6" />

          {/* Registration ticks */}
          <circle cx="-86" cy="6" r="2.2" fill="#EDE6DA" />
          <circle cx="86" cy="6" r="2.2" fill="#EDE6DA" />
        </g>
      </svg>
    </div>
  );
}

