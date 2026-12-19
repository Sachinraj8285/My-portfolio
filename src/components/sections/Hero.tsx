"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { LinkButton } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 hero-radial" />
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,#000_25%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-zinc-300">
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-5xl md:text-6xl lg:text-[4rem]"
          >
            {profile.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profile.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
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
            className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.06] pt-7"
          >
            <div className="flex items-center gap-3">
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

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <span>Scroll to selected work</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
