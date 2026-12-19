"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className,
  spotlightColor = "rgba(99, 102, 241, 0.16)",
  maxTilt = 6,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnableTilt(finePointer && !reducedMotion);
  }, []);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.5 });

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, ${spotlightColor}, transparent 68%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!enableTilt) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  }

  function handleMouseLeave() {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <div style={enableTilt ? { perspective: 1100 } : undefined} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => enableTilt && setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={cn(
          "relative h-full rounded-2xl transition-transform duration-200",
          enableTilt ? "will-change-transform" : "hover:-translate-y-0.5",
          className
        )}
      >
        {enableTilt ? (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className={cn(
              "pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300",
              hovered ? "opacity-100" : "opacity-0"
            )}
          />
        ) : null}
        {children}
      </motion.div>
    </div>
  );
}
