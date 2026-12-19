"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(
      isMobile ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Sculptural dark-studio lighting (electric blue, violet & soft cyan rim)
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.42);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 36, 18, 2);
    blueLight.position.set(-4.2, 2.4, 3.8);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 34, 18, 2);
    violetLight.position.set(4.2, -2.5, 3.5);
    scene.add(violetLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, 24, 16, 2);
    cyanRim.position.set(0, 3.8, -3.2);
    scene.add(cyanRim);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Sleek sculpted metallic obsidian TorusKnot centerpiece
    const knotGeo = new THREE.TorusKnotGeometry(
      1.12,
      0.32,
      isMobile ? 96 : 180,
      isMobile ? 16 : 32,
      2,
      3
    );
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 0.95,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    root.add(knotMesh);

    // Delicate glowing cyan wireframe ribbon hugging the sculpture
    const knotWireGeo = new THREE.TorusKnotGeometry(
      1.14,
      0.335,
      isMobile ? 64 : 110,
      12,
      2,
      3
    );
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const knotWire = new THREE.Mesh(knotWireGeo, knotWireMat);
    root.add(knotWire);

    // 2. Precision sleek gyroscope rings
    const ring1Group = new THREE.Group();
    ring1Group.rotation.set(Math.PI / 2.4, 0.35, 0.15);
    const ring1Geo = new THREE.TorusGeometry(2.22, 0.008, 12, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.25,
    });
    ring1Group.add(new THREE.Mesh(ring1Geo, ring1Mat));

    const node1Geo = new THREE.SphereGeometry(0.055, 16, 16);
    const node1Mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const node1 = new THREE.Mesh(node1Geo, node1Mat);
    node1.position.set(2.22, 0, 0);
    ring1Group.add(node1);
    const halo1Geo = new THREE.SphereGeometry(0.14, 12, 12);
    const halo1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.26,
    });
    node1.add(new THREE.Mesh(halo1Geo, halo1Mat));
    root.add(ring1Group);

    const ring2Group = new THREE.Group();
    ring2Group.rotation.set(Math.PI / 1.75, -0.5, 0.35);
    const ring2Geo = new THREE.TorusGeometry(2.58, 0.006, 12, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.22,
    });
    ring2Group.add(new THREE.Mesh(ring2Geo, ring2Mat));

    const node2Geo = new THREE.SphereGeometry(0.045, 16, 16);
    const node2Mat = new THREE.MeshBasicMaterial({ color: 0xc4b5fd });
    const node2 = new THREE.Mesh(node2Geo, node2Mat);
    node2.position.set(-2.58, 0, 0);
    ring2Group.add(node2);
    root.add(ring2Group);

    // 3. Soft sparse depth dust particles
    const starCount = isMobile ? 36 : 80;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color: 0xcbd5e1,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / 900, 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const renderFrame = (t: number) => {
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      root.rotation.y = t * 0.16 + current.x * 0.48 + scrollProgress * 0.8;
      root.rotation.x =
        current.y * 0.34 + Math.sin(t * 0.35) * 0.09 + scrollProgress * 0.25;
      root.position.y = Math.sin(t * 0.72) * 0.08;

      knotMesh.rotation.z = t * 0.09;
      knotWire.rotation.copy(knotMesh.rotation);

      const a1 = t * 0.72;
      node1.position.set(Math.cos(a1) * 2.22, Math.sin(a1) * 2.22, 0);

      const a2 = -t * 0.52;
      node2.position.set(Math.cos(a2) * 2.58, Math.sin(a2) * 2.58, 0);

      ring1Group.rotation.z = 0.15 + t * 0.05;
      ring2Group.rotation.z = 0.35 - t * 0.04;

      blueLight.intensity = 34 + Math.sin(t * 1.1) * 6;
      violetLight.intensity = 32 + Math.cos(t * 1.0) * 6;

      stars.rotation.y = -t * 0.018 + current.x * 0.1;
      stars.rotation.x = current.y * 0.06;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.4);
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        renderFrame(clock.getElapsedTime());
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();

      knotGeo.dispose();
      knotMat.dispose();
      knotWireGeo.dispose();
      knotWireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      node1Geo.dispose();
      node1Mat.dispose();
      halo1Geo.dispose();
      halo1Mat.dispose();
      node2Geo.dispose();
      node2Mat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-blue-400/20">
          <div className="h-44 w-44 rounded-full border border-violet-400/25" />
          <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-blue-500/30 via-violet-500/30 to-cyan-400/20 blur-xl" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D metallic sculpture"
    />
  );
}
