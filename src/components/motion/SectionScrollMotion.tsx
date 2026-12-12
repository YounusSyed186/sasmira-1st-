"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SectionScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("main > section:not(#hero-top)");
      sections.forEach((section) => {
        const heading = section.querySelector<HTMLElement>("h2:not(.sr-only)");
        if (heading) {
          gsap.fromTo(heading, { y: 30, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });
        }
        const visuals = Array.from(section.querySelectorAll<HTMLElement>("figure, article"));
        visuals.slice(0, 4).forEach((visual, index) => {
          gsap.fromTo(visual, { y: 22, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.95, delay: Math.min(index * 0.08, 0.24), ease: "power2.out",
            scrollTrigger: { trigger: visual, start: "top 94%", once: true },
          });
        });
      });
    });
    return () => context.revert();
  }, []);
  return null;
}
