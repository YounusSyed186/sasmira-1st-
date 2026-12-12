"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { heroMotion } from "@/lib/animation/motionTokens";

export interface ParallaxTargets {
  background: React.RefObject<HTMLDivElement | null>;
  blueprint: React.RefObject<HTMLDivElement | null>;
  machine: React.RefObject<HTMLDivElement | null>;
  foreground: React.RefObject<HTMLDivElement | null>;
  headline: React.RefObject<HTMLDivElement | null>;
  lightSpot: React.RefObject<HTMLDivElement | null>;
}

export function usePointerParallax(
  containerRef: React.RefObject<HTMLElement | null>,
  targets: ParallaxTargets,
  enabled: boolean
) {
  const pointerNorm = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const container = containerRef.current;
    if (!container) return;

    const makeQuick = (el: HTMLDivElement | null, duration = 0.75) =>
      el
        ? {
            x: gsap.quickTo(el, "x", { duration, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration, ease: "power3.out" }),
          }
        : null;

    const bgQ = makeQuick(targets.background.current, 0.9);
    const bpQ = makeQuick(targets.blueprint.current, 0.95);
    const mcQ = makeQuick(targets.machine.current, 0.8);
    const fgQ = makeQuick(targets.foreground.current, 0.7);
    const hlQ = makeQuick(targets.headline.current, 1.0);
    const lsQ = makeQuick(targets.lightSpot.current, 0.85);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerNorm.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };

      const { x, y } = pointerNorm.current;
      bgQ?.x(x * heroMotion.pointer.backgroundX);
      bgQ?.y(y * heroMotion.pointer.backgroundY);
      bpQ?.x(x * heroMotion.pointer.blueprintX);
      bpQ?.y(y * heroMotion.pointer.blueprintY);
      mcQ?.x(x * heroMotion.pointer.machineX);
      mcQ?.y(y * heroMotion.pointer.machineY);
      fgQ?.x(x * heroMotion.pointer.foregroundX);
      fgQ?.y(y * heroMotion.pointer.foregroundY);
      hlQ?.x(x * heroMotion.pointer.headlineX);
      hlQ?.y(y * heroMotion.pointer.headlineY);
      lsQ?.x(x * 36);
      lsQ?.y(y * 24);
    };

    const onPointerLeave = () => {
      pointerNorm.current = { x: 0, y: 0 };
      [bgQ, bpQ, mcQ, fgQ, hlQ, lsQ].forEach((q) => {
        q?.x(0);
        q?.y(0);
      });
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [containerRef, targets, enabled]);

  return pointerNorm;
}
