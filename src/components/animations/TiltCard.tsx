"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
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
  spotlightColor = "rgba(16, 185, 129, 0.12)",
  maxTilt = 6,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.5 });

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, ${spotlightColor}, transparent 65%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const tiltY = (px - 0.5) * maxTilt * 2;
    const tiltX = (0.5 - py) * maxTilt * 2;

    rotateXRaw.set(tiltX);
    rotateYRaw.set(tiltY);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  }

  function handleMouseLeave() {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative h-full will-change-transform rounded-xl",
          className
        )}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className={cn(
            "pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-0"
          )}
        />
        {children}
      </motion.div>
    </div>
  );
}
