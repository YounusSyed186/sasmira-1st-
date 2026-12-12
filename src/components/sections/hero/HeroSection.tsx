"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import { heroMotion } from "@/lib/animation/motionTokens";
import { HeroEnvironment } from "./HeroEnvironment";
import { HeroBlueprint } from "./HeroBlueprint";
import { HeroMachine } from "./HeroMachine";
import { HeroHeadline } from "./HeroHeadline";
import { HeroContent } from "./HeroContent";
import { HeroAnnotations } from "./HeroAnnotations";
import { HeroResearchThread } from "./HeroResearchThread";
import { HeroScrollIndicator } from "./HeroScrollIndicator";
import { HeroTransition } from "./HeroTransition";

export function HeroSection() {
  const { reducedMotion } = useMotion();
  const [isInView, setIsInView] = useState(true);

  const heroWrapperRef = useRef<HTMLElement>(null);
  const stickyStageRef = useRef<HTMLDivElement>(null);

  const scrollBgRef = useRef<HTMLDivElement>(null);
  const materialBgRef = useRef<HTMLDivElement>(null);
  const parallaxBgRef = useRef<HTMLDivElement>(null);
  const lightSpotRef = useRef<HTMLDivElement>(null);
  const parallaxBlueprintRef = useRef<HTMLDivElement>(null);
  const blueprintSvgRef = useRef<SVGSVGElement>(null);

  const scrollMachineRef = useRef<HTMLDivElement>(null);
  const introMachineRef = useRef<HTMLDivElement>(null);
  const parallaxMachineRef = useRef<HTMLDivElement>(null);
  const parallaxForegroundRef = useRef<HTMLDivElement>(null);

  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const parallaxHeadlineRef = useRef<HTMLDivElement>(null);
  const scrollHeadlineRef = useRef<HTMLDivElement>(null);

  const supportingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollContentRef = useRef<HTMLDivElement>(null);

  const annotationsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const transitionLayerRef = useRef<HTMLDivElement>(null);
  const weaveEdgeRef = useRef<HTMLDivElement>(null);

  const scrollProgressRef = useRef(0);

  const parallaxTargets = useMemo(
    () => ({
      background: parallaxBgRef,
      blueprint: parallaxBlueprintRef,
      machine: parallaxMachineRef,
      foreground: parallaxForegroundRef,
      headline: parallaxHeadlineRef,
      lightSpot: lightSpotRef,
    }),
    []
  );

  const pointerNormRef = usePointerParallax(
    stickyStageRef,
    parallaxTargets,
    !reducedMotion
  );

  useEffect(() => {
    const el = heroWrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.registerPlugin(ScrollTrigger);

      const introTl = gsap.timeline({ defaults: { ease: heroMotion.intro.ease } });

      if (introMachineRef.current) {
        introTl.fromTo(
          introMachineRef.current,
          { scale: 1.035, x: 24, opacity: 0.85 },
          { scale: 1, x: 0, opacity: 1, duration: 1.05, ease: "power3.out" },
          0.1
        );
      }
      if (eyebrowRef.current) {
        introTl.fromTo(eyebrowRef.current, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.25);
      }
      const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
      if (lines.length) {
        introTl.fromTo(
          lines,
          { yPercent: 100, opacity: 0.65 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: heroMotion.intro.headlineStagger, ease: "power3.out" },
          0.32
        );
      }
      if (supportingRef.current) {
        introTl.fromTo(supportingRef.current, { y: heroMotion.intro.contentOffset, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, 0.78);
      }
      if (ctaRef.current) {
        introTl.fromTo(ctaRef.current, { y: heroMotion.intro.contentOffset, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, 0.92);
      }
      if (annotationsRef.current) {
        introTl.fromTo(annotationsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.9 }, 1.15);
      }
      if (scrollIndicatorRef.current) {
        introTl.fromTo(scrollIndicatorRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7 }, 1.45);
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.set(transitionLayerRef.current, { yPercent: 115, autoAlpha: 0 });
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroWrapperRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: heroMotion.scroll.scrub,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              scrollProgressRef.current = self.progress;
            },
          },
        });

        scrollTl
          .to(scrollBgRef.current, { scale: 1.03, ease: "none", duration: 0.2 }, 0)
          .to(scrollHeadlineRef.current, { y: -10, ease: "none", duration: 0.2 }, 0)
          .to(scrollIndicatorRef.current, { autoAlpha: 0, ease: "none", duration: 0.14 }, 0.02)
          .to(blueprintSvgRef.current, { opacity: 0.12, ease: "none", duration: 0.2 }, 0)
          .to(scrollBgRef.current, { scale: 1.08, xPercent: -1.5, ease: "none", duration: 0.3 }, 0.2)
          .to(scrollBgRef.current, { autoAlpha: 0, ease: "none", duration: 0.22 }, 0.22)
          .fromTo(materialBgRef.current, { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, ease: "none", duration: 0.22 }, 0.22)
          .to(scrollContentRef.current, { y: heroMotion.scroll.textExitOffset, autoAlpha: 0, ease: "none", duration: 0.28 }, 0.22)
          .to(annotationsRef.current, { autoAlpha: 0, ease: "none", duration: 0.22 }, 0.28)
          .to(scrollHeadlineRef.current, { yPercent: -18, autoAlpha: 0, ease: "none", duration: 0.26 }, 0.3)
          .to(scrollBgRef.current, { scale: 1.1, ease: "none", duration: 0.25 }, 0.5)
          .to(materialBgRef.current, { autoAlpha: 0, ease: "none", duration: 0.18 }, 0.5)
          .to(blueprintSvgRef.current, { opacity: 0.04, ease: "none", duration: 0.25 }, 0.5)
          .to(transitionLayerRef.current, { autoAlpha: 1, ease: "none", duration: 0.04 }, 0.56)
          .fromTo(transitionLayerRef.current, { yPercent: 115 }, { yPercent: 0, ease: "none", duration: 0.42 }, 0.56);
      });

      return () => mm.revert();
    },
    { scope: heroWrapperRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="hero-top"
      ref={heroWrapperRef}
      aria-label="SASMIRA — The Science of Transformation"
      className={`relative w-full bg-[var(--hero-deep-shadow)] ${reducedMotion ? "min-h-[100svh]" : "min-h-[100svh] md:h-[170vh]"
        }`}
    >
      <div
        ref={stickyStageRef}
        className={`relative w-full overflow-hidden ${reducedMotion ? "min-h-[100svh]" : "min-h-[100svh] md:sticky md:top-0 md:h-[100svh]"
          }`}
      >
        <HeroEnvironment parallaxRef={parallaxBgRef} lightSpotRef={lightSpotRef} scrollBgRef={scrollBgRef} materialBgRef={materialBgRef} />
        <HeroBlueprint parallaxRef={parallaxBlueprintRef} blueprintRef={blueprintSvgRef} />

        <div className="hidden md:block">
          <HeroMachine
            scrollMachineRef={scrollMachineRef}
            introMachineRef={introMachineRef}
            parallaxMachineRef={parallaxMachineRef}
            parallaxForegroundRef={parallaxForegroundRef}
          />
        </div>

        <HeroResearchThread
          pointerNormRef={pointerNormRef}
          scrollProgressRef={scrollProgressRef}
          isInView={isInView}
        />

        <HeroAnnotations annotationsRef={annotationsRef} />

        <div
          className="relative z-20 mx-auto flex min-h-[100svh] md:h-full flex-col justify-between md:justify-center pt-[calc(var(--header-height)+14px)] pb-8 md:pt-[calc(var(--header-height)+16px)] md:pb-16"
          style={{
            maxWidth: "var(--grid-max-width)",
            paddingLeft: "var(--grid-margin)",
            paddingRight: "var(--grid-margin)",
          }}
        >
          <div className="w-full md:max-w-[60%] lg:max-w-[55%] xl:max-w-[52%]">
            <HeroHeadline
              eyebrowRef={eyebrowRef}
              line1Ref={line1Ref}
              line2Ref={line2Ref}
              parallaxHeadlineRef={parallaxHeadlineRef}
              scrollHeadlineRef={scrollHeadlineRef}
            />

            <div className="md:hidden">
              <HeroMachine
                scrollMachineRef={scrollMachineRef}
                introMachineRef={introMachineRef}
                parallaxMachineRef={parallaxMachineRef}
                parallaxForegroundRef={parallaxForegroundRef}
              />
            </div>

            <HeroContent
              supportingRef={supportingRef}
              ctaRef={ctaRef}
              scrollContentRef={scrollContentRef}
            />
          </div>
        </div>

        {!reducedMotion && <HeroScrollIndicator indicatorRef={scrollIndicatorRef} />}
        {!reducedMotion && <HeroTransition transitionLayerRef={transitionLayerRef} weaveEdgeRef={weaveEdgeRef} />}
      </div>
    </section>
  );
}

