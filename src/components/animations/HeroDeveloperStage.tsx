"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MousePointer2, Settings } from "lucide-react";

export function HeroDeveloperStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20 });

  // Multi-depth parallax layers for smooth 3D feel
  const backX = useTransform(springX, [-1, 1], [-10, 10]);
  const backY = useTransform(springY, [-1, 1], [-8, 8]);
  const midX = useTransform(springX, [-1, 1], [-16, 16]);
  const midY = useTransform(springY, [-1, 1], [-12, 12]);
  const frontX = useTransform(springX, [-1, 1], [-26, 26]);
  const frontY = useTransform(springY, [-1, 1], [-18, 18]);
  const tiltY = useTransform(springX, [-1, 1], [-6, 6]);
  const tiltX = useTransform(springY, [-1, 1], [6, -6]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1200 }}
      className="relative mx-auto flex h-[360px] w-full max-w-[540px] items-center justify-center sm:h-[430px] lg:h-[470px]"
      aria-label="Interactive web developer workspace illustration"
    >
      {/* Wireframe grid square peeking bottom-right */}
      <motion.div
        style={{ x: backX, y: backY }}
        aria-hidden="true"
        className="hero-wire-grid pointer-events-none absolute right-2 bottom-2 h-40 w-44 rounded-sm opacity-45 sm:right-4 sm:bottom-4 sm:h-48 sm:w-52"
      />

      {/* Soft pink thick ring (top-left behind window) */}
      <motion.div
        style={{ x: backX, y: backY }}
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-2 h-24 w-24 rounded-full border-[18px] border-[#f78bc8] sm:top-6 sm:left-0 sm:h-28 sm:w-28 sm:border-[22px]"
      />

      {/* Electric Indigo-Blue offset backing card */}
      <motion.div
        style={{ x: midX, y: midY, rotateX: tiltX, rotateY: tiltY }}
        aria-hidden="true"
        className="pointer-events-none absolute h-[215px] w-[86%] max-w-[410px] translate-x-2 translate-y-6 rounded-2xl bg-[#6c72ff] sm:h-[265px] sm:translate-x-4 sm:translate-y-7"
      />

      {/* Main crisp white-outlined Browser Window */}
      <motion.div
        style={{
          x: midX,
          y: midY,
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 flex h-[225px] w-[88%] max-w-[420px] flex-col overflow-hidden rounded-2xl border-2 border-white bg-[#17171b]/95 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:h-[272px]"
      >
        {/* Browser Titlebar */}
        <div className="flex items-center justify-between border-b-2 border-white/90 bg-[#121214] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-white" />
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-white" />
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-white" />
          </div>
          <span className="rounded-full border border-white/25 bg-[#1b1b22] px-3 py-0.5 font-mono text-[10px] text-zinc-200">
            sachin-raj.dev
          </span>
          <span className="font-mono text-xs text-white/70" aria-hidden="true">
            +
          </span>
        </div>

        {/* Browser Body: stylized MERN dev card + live code snippet */}
        <div className="grid flex-1 grid-cols-12 gap-3 bg-[#6c72ff]/20 p-3.5 sm:gap-4 sm:p-4">
          {/* Left: Clean Monogram Developer Card (no fake stock photo) */}
          <div className="col-span-5 flex flex-col items-center justify-center rounded-xl border-2 border-white bg-[#121214] p-2.5 text-center sm:p-3">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#d5f66f] bg-[#6c72ff] sm:h-20 sm:w-20">
              <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                SR
              </span>
              <span
                className="absolute -right-1 -bottom-1 h-4 w-4 rounded-full border-2 border-[#121214] bg-[#d5f66f]"
                aria-hidden="true"
              />
            </div>
            <p className="font-display mt-2.5 text-xs font-bold uppercase tracking-wide text-white sm:text-sm">
              Sachin Raj
            </p>
            <p className="font-mono text-[9px] text-[#d5f66f]">
              MERN Stack
            </p>
          </div>

          {/* Right: Crisp Interactive Code Editor Preview */}
          <div className="col-span-7 flex flex-col justify-between rounded-xl border-2 border-white bg-[#121214] p-3 font-mono text-[9px] leading-[1.6] sm:p-3.5 sm:text-[10.5px]">
            <div className="space-y-0.5 text-zinc-200">
              <p>
                <span className="text-[#f78bc8]">const</span>{" "}
                <span className="text-[#d5f66f]">dev</span> = {"{"}
              </p>
              <p className="pl-2.5">
                role:{" "}
                <span className="text-[#9fa4ff]">&quot;Fullstack&quot;</span>,
              </p>
              <p className="pl-2.5">
                stack:{" "}
                <span className="text-[#d5f66f]">[&quot;MERN&quot;]</span>,
              </p>
              <p className="pl-2.5">
                state:{" "}
                <span className="text-[#f78bc8]">&quot;RTK Query&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>

            <div className="mt-2 flex items-center gap-1.5 border-t border-white/15 pt-2">
              <span className="h-2 w-2 rounded-full bg-[#d5f66f]" />
              <span className="text-[9px] text-zinc-300">
                Delhi NCR · Building
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Acid-Lime </> Speech Bubble Sticker */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-[22%] z-20 rounded-xl border-2 border-[#121214] bg-[#d5f66f] px-3.5 py-2 text-[#121214] shadow-[4px_4px_0_0_#ffffff] sm:top-9 sm:px-4 sm:py-2.5"
      >
        <span className="font-mono text-lg font-bold tracking-tighter sm:text-2xl">
          &lt;/&gt;
        </span>
      </motion.div>

      {/* Floating REACT Badge (top-right, like JAVA in reference) */}
      <motion.div
        style={{ x: frontX, y: backY }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-3 right-3 z-20 rounded-lg border-2 border-white bg-[#121214] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_0_#6c72ff] sm:top-5 sm:right-2 sm:text-sm"
      >
        REACT
      </motion.div>

      {/* Floating NODE Badge (bottom-center-left, like CSS in reference) */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-5 left-[28%] z-20 rounded-lg border-2 border-white bg-[#121214] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_0_#f78bc8] sm:bottom-6 sm:text-sm"
      >
        NODE.JS
      </motion.div>

      {/* Floating RTK Pill (bottom-left) */}
      <motion.div
        style={{ x: midX, y: frontY }}
        animate={{ rotate: [-6, -2, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-14 left-2 z-20 rounded-full border-2 border-[#d5f66f] bg-[#121214] px-3 py-1 font-mono text-[11px] font-bold text-[#d5f66f] sm:left-0"
      >
        RTK
      </motion.div>

      {/* Rotating White Gear (right side) */}
      <motion.div
        style={{ x: backX, y: midY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[34%] right-1 z-20 text-white sm:right-0"
      >
        <Settings className="h-9 w-9 fill-white text-[#121214] sm:h-11 sm:w-11" />
      </motion.div>

      {/* Mini Pink Gear (bottom-left) */}
      <motion.div
        style={{ x: backX, y: backY }}
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[19%] z-20 text-[#f78bc8]"
      >
        <Settings className="h-5 w-5 fill-[#f78bc8] text-[#121214] sm:h-6 sm:w-6" />
      </motion.div>

      {/* Acid-Lime Starburst Sparkle (bottom-right) */}
      <motion.svg
        style={{ x: frontX, y: frontY }}
        animate={{ rotate: [0, 18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-3 z-20 h-16 w-16 text-[#d5f66f] sm:right-14 sm:bottom-2 sm:h-20 sm:w-20"
        fill="currentColor"
      >
        <polygon points="50,2 58,34 88,16 66,44 98,50 66,58 86,86 56,66 50,98 42,66 14,86 34,58 2,50 34,42 14,14 44,34" />
      </motion.svg>

      {/* Floating Pink Triangle */}
      <motion.div
        style={{ x: frontX, y: backY }}
        animate={{ y: [0, 5, 0], rotate: [12, 22, 12] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[44%] bottom-8 z-20 h-0 w-0 border-r-[11px] border-b-[20px] border-l-[11px] border-r-transparent border-b-[#f78bc8] border-l-transparent"
      />

      {/* Crisp White Cursor Arrow */}
      <motion.div
        style={{ x: frontX, y: midY }}
        animate={{ x: [0, 6, 0], y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-[36%] z-30 text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
      >
        <MousePointer2 className="h-6 w-6 fill-white text-[#121214]" />
      </motion.div>

      {/* Tiny 4-point Lime Star (left middle) */}
      <motion.svg
        style={{ x: midX, y: midY }}
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute top-[48%] left-6 z-20 h-7 w-7 text-[#d5f66f]"
        fill="currentColor"
      >
        <path d="M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </motion.svg>
    </div>
  );
}
