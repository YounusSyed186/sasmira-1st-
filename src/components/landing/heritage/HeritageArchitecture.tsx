"use client";

import React from "react";
import { heritageSectionData } from "./heritage.data";
import styles from "./heritage.module.css";

interface HeritageArchitectureProps {
  desktopWrapRef: React.RefObject<HTMLDivElement | null>;
  variant: "desktop" | "mobile";
}

export function HeritageArchitecture({
  desktopWrapRef,
  variant,
}: HeritageArchitectureProps) {
  const { architecture } = heritageSectionData;

  if (variant === "mobile") {
    return (
      <div className={`md:hidden my-4 ${styles.heritageArchitectureMobile}`}>
        <img
          src={architecture.mobileSrc}
          alt={architecture.alt}
          loading="lazy"
          decoding="async"
          className={styles.heritageArchitectureImg}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`hidden md:block ${styles.heritageArchitectureDesktop}`}
    >
      <div ref={desktopWrapRef} className="h-full w-full will-change-transform">
        <img
          src={architecture.desktopSrc}
          alt=""
          loading="lazy"
          decoding="async"
          className={styles.heritageArchitectureImg}
        />
      </div>
    </div>
  );
}
