"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";

interface SectionThreadConnectorProps {
  variant?: "dark" | "ivory";
  pathD?: string;
  className?: string;
}

/**
 * Lightweight, section-local SVG research thread that continues the physical
 * ivory/heritage-stone fibre motif from the hero through subsequent sections.
 */
export function SectionThreadConnector({
  variant = "dark",
  pathD = "M 720 0 C 720 55, 680 95, 720 140 C 755 180, 720 220, 720 260",
  className = "",
}: SectionThreadConnectorProps) {
  const { reducedMotion } = useMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !pathRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const len = pathRef.current.getTotalLength();
      gsap.set(pathRef.current, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });

      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 88%",
          end: "bottom 40%",
          scrub: 0.6,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  const strokeColor = variant === "dark" ? "#EDE6DA" : "#6E6251";
  const strokeOpacity = variant === "dark" ? 0.42 : 0.35;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <path
          ref={pathRef}
          d={pathD}
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
