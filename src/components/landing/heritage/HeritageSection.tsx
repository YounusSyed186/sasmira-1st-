"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { HeritageArchitecture } from "./HeritageArchitecture";
import { HeritageHeading } from "./HeritageHeading";
import { HeritageHighlights } from "./HeritageHighlights";
import styles from "./heritage.module.css";

export function HeritageSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const desktopArchRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.registerPlugin(ScrollTrigger);

      // Entrance choreography: "An Archive Coming to Life"
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Phase A — Chapter introduction
      tl.fromTo(
        labelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.65, ease: "power2.out" },
        0
      ).fromTo(
        dividerRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.75, ease: "power3.out" },
        0.08
      );

      // Phase B — Sequential Headline Emergence
      const lines = gsap.utils.toArray<HTMLElement>("[data-heritage-line]");
      tl.fromTo(
        lines,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.15
      );

      // Phase D — Introduction Reveal
      tl.fromTo(
        introRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
        0.48
      );

      // Phase E — Institutional Highlights & Vertical Separators
      const highlights = gsap.utils.toArray<HTMLElement>("[data-heritage-highlight]");
      const seps = gsap.utils.toArray<HTMLElement>("[data-heritage-sep]");

      tl.fromTo(
        highlights,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: "power2.out" },
        0.62
      );
      if (seps.length) {
        tl.fromTo(
          seps,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
          0.65
        );
      }

      // Phase C — Scroll-linked Architectural Ink Development & Subtle Parallax (Desktop)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (!desktopArchRef.current) return;
        gsap.fromTo(
          desktopArchRef.current,
          { opacity: 0.35, scale: 1.025, y: 18 },
          {
            opacity: 1,
            scale: 1,
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="manifesto-destination"
      ref={sectionRef}
      aria-labelledby="heritage-intro-heading"
      className={styles.heritageSection}
    >
      {/* Layer 2 & 3: Desktop Architectural Artwork + Soft Paper Dissolve */}
      <HeritageArchitecture desktopWrapRef={desktopArchRef} variant="desktop" />

      {/* Layer 4: Consistent Cotton Paper Grain */}
      <div aria-hidden="true" className={styles.heritageGrain} />

      {/* Layer 6: Editorial Content */}
      <div
        className="relative z-10 mx-auto py-14 sm:py-20 lg:py-24 xl:py-28"
        style={{
          maxWidth: "1600px",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <HeritageHeading
          labelRef={labelRef}
          dividerRef={dividerRef}
          introRef={introRef}
        />

        {/* Mobile Dedicated Architectural Crop (between intro & highlights) */}
        <HeritageArchitecture desktopWrapRef={desktopArchRef} variant="mobile" />

        <HeritageHighlights />
      </div>
    </section>
  );
}
