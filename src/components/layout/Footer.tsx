import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-white/10 bg-[#121214] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-9 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/#top"
            className="font-display text-sm font-bold text-white transition-colors hover:text-[#d5f66f]"
          >
            {profile.brand}
          </Link>
          <p className="text-xs text-[#9e9ea8]">
            © {year} {profile.name} · Fullstack Developer (MERN Stack)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-white/20 text-zinc-200 transition-colors hover:border-[#d5f66f] hover:text-[#d5f66f]"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <a
            href="#top"
            className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-bold text-[#121214] transition-colors hover:bg-[#d5f66f]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
