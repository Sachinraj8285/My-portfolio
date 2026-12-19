import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/"
            className="font-mono text-sm font-medium text-zinc-200 transition-colors hover:text-white"
          >
            {profile.brand}
          </Link>
          <p className="text-xs text-zinc-500">
            © {year} {profile.name}. Built with Next.js & TypeScript.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel={social.icon === "mail" ? undefined : "noreferrer"}
                aria-label={social.name}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] text-zinc-400 transition-colors hover:border-white/[0.16] hover:text-zinc-100"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <a
            href="#top"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-3 text-xs text-zinc-400 transition-colors hover:border-white/[0.16] hover:text-zinc-100"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
