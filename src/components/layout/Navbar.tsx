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
    const onScroll = () => setScrolled(window.scrollY > 18);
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden",
        scrolled
          ? "border-b-2 border-white/10 bg-[#121214]/92 backdrop-blur-md"
          : "bg-[#121214]/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Signature pill-toggle logo mark inspired by reference */}
        <Link
          href="/#top"
          className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
        >
          <span
            aria-hidden="true"
            className="flex h-5 w-9 items-center rounded-full border-2 border-[#d5f66f] p-0.5 transition-all group-hover:bg-[#d5f66f]/15"
          >
            <span className="h-3 w-3 rounded-full bg-white transition-transform duration-200 group-hover:translate-x-3.5 group-hover:bg-[#d5f66f]" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white">
            {profile.brand}
          </span>
        </Link>

        {/* Clean editorial links */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]",
                  isActive
                    ? "text-[#121214]"
                    : "text-zinc-300 hover:text-[#d5f66f]"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#d5f66f]"
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <div className="flex items-center gap-1" aria-label="Social links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-[#d5f66f] hover:text-[#d5f66f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <a
            href={profile.resumeUrl}
            className="inline-flex h-9 items-center rounded-full bg-white px-4 text-xs font-bold text-[#121214] transition-all hover:bg-[#d5f66f] hover:shadow-[3px_3px_0_0_#6c72ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
          >
            Resume ↗
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/25 text-white transition-colors hover:border-[#d5f66f] hover:text-[#d5f66f] lg:hidden"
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
            className="overflow-hidden border-b-2 border-white/15 bg-[#121214] lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    activeId === link.id
                      ? "bg-[#d5f66f] text-[#121214]"
                      : "text-zinc-200 hover:bg-white/[0.06]"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} (opens in a new tab)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-zinc-200 hover:border-[#d5f66f] hover:text-[#d5f66f]"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <a
                href={profile.resumeUrl}
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#d5f66f] text-sm font-bold text-[#121214]"
              >
                Download Resume ↗
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
