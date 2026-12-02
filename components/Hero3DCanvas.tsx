"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle sculptural 3D champagne-gold hair-strand ribbon + ambient light dust.
 * Dynamically imports Three.js only when reduced motion is off and canvas is visible.
 */
export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    let disposed = false;
    let animationFrameId = 0;
    let cleanupFn: (() => void) | null = null;

    const initThree = async () => {
      try {
        const THREE = await import("three");
        if (disposed || !container) return;

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0.2, 6.2);

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        // Lighting
        const ambient = new THREE.AmbientLight(0xf7f1e8, 0.45);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xf1d99b, 2.6);
        keyLight.position.set(4, 5, 5);
        scene.add(keyLight);

        const rimLight = new THREE.PointLight(0xa82337, 2.2, 16);
        rimLight.position.set(-3.5, -1.5, 2.5);
        scene.add(rimLight);

        const goldAccent = new THREE.PointLight(0xd4af62, 2.4, 14);
        goldAccent.position.set(2.5, -2.5, 3);
        scene.add(goldAccent);

        // Sculptural golden ribbon group (two intertwined silk-hair curves)
        const ribbonGroup = new THREE.Group();
        const createRibbonStrand = (
          radiusOffset: number,
          phase: number,
          thickness: number,
          colorHex: number
        ) => {
          const points: InstanceType<typeof THREE.Vector3>[] = [];
          const count = 90;
          for (let i = 0; i <= count; i++) {
            const t = (i / count) * Math.PI * 2.4 - Math.PI * 1.2;
            const x = t * 1.85;
            const y =
              Math.sin(t * 1.45 + phase) * 0.85 +
              Math.cos(t * 0.65) * 0.25;
            const z =
              Math.cos(t * 1.35 + phase) * (0.7 + radiusOffset) - 0.5;
            points.push(new THREE.Vector3(x, y, z));
          }
          const curve = new THREE.CatmullRomCurve3(points);
          const geometry = new THREE.TubeGeometry(curve, 140, thickness, 16, false);
          const material = new THREE.MeshStandardMaterial({
            color: colorHex,
            metalness: 0.86,
            roughness: 0.24,
            transparent: true,
            opacity: 0.88,
          });
          return new THREE.Mesh(geometry, material);
        };

        const primaryStrand = createRibbonStrand(0.15, 0, 0.055, 0xd4af62);
        const secondaryStrand = createRibbonStrand(-0.15, 1.4, 0.032, 0xf1d99b);
        const tertiaryStrand = createRibbonStrand(0.28, 2.6, 0.022, 0x9e7a34);

        ribbonGroup.add(primaryStrand, secondaryStrand, tertiaryStrand);
        ribbonGroup.position.set(0.4, 0.15, 0);
        ribbonGroup.rotation.z = -0.18;
        scene.add(ribbonGroup);

        // Delicate gold dust particles
        const particleCount = 110;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 11;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3)
        );
        const particleMat = new THREE.PointsMaterial({
          color: 0xf1d99b,
          size: 0.032,
          transparent: true,
          opacity: 0.55,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // Pointer parallax
        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          targetX = nx * 0.18;
          targetY = -ny * 0.12;
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        let isVisible = true;
        const observer = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          animationFrameId = requestAnimationFrame(animate);
          if (!isVisible) return;

          const t = clock.getElapsedTime();
          ribbonGroup.rotation.y += (targetX - ribbonGroup.rotation.y) * 0.04;
          ribbonGroup.rotation.x += (targetY - ribbonGroup.rotation.x) * 0.04;
          ribbonGroup.position.y = 0.15 + Math.sin(t * 0.65) * 0.12;
          primaryStrand.rotation.x = Math.sin(t * 0.35) * 0.08;
          secondaryStrand.rotation.x = Math.cos(t * 0.4) * 0.1;
          particles.rotation.y = t * 0.03;

          renderer.render(scene, camera);
        };
        animate();

        cleanupFn = () => {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          observer.disconnect();
          cancelAnimationFrame(animationFrameId);
          primaryStrand.geometry.dispose();
          (primaryStrand.material as InstanceType<typeof THREE.Material>).dispose();
          secondaryStrand.geometry.dispose();
          (secondaryStrand.material as InstanceType<typeof THREE.Material>).dispose();
          tertiaryStrand.geometry.dispose();
          (tertiaryStrand.material as InstanceType<typeof THREE.Material>).dispose();
          particleGeo.dispose();
          particleMat.dispose();
          renderer.dispose();
        };
      } catch {
        setWebglFailed(true);
      }
    };

    void initThree();

    return () => {
      disposed = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(212,175,98,0.16),transparent_55%)] ${
          webglFailed ? "block" : "hidden motion-reduce:block"
        }`}
      />
    </div>
  );
}
