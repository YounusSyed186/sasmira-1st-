"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMotion } from "@/components/motion/MotionProvider";
import { useVisibility } from "@/hooks/useVisibility";
import { heroMotion } from "@/lib/animation/motionTokens";

interface HeroResearchThreadProps {
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isInView?: boolean;
}

export function HeroResearchThread({
  pointerNormRef,
  scrollProgressRef,
  isInView = true,
}: HeroResearchThreadProps) {
  const { reducedMotion } = useMotion();
  const isDocVisible = useVisibility();
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || webglFailed) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    const keyLight = new THREE.DirectionalLight(0xede6da, 2.2);
    keyLight.position.set(1.2, 1.5, 1.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa6b5bd, 0.9);
    rimLight.position.set(-1.0, -0.5, 1.0);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight(0xede6da, 0.65));

    const basePoints = [
      new THREE.Vector3(0.46, 0.04, 0),
      new THREE.Vector3(0.16, -0.22, 0.04),
      new THREE.Vector3(-0.14, -0.54, 0.02),
      new THREE.Vector3(-0.46, -0.78, 0),
      new THREE.Vector3(-0.82, -0.91, 0),
      new THREE.Vector3(-1.05, -0.98, 0),
    ];

    const workingPoints = basePoints.map((p) => p.clone());
    const curve = new THREE.CatmullRomCurve3(workingPoints);

    const primaryMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#EDE6DA"),
      roughness: 0.42,
      metalness: 0.12,
      transparent: true,
      opacity: 0.88,
    });

    const secondaryMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#C4B59D"),
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 0.52,
    });

    let primaryGeo = new THREE.TubeGeometry(curve, 64, 0.0024, 6, false);
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat);
    scene.add(primaryMesh);

    const secondaryPoints = basePoints.map((p) => p.clone());
    const secondaryCurve = new THREE.CatmullRomCurve3(secondaryPoints);
    let secondaryGeo = new THREE.TubeGeometry(secondaryCurve, 56, 0.0013, 5, false);
    const secondaryMesh = new THREE.Mesh(secondaryGeo, secondaryMat);
    scene.add(secondaryMesh);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let dampedX = 0;
    let dampedY = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isInView || !isDocVisible || !renderer) return;

      const t = clock.getElapsedTime();
      const targetX = pointerNormRef.current.x;
      const targetY = pointerNormRef.current.y;
      const scrollP = scrollProgressRef.current;

      dampedX += (targetX - dampedX) * heroMotion.pointer.damping;
      dampedY += (targetY - dampedY) * heroMotion.pointer.damping;

      for (let i = 0; i < basePoints.length; i++) {
        const bp = basePoints[i];
        const weight = i === 0 || i === basePoints.length - 1 ? 0.12 : 1.0;
        const idleWave = Math.sin(t * 0.65 + i * 0.9) * 0.0055 * weight;
        const cursorShiftX = dampedX * 0.018 * weight;
        const cursorShiftY = -dampedY * 0.012 * weight;

        const scrollPullX = (0 - bp.x) * scrollP * (i > 1 ? 0.45 : 0.15);
        const scrollPullY = -scrollP * 0.08 * (i / basePoints.length);

        workingPoints[i].set(
          bp.x + idleWave + cursorShiftX + scrollPullX,
          bp.y + idleWave * 0.5 + cursorShiftY + scrollPullY,
          bp.z
        );

        secondaryPoints[i].set(
          workingPoints[i].x + 0.004 + Math.cos(t * 0.8 + i) * 0.0025 * weight,
          workingPoints[i].y - 0.003,
          workingPoints[i].z
        );
      }

      primaryGeo.dispose();
      primaryGeo = new THREE.TubeGeometry(curve, 64, 0.0024, 6, false);
      primaryMesh.geometry = primaryGeo;

      secondaryGeo.dispose();
      secondaryGeo = new THREE.TubeGeometry(secondaryCurve, 56, 0.0013, 5, false);
      secondaryMesh.geometry = secondaryGeo;

      primaryMat.opacity = 0.82 + scrollP * 0.16;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
      primaryGeo.dispose();
      secondaryGeo.dispose();
      primaryMat.dispose();
      secondaryMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [reducedMotion, webglFailed, isInView, isDocVisible, pointerNormRef, scrollProgressRef]);

  const showFallback = reducedMotion || webglFailed;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-25 overflow-hidden">
      {!showFallback ? (
        <>
          <div ref={mountRef} className="hidden md:block h-full w-full" />
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="md:hidden h-full w-full" fill="none">
            <path
              d="M 1050 420 C 820 480, 560 630, 0 880"
              stroke="#EDE6DA"
              strokeOpacity="0.72"
              strokeWidth="1.4"
            />
          </svg>
        </>
      ) : (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="h-full w-full" fill="none">
          <path
            d="M 1050 420 C 820 480, 560 630, 0 880"
            stroke="#EDE6DA"
            strokeOpacity="0.72"
            strokeWidth="1.4"
          />
          <path
            d="M 1054 424 C 824 484, 564 634, 0 884"
            stroke="#C4B59D"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        </svg>
      )}
    </div>
  );
}

