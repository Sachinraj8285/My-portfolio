"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroDeveloperStage } from "@/components/animations/HeroDeveloperStage";

const tickerItems = [
  "REACT.JS",
  "REDUX TOOLKIT",
  "RTK QUERY",
  "MONGODB",
  "EXPRESS.JS",
  "NODE.JS",
  "JAVASCRIPT ES6+",
  "CLOUDFLARE WORKERS",
  "VITE",
  "POSTMAN",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-white/10 bg-[#121214] pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Subtle sweeping background ribbon line like reference */}
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-100 540 C 220 120, 620 720, 960 260 C 1180 -40, 1380 280, 1560 120"
          stroke="white"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M120 -60 C 480 240, 160 660, 740 520 C 1140 420, 1280 740, 1520 560"
          stroke="white"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Bold Editorial Uppercase Headline + Signature Pill Capsule */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.65rem] font-bold uppercase leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl xl:text-[4.15rem]"
            >
              <span className="inline-flex flex-wrap items-center gap-x-3">
                <span>I&apos;M</span>
                <span className="inline-flex items-center">
                  <span>S</span>
                  <span
                    aria-hidden="true"
                    className="mx-1 inline-block h-[0.62em] w-[1.18em] rounded-full border-[5px] border-[#d5f66f] sm:border-[6px]"
                  />
                  <span>CHIN</span>
                </span>
              </span>
              <span className="mt-1.5 block text-[#7178ff]">
                WEB DEVELOPER
              </span>
              <span className="sr-only">Sachin Raj — Fullstack Developer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-md text-sm leading-7 text-[#b4b4bc] sm:text-base"
            >
              {profile.heroSubheading}
            </motion.p>

            {/* Primary CTA matching reference: Get Started ↗ + Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 font-display text-lg font-bold text-[#d5f66f] transition-transform hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
              >
                <span>View Projects</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.resumeUrl}
                className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-white/25 bg-[#18181c] px-4.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#d5f66f] hover:text-[#d5f66f] hover:shadow-[3px_3px_0_0_#d5f66f]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex h-10 items-center rounded-full border-2 border-[#f78bc8]/60 px-4.5 text-xs font-bold uppercase tracking-wider text-[#f78bc8] transition-all hover:bg-[#f78bc8] hover:text-[#121214]"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Signature Bottom Pills matching reference "SERVICES I'M PROVIDING" */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 border-t border-white/10 pt-6"
            >
              <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-zinc-200">
                Core Stack & Focus
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#d5f66f] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#121214]">
                  MERN Stack
                </span>
                <span className="rounded-full border-2 border-[#f78bc8] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#f78bc8]">
                  React + Redux
                </span>
                <span className="rounded-full border-2 border-[#7178ff] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#9fa4ff]">
                  SaaS & CRM
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Web Developer Collage Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroDeveloperStage />
          </motion.div>
        </div>
      </div>

      {/* High-contrast Acid-Lime tilted-vibe marquee strip */}
      <div className="relative overflow-hidden border-t-2 border-[#121214] bg-[#d5f66f] py-3 text-[#121214]">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>{item}</span>
              <span className="text-base leading-none" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
