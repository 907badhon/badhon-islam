"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FooterCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.9, 6.2);
    camera.lookAt(0, -0.4, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 3D Perspective Wireframe Horizon for Footer
    const planeGeo = new THREE.PlaneGeometry(24, 10, 44, 20);
    planeGeo.rotateX(-Math.PI / 2.2);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const baseCoords = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      baseCoords[i * 3] = posAttr.getX(i);
      baseCoords[i * 3 + 1] = posAttr.getY(i);
      baseCoords[i * 3 + 2] = posAttr.getZ(i);
    }

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe2b96f,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });

    const mesh = new THREE.Mesh(planeGeo, wireMat);
    mesh.position.set(0, -1.2, -1);
    scene.add(mesh);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    let time = 0;
    let rafId = 0;

    const animate = () => {
      time += 0.01;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = baseCoords[i * 3];
        const by = baseCoords[i * 3 + 1];
        const bz = baseCoords[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.4 + time) * 0.32 +
          Math.cos(bz * 0.5 - time * 0.7) * 0.25;
        posAttr.setY(i, by + wave);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      planeGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,transparent_0%,black_55%,black_100%)]"
      aria-hidden="true"
    />
  );
}
