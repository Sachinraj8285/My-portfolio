"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileText } from "lucide-react";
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
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_20%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-zinc-300">
                {profile.availability}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500"
            >
              {profile.name} · {profile.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-zinc-50 sm:text-5xl xl:text-[3.75rem]"
            >
              {profile.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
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
                <ArrowRight className="h-4 w-4" />
              </LinkButton>

              <LinkButton href="#contact" variant="secondary" size="lg">
                <span>Let&apos;s Talk</span>
              </LinkButton>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </a>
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
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel={social.icon === "mail" ? undefined : "noreferrer"}
                    aria-label={social.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-all hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-zinc-100"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <LiveClock />
                <a
                  href="#projects"
                  className="hidden items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-200 sm:inline-flex"
                >
                  <span>Scroll</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center sm:h-[380px] lg:col-span-5 lg:h-[460px] lg:max-w-none"
          >
            {/* Soft radial backdrop glow behind 3D mesh */}
            <div
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-500/[0.08] blur-3xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            {/* Minimal corner developer coordinates */}
            <div
              className="pointer-events-none absolute top-2 left-2 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-zinc-500 sm:flex"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              <span>NODE.CORE // 3D</span>
            </div>
            <div
              className="pointer-events-none absolute right-2 bottom-2 hidden font-mono text-[10px] tracking-widest text-zinc-600 sm:block"
              aria-hidden="true"
            >
              MOVE CURSOR TO TILT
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
