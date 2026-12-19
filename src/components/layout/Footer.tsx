import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#05060a] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/#top"
            className="font-mono text-sm font-medium text-slate-200 transition-colors hover:text-white"
          >
            {profile.brand}
          </Link>
          <p className="text-xs text-slate-500">
            © {year} {profile.name} · Fullstack Developer (MERN Stack)
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] text-slate-400 transition-colors hover:border-blue-400/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <a
            href="#top"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-3 text-xs text-slate-400 transition-colors hover:border-violet-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
