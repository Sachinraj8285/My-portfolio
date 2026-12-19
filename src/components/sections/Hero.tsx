"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { LinkButton } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { LiveClock } from "@/components/ui/LiveClock";
import { HeroSceneLoader } from "@/components/animations/HeroSceneLoader";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 hero-radial" />
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,#000_22%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/20 bg-blue-500/[0.06] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-xs text-slate-200">
                {profile.availability}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"
            >
              {profile.location}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl xl:text-[3.75rem]"
            >
              {profile.heroHeadlinePrefix}
              <span className="text-gradient-futuristic mt-2 block text-3xl sm:text-4xl xl:text-[3rem]">
                {profile.heroHeadlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {profile.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <LinkButton href="#projects" size="lg">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>

              <a
                href={profile.resumeUrl}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-blue-400/35 bg-blue-500/[0.08] px-5.5 text-sm font-medium text-slate-100 transition-all duration-200 hover:border-cyan-400/60 hover:bg-blue-500/[0.15] hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <LinkButton href="#contact" variant="secondary" size="lg">
                <span>Contact Me</span>
              </LinkButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.06] pt-6"
            >
              <div className="flex items-center gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} (opens in a new tab)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-all hover:border-blue-400/40 hover:bg-blue-500/[0.08] hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <LiveClock />
                <a
                  href="#about"
                  className="hidden items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-cyan-300 sm:inline-flex"
                >
                  <span>Explore</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[300px] w-full max-w-[420px] items-center justify-center sm:h-[380px] lg:col-span-5 lg:h-[460px] lg:max-w-none"
          >
            <div
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-blue-500/[0.15] blur-3xl sm:h-72 sm:w-72"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute translate-x-10 translate-y-6 h-52 w-52 rounded-full bg-violet-500/[0.16] blur-3xl"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute top-2 left-2 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-slate-500 sm:flex"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/90" />
              <span>INTERACTIVE // 3D</span>
            </div>
            <div
              className="pointer-events-none absolute right-2 bottom-2 hidden font-mono text-[10px] tracking-widest text-slate-600 sm:block"
              aria-hidden="true"
            >
              MOUSE PARALLAX
            </div>

            <div className="h-full w-full">
              <HeroSceneLoader />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
