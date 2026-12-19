"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { LinkButton } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { LiveClock } from "@/components/ui/LiveClock";
import { HeroSceneLoader } from "@/components/animations/HeroSceneLoader";

const tickerItems = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "Redux Toolkit",
  "RTK Query",
  "JavaScript (ES6+)",
  "REST APIs",
  "Cloudflare Workers",
  "Vite",
  "Postman",
  "Git & GitHub",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="hero-aurora pointer-events-none absolute inset-0" />
      <div
        className="bg-subtle-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_22%,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-[11px] text-slate-200">
                {profile.location}
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <LiveClock />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-balance text-[2.6rem] font-bold leading-[1.03] tracking-[-0.04em] text-slate-50 sm:text-6xl xl:text-[4.4rem]"
            >
              {profile.heroHeadlinePrefix}
              <span className="text-gradient-futuristic mt-2 block text-[1.85rem] font-semibold tracking-[-0.03em] sm:text-4xl xl:text-[2.85rem]">
                {profile.heroHeadlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-300/90 sm:text-lg"
            >
              {profile.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <LinkButton href="#projects" size="lg">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>

              <a
                href={profile.resumeUrl}
                className="inline-flex h-11.5 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-medium text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all hover:border-blue-400/45 hover:bg-blue-500/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <LinkButton href="#contact" variant="ghost" size="lg">
                <span>Contact Me</span>
              </LinkButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-10 flex items-center gap-3"
            >
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${social.name} (opens in a new tab)`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] text-slate-400 transition-all hover:border-white/[0.22] hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <SocialIcon icon={social.icon} className="h-4 w-4" />
                </a>
              ))}
              <span className="ml-2 font-mono text-[11px] text-slate-500">
                Available for frontend roles & collaborations
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center sm:h-[400px] lg:col-span-5 lg:h-[480px] lg:max-w-none"
          >
            <div
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-blue-500/[0.16] blur-3xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute translate-x-10 translate-y-8 h-60 w-60 rounded-full bg-violet-500/[0.2] blur-3xl"
              aria-hidden="true"
            />
            <div className="relative h-full w-full">
              <HeroSceneLoader />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle architectural tech ticker strip */}
      <div className="relative overflow-hidden border-t border-white/[0.06] bg-white/[0.015] py-3.5 backdrop-blur-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#05060a] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#05060a] to-transparent" />
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 font-mono text-xs tracking-wide text-slate-400"
            >
              <span>{item}</span>
              <span
                className="h-1 w-1 rounded-full bg-blue-400/50"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
