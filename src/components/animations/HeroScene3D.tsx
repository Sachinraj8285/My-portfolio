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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(
      isMobile ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Balanced futuristic studio lighting: electric blue, violet & subtle cyan
    const ambientLight = new THREE.AmbientLight(0xc7d2fe, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 1.6);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 24, 16, 2);
    blueLight.position.set(-3.8, 2.2, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 22, 16, 2);
    violetLight.position.set(3.8, -2.4, 3.8);
    scene.add(violetLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, 16, 14, 2);
    cyanRim.position.set(0, 3.5, -2.8);
    scene.add(cyanRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner dark metallic faceted geometric core
    const innerGeo = new THREE.OctahedronGeometry(1.18, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.22,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // Inner cyan edge highlight
    const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.42,
    });
    const innerEdges = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    innerEdges.scale.setScalar(1.012);
    rootGroup.add(innerEdges);

    // 2. Outer translucent geodesic wireframe shell (electric blue/violet tint)
    const outerGeo = new THREE.IcosahedronGeometry(1.82, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerGeo);
    const outerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.28,
    });
    const outerCage = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
    rootGroup.add(outerCage);

    // 3. Deduplicated vertex nodes on the outer shell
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
      color: 0x22d3ee,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const vertexPoints = new THREE.Points(vertexGeo, vertexMat);
    outerCage.add(vertexPoints);

    // 4. Precision orbital rings with glowing data nodes
    const ring1Group = new THREE.Group();
    ring1Group.rotation.set(Math.PI / 2.55, 0.35, 0.2);
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.01, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.28,
    });
    ring1Group.add(new THREE.Mesh(ring1Geo, ring1Mat));

    const packet1Geo = new THREE.SphereGeometry(0.06, 14, 14);
    const packet1Mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const packet1 = new THREE.Mesh(packet1Geo, packet1Mat);
    packet1.position.set(2.38, 0, 0);
    ring1Group.add(packet1);

    const packet1HaloGeo = new THREE.SphereGeometry(0.13, 12, 12);
    const packet1HaloMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.28,
    });
    packet1.add(new THREE.Mesh(packet1HaloGeo, packet1HaloMat));
    rootGroup.add(ring1Group);

    const ring2Group = new THREE.Group();
    ring2Group.rotation.set(Math.PI / 1.72, -0.52, 0.38);
    const ring2Geo = new THREE.TorusGeometry(2.74, 0.008, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.26,
    });
    ring2Group.add(new THREE.Mesh(ring2Geo, ring2Mat));

    const packet2Geo = new THREE.SphereGeometry(0.05, 14, 14);
    const packet2Mat = new THREE.MeshBasicMaterial({ color: 0xc4b5fd });
    const packet2 = new THREE.Mesh(packet2Geo, packet2Mat);
    packet2.position.set(-2.74, 0, 0);
    ring2Group.add(packet2);
    rootGroup.add(ring2Group);

    // 5. Lightweight floating particle field (lighter on mobile for smooth FPS)
    const starCount = isMobile ? 42 : 96;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.95 + Math.random() * 2.1;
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
      color: 0x93c5fd,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = (e.clientY / window.innerHeight) * 2 - 1;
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
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      rootGroup.rotation.y =
        elapsed * 0.16 + currentPointer.x * 0.52 + scrollFactor * 0.85;
      rootGroup.rotation.x =
        currentPointer.y * 0.36 +
        Math.sin(elapsed * 0.38) * 0.08 +
        scrollFactor * 0.22;
      rootGroup.position.y = Math.sin(elapsed * 0.8) * 0.09;

      innerMesh.rotation.y = -elapsed * 0.26;
      innerMesh.rotation.x = elapsed * 0.14;
      innerEdges.rotation.copy(innerMesh.rotation);
      outerCage.rotation.z = elapsed * 0.06;

      const a1 = elapsed * 0.82;
      packet1.position.set(Math.cos(a1) * 2.38, Math.sin(a1) * 2.38, 0);

      const a2 = -elapsed * 0.58;
      packet2.position.set(Math.cos(a2) * 2.74, Math.sin(a2) * 2.74, 0);

      ring1Group.rotation.z = 0.2 + elapsed * 0.06;
      ring2Group.rotation.z = 0.38 - elapsed * 0.045;

      blueLight.intensity = 22 + Math.sin(elapsed * 1.2) * 4;
      violetLight.intensity = 20 + Math.cos(elapsed * 1.1) * 4;

      stars.rotation.y = -elapsed * 0.022 + currentPointer.x * 0.12;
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
      packet1HaloGeo.dispose();
      packet1HaloMat.dispose();
      packet2Geo.dispose();
      packet2Mat.dispose();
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
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-blue-500/20">
          <div className="h-44 w-44 rounded-full border border-violet-500/25" />
          <div className="absolute h-20 w-20 rotate-45 rounded-xl border border-cyan-400/30 bg-[#0d0f17]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D floating geometric object"
    />
  );
}
