"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotion } from "@/components/motion/MotionProvider";

interface HeroHeadlineProps {
  eyebrowRef: React.RefObject<HTMLParagraphElement | null>;
  line1Ref: React.RefObject<HTMLSpanElement | null>;
  line2Ref: React.RefObject<HTMLSpanElement | null>;
  parallaxHeadlineRef: React.RefObject<HTMLDivElement | null>;
  scrollHeadlineRef: React.RefObject<HTMLDivElement | null>;
}

const CYCLING_DISCIPLINES = [
  "AN INSTITUTION OF SCIENTIFIC DISCOVERY — EST. 1950",
  "A2LA & NABL ACCREDITED TESTING LABORATORIES",
  "CENTRE OF EXCELLENCE · TECHNICAL & AGROTEXTILES",
  "TECHNOLOGY TRANSFER & HIGHER EDUCATION",
];

export function HeroHeadline({
  eyebrowRef,
  line1Ref,
  line2Ref,
  parallaxHeadlineRef,
  scrollHeadlineRef,
}: HeroHeadlineProps) {
  const { reducedMotion } = useMotion();
  const [index, setIndex] = useState(0);
  const tickerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = setInterval(() => {
      if (!tickerRef.current) return;
      gsap.to(tickerRef.current, {
        yPercent: -100,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % CYCLING_DISCIPLINES.length);
          if (!tickerRef.current) return;
          gsap.fromTo(
            tickerRef.current,
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
          );
        },
      });
    }, 3400);

    return () => {
      clearInterval(interval);
      if (tickerRef.current) gsap.killTweensOf(tickerRef.current);
    };
  }, [reducedMotion]);

  return (
    <div ref={scrollHeadlineRef} className="relative z-[15] will-change-transform">
      <div ref={parallaxHeadlineRef} className="will-change-transform">
        {/* Changing / Cycling Institutional Focus Ticker */}
        <p
          ref={eyebrowRef}
          className="hero-eyebrow mb-4 sm:mb-5 lg:mb-6 overflow-hidden h-[1.5em] flex items-center"
          aria-live="off"
        >
          <span ref={tickerRef} className="inline-block will-change-transform">
            {CYCLING_DISCIPLINES[index]}
          </span>
        </p>

        <h1 className="hero-heading m-0">
          <span className="block overflow-hidden pb-[0.06em]">
            <span ref={line1Ref} className="block will-change-transform">
              Spearheading
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.1em] -mt-[0.04em]">
            <span ref={line2Ref} className="block italic will-change-transform">
              Transformation.
            </span>
          </span>
        </h1>

        {/* Fine Horizontal Heritage-Stone Accent Rule (as in reference) */}
        <div
          aria-hidden="true"
          className="mt-5 sm:mt-6 h-px w-12 bg-[var(--heritage-stone)] opacity-75"
        />
      </div>
    </div>
  );
}

