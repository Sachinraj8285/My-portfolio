"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/utils";

const navLinks = [
  { id: "top", href: "/#top", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId(pathname.startsWith("/projects") ? "projects" : "");
      return;
    }

    const sectionEls = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#06070a]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/#top"
          className="group inline-flex shrink-0 items-center gap-2.5 font-mono text-sm font-medium tracking-tight text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.75)] transition-transform duration-200 group-hover:scale-125"
          />
          <span>{profile.brand}</span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur-md lg:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70",
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/25 via-violet-500/25 to-cyan-500/20 ring-1 ring-white/[0.12]"
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="mr-1 flex items-center gap-1" aria-label="Social links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-slate-400 transition-colors hover:border-white/[0.1] hover:bg-white/[0.04] hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <a
            href={profile.resumeUrl}
            className="inline-flex h-8.5 items-center rounded-lg border border-blue-400/30 bg-blue-500/[0.08] px-3.5 text-xs font-medium text-slate-100 transition-all hover:border-cyan-400/50 hover:bg-blue-500/[0.15] hover:shadow-[0_0_20px_-6px_rgba(34,211,238,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            Download Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-200 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#06070a]/95 backdrop-blur-lg lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.05] hover:text-white",
                    activeId === link.id ? "text-cyan-400" : "text-slate-300"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} (opens in a new tab)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-cyan-300"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <a
                href={profile.resumeUrl}
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex h-10 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-sm font-medium text-slate-100"
              >
                Download Resume
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
