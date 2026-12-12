export const heroMotion = {
  intro: {
    duration: 2.1,
    headlineStagger: 0.12,
    contentOffset: 16,
    ease: "power3.out",
  },
  pointer: {
    backgroundX: 4,
    backgroundY: 3,
    midgroundX: 8,
    midgroundY: 5,
    machineX: 14,
    machineY: 8,
    foregroundX: 18,
    foregroundY: 10,
    blueprintX: -4,
    blueprintY: -3,
    headlineX: 1.5,
    headlineY: 1,
    damping: 0.07,
  },
  scroll: {
    scrub: 0.7,
    phase1End: 0.2,
    phase2End: 0.5,
    phase3End: 0.75,
    observationScale: 1.025,
    approachScale: 1.09,
    textExitOffset: -48,
  },
  thread: {
    transitionAnchorX: 0.5,
    idleAmplitude: 2.5,
    cursorDeflection: 16,
  },
} as const;

