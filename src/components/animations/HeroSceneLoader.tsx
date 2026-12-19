"use client";

import dynamic from "next/dynamic";

const HeroScene3D = dynamic(
  () => import("@/components/animations/HeroScene3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/[0.06]">
          <div className="h-44 w-44 animate-pulse rounded-full border border-emerald-400/15" />
          <div className="absolute h-16 w-16 rotate-45 rounded-lg border border-white/[0.08] bg-white/[0.02]" />
        </div>
      </div>
    ),
  }
);

export function HeroSceneLoader() {
  return <HeroScene3D />;
}
