import Image from "next/image";
import {
  Bot,
  Clock,
  FileCheck2,
  MapPin,
  Terminal,
} from "lucide-react";

interface ProjectPreviewProps {
  title: string;
  image?: string;
  imageAlt?: string;
  slug: string;
}

export function ProjectPreview({
  title,
  image,
  imageAlt,
  slug,
}: ProjectPreviewProps) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-white/15 bg-[#121214]">
        <Image
          src={image}
          alt={imageAlt ?? `${title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-white/15 bg-[#6c72ff]/20 p-4 sm:p-5"
      aria-label={`${title} interface preview`}
    >
      <div className="hero-wire-grid pointer-events-none absolute inset-0 opacity-20" />

      {slug === "hoc-sales-crm" && (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-white bg-[#121214] p-3.5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between border-b border-white/20 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d5f66f]" />
              <span className="font-mono text-[10px] font-bold text-white">
                HOC Sales CRM
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f78bc8] px-2 py-0.5 font-mono text-[9px] font-bold text-[#121214]">
              <Clock className="h-2.5 w-2.5" aria-hidden="true" />
              IDLE ALERT
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 py-2">
            {["New", "Nego", "PI", "Lost"].map((step, i) => (
              <div
                key={step}
                className={`rounded-md border px-1.5 py-1 text-center font-mono text-[9px] font-bold ${
                  i === 2
                    ? "border-[#d5f66f] bg-[#d5f66f] text-[#121214]"
                    : i < 2
                      ? "border-[#6c72ff] bg-[#6c72ff]/25 text-white"
                      : "border-white/20 bg-white/[0.04] text-zinc-400"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {["Move", "Lost", "Not Picked"].map((tab, i) => (
              <div
                key={tab}
                className={`rounded-md border px-2 py-1 text-center font-mono text-[9px] font-bold ${
                  i === 0
                    ? "border-[#f78bc8] bg-[#f78bc8]/20 text-[#f78bc8]"
                    : "border-white/15 text-zinc-300"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[9px]">
            <span className="text-zinc-300">POC & Team Calls</span>
            <div className="flex items-end gap-1">
              {[42, 74, 58, 92, 70].map((h, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 rounded-sm ${
                    idx === 3 ? "bg-[#d5f66f]" : "bg-[#6c72ff]"
                  }`}
                  style={{ height: `${Math.round(h * 0.2)}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {slug === "rentellor-rental-agreement-platform" && (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-white bg-[#121214] p-3.5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center gap-1">
            {["1", "2", "3", "4", "5", "6", "7"].map((step, idx) => (
              <div
                key={step}
                className={`h-2 flex-1 rounded-full ${
                  idx < 4
                    ? "bg-[#6c72ff]"
                    : idx === 4
                      ? "bg-[#d5f66f]"
                      : "bg-white/15"
                }`}
              />
            ))}
          </div>

          <div className="my-2 flex-1 rounded-lg border-2 border-[#d5f66f]/70 bg-[#1a1a22] p-3">
            <div className="mb-2 flex items-center justify-between border-b border-dashed border-white/20 pb-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase text-white">
                <FileCheck2 className="h-3.5 w-3.5 text-[#d5f66f]" aria-hidden="true" />
                Stamp-Paper Review
              </span>
              <span className="rounded-full bg-[#d5f66f] px-2 py-0.5 font-mono text-[8px] font-bold text-[#121214]">
                5 / 7
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-2/3 rounded bg-white/25" />
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-5/6 rounded bg-white/15" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-zinc-400">User Portal & Admin Console</span>
            <span className="rounded-full border border-[#f78bc8] px-2 py-0.5 font-bold text-[#f78bc8]">
              RTK Query
            </span>
          </div>
        </div>
      )}

      {slug === "hyperlocal-living-cost-calculator" && (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-white bg-[#121214] p-3.5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-white">
              <MapPin className="h-3.5 w-3.5 text-[#d5f66f]" aria-hidden="true" />
              Living Cost Estimator
            </span>
            <span className="rounded-full bg-[#6c72ff] px-2 py-0.5 font-mono text-[8px] font-bold text-white">
              GEOCODING
            </span>
          </div>

          <div className="my-2 grid flex-1 grid-cols-5 gap-2">
            <div className="relative col-span-3 flex items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-[#18181f]">
              <div className="absolute h-16 w-16 rounded-full border-2 border-[#6c72ff]/50" />
              <div className="absolute h-28 w-28 rounded-full border-2 border-[#f78bc8]/30" />
              <span className="relative h-3.5 w-3.5 rounded-full bg-[#d5f66f] shadow-[0_0_0_6px_rgba(213,246,111,0.25)]" />
            </div>

            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.03] p-2.5">
              <div>
                <p className="font-mono text-[8px] font-bold uppercase text-zinc-400">
                  Rent
                </p>
                <div className="mt-1 h-2 w-full rounded-full bg-white/15">
                  <div className="h-full w-4/5 rounded-full bg-[#d5f66f]" />
                </div>
              </div>
              <div>
                <p className="font-mono text-[8px] font-bold uppercase text-zinc-400">
                  Distance
                </p>
                <div className="mt-1 h-2 w-full rounded-full bg-white/15">
                  <div className="h-full w-2/5 rounded-full bg-[#f78bc8]" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-md bg-[#f78bc8] px-3 py-1.5 font-mono text-[9px] font-bold text-[#121214]">
            <span className="inline-flex items-center gap-1.5">
              <Bot className="h-3 w-3" aria-hidden="true" />
              AI Chatbot · Cloudflare Workers
            </span>
            <span>✦</span>
          </div>
        </div>
      )}

      {slug === "api-testing-console" && (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-white bg-[#121214] p-3.5 font-mono text-[9px] transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between border-b border-white/20 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-white">
              <Terminal className="h-3.5 w-3.5 text-[#d5f66f]" aria-hidden="true" />
              API Console
            </span>
            <span className="rounded-full bg-[#d5f66f] px-2 py-0.5 text-[8px] font-bold text-[#121214]">
              VITE + RTK
            </span>
          </div>

          <div className="space-y-1.5 py-2">
            {[
              { method: "GET", path: "/api/agreements", slice: "consoleSlice", color: "text-[#d5f66f]" },
              { method: "POST", path: "/api/auth/session", slice: "authSlice", color: "text-[#f78bc8]" },
              { method: "GET", path: "/api/logs/history", slice: "logsSlice", color: "text-[#9fa4ff]" },
            ].map((req) => (
              <div
                key={req.path}
                className="flex items-center justify-between rounded-md border border-white/15 bg-white/[0.03] px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className={`font-bold ${req.color}`}>{req.method}</span>
                  <span className="truncate text-white">{req.path}</span>
                </div>
                <span className="ml-2 shrink-0 text-zinc-400">{req.slice}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-2 text-zinc-400">
            <span>Vanilla JS → React + RTK Query</span>
            <span className="font-bold text-[#d5f66f]">Migrated</span>
          </div>
        </div>
      )}
    </div>
  );
}
