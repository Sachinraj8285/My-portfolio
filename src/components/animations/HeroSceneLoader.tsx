"use client";

import dynamic from "next/dynamic";

const HeroScene3D = dynamic(
  () => import("@/components/animations/HeroScene3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-white/[0.06]">
          <div className="h-44 w-44 animate-pulse rounded-full bg-gradient-to-tr from-blue-500/15 via-violet-500/15 to-cyan-400/10 blur-2xl" />
        </div>
      </div>
    ),
  }
);

export function HeroSceneLoader() {
  return <HeroScene3D />;
}
