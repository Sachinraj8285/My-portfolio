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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Subtle studio lighting for minimal dark obsidian + emerald rim aesthetic
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x10b981, 18, 16, 2);
    emeraldRim.position.set(-4, -2.5, 4);
    scene.add(emeraldRim);

    const coolRim = new THREE.PointLight(0x71717a, 10, 14, 2);
    coolRim.position.set(4, 3, -3);
    scene.add(coolRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner faceted dark obsidian core
    const innerGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x111114,
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // Inner glowing emerald wireframe skeleton
    const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.32,
    });
    const innerEdges = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    innerEdges.scale.setScalar(1.01);
    rootGroup.add(innerEdges);

    // 2. Outer architectural geodesic wireframe cage
    const outerGeo = new THREE.IcosahedronGeometry(1.78, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerGeo);
    const outerEdgesMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.22,
    });
    const outerCage = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
    rootGroup.add(outerCage);

    // 3. Vertex node points on the outer cage (deduplicated)
    const uniqueVertices: number[] = [];
    const seen = new Set<string>();
    const posAttr = outerGeo.getAttribute("position");
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(2)}_${y.toFixed(2)}_${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVertices.push(x, y, z);
      }
    }
    const vertexGeo = new THREE.BufferGeometry();
    vertexGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(uniqueVertices, 3)
    );
    const vertexMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const vertexPoints = new THREE.Points(vertexGeo, vertexMat);
    outerCage.add(vertexPoints);

    // 4. Precision orbital rings with traveling data packets
    const ring1Group = new THREE.Group();
    ring1Group.rotation.set(Math.PI / 2.6, 0.3, 0.2);
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.009, 12, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    });
    ring1Group.add(new THREE.Mesh(ring1Geo, ring1Mat));

    const packet1Geo = new THREE.SphereGeometry(0.055, 16, 16);
    const packet1Mat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const packet1 = new THREE.Mesh(packet1Geo, packet1Mat);
    packet1.position.set(2.38, 0, 0);
    ring1Group.add(packet1);

    const packet1Trail = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.22,
      })
    );
    packet1.add(packet1Trail);
    rootGroup.add(ring1Group);

    const ring2Group = new THREE.Group();
    ring2Group.rotation.set(Math.PI / 1.75, -0.55, 0.4);
    const ring2Geo = new THREE.TorusGeometry(2.72, 0.007, 12, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.22,
    });
    ring2Group.add(new THREE.Mesh(ring2Geo, ring2Mat));

    const packet2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xe4e4e7 })
    );
    packet2.position.set(-2.72, 0, 0);
    ring2Group.add(packet2);
    rootGroup.add(ring2Group);

    // 5. Subtle deep particle starfield constellation
    const starCount = 110;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.9 + Math.random() * 2.2;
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
      color: 0xa1a1aa,
      size: 0.032,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Pointer & scroll tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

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

    const renderFrame = (elapsed: number) => {
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;

      // Base gentle motion + mouse parallax tilt + scroll rotation
      rootGroup.rotation.y =
        elapsed * 0.16 + currentPointer.x * 0.5 + scrollFactor * 0.9;
      rootGroup.rotation.x =
        currentPointer.y * 0.35 + Math.sin(elapsed * 0.4) * 0.08 + scrollFactor * 0.25;
      rootGroup.position.y = Math.sin(elapsed * 0.75) * 0.09;

      // Counter-rotate inner core vs outer geodesic shell
      innerMesh.rotation.y = -elapsed * 0.24;
      innerMesh.rotation.x = elapsed * 0.14;
      innerEdges.rotation.copy(innerMesh.rotation);

      outerCage.rotation.z = elapsed * 0.06;

      // Traveling data packets on orbital rings
      const a1 = elapsed * 0.85;
      packet1.position.set(Math.cos(a1) * 2.38, Math.sin(a1) * 2.38, 0);

      const a2 = -elapsed * 0.62;
      packet2.position.set(Math.cos(a2) * 2.72, Math.sin(a2) * 2.72, 0);

      ring1Group.rotation.z = 0.2 + elapsed * 0.07;
      ring2Group.rotation.z = 0.4 - elapsed * 0.05;

      // Subtle emerald glow breathing
      emeraldRim.intensity = 16 + Math.sin(elapsed * 1.4) * 3.5;

      // Gentle starfield drift
      stars.rotation.y = -elapsed * 0.025 + currentPointer.x * 0.12;
      stars.rotation.x = currentPointer.y * 0.08;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.2);
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        renderFrame(clock.getElapsedTime());
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();

      innerGeo.dispose();
      innerMat.dispose();
      innerEdgesGeo.dispose();
      innerEdgesMat.dispose();
      outerGeo.dispose();
      outerEdgesGeo.dispose();
      outerEdgesMat.dispose();
      vertexGeo.dispose();
      vertexMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      packet1Geo.dispose();
      packet1Mat.dispose();
      (packet1Trail.geometry as THREE.BufferGeometry).dispose();
      (packet1Trail.material as THREE.Material).dispose();
      (packet2.geometry as THREE.BufferGeometry).dispose();
      (packet2.material as THREE.Material).dispose();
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
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/[0.08]">
          <div className="h-44 w-44 rounded-full border border-emerald-400/20" />
          <div className="absolute h-20 w-20 rotate-45 rounded-xl border border-white/[0.15] bg-[#111114]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D geodesic architecture model"
    />
  );
}
