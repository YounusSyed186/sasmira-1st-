"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMotion } from "@/components/motion/MotionProvider";

/** An abstract material study, not a representation of measured SASMIRA data. */
export function AtlasTextileField() {
  const { reducedMotion } = useMotion();
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || failed || !mountRef.current || window.innerWidth < 768) return;
    const mount = mountRef.current;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      queueMicrotask(() => setFailed(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20);
    camera.position.set(0, 0.35, 5.7);
    const group = new THREE.Group();
    group.rotation.x = -0.42;
    group.rotation.z = -0.12;
    scene.add(group);

    const columns = 74;
    const rows = 30;
    const vertices = new Float32Array(columns * rows * 3);
    const horizontal: number[] = [];
    const vertical: number[] = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const i = row * columns + col;
        if (col < columns - 1) horizontal.push(i, i + 1);
        if (row < rows - 1 && col % 3 === 0) vertical.push(i, i + columns);
      }
    }

    const positions = new THREE.BufferAttribute(vertices, 3);
    const lengthwise = new THREE.BufferGeometry();
    lengthwise.setAttribute("position", positions);
    lengthwise.setIndex(horizontal);
    const crosswise = new THREE.BufferGeometry();
    crosswise.setAttribute("position", positions);
    crosswise.setIndex(vertical);
    const warp = new THREE.LineSegments(lengthwise, new THREE.LineBasicMaterial({ color: 0xc4b59d, transparent: true, opacity: 0.46, depthWrite: false }));
    const weft = new THREE.LineSegments(crosswise, new THREE.LineBasicMaterial({ color: 0xa6b5bd, transparent: true, opacity: 0.22, depthWrite: false }));
    group.add(warp, weft);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };
    mount.addEventListener("pointermove", onPointerMove);
    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let visible = true;
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    visibility.observe(mount);
    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      const time = clock.getElapsedTime();
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const x = (col / (columns - 1) - 0.5) * 5.6;
          const y = (row / (rows - 1) - 0.5) * 3.0;
          const index = (row * columns + col) * 3;
          vertices[index] = x;
          vertices[index + 1] = y;
          vertices[index + 2] = Math.sin(x * 1.75 + time * 0.36) * 0.19 + Math.cos(y * 2.6 - time * 0.27) * 0.11 + Math.sin((x + y) * 2.1) * 0.08;
        }
      }
      positions.needsUpdate = true;
      group.rotation.y += (pointerX * 0.18 - group.rotation.y) * 0.035;
      group.rotation.x += (-0.42 - pointerY * 0.1 - group.rotation.x) * 0.035;
      renderer.render(scene, camera);
    };
    animate();

    const onContextLost = (event: Event) => { event.preventDefault(); setFailed(true); };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      group.remove(warp, weft);
      lengthwise.dispose();
      crosswise.dispose();
      (warp.material as THREE.Material).dispose();
      (weft.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion, failed]);

  return <div ref={mountRef} aria-hidden="true" className="atlas-textile-field absolute inset-0 pointer-events-auto" />;
}
