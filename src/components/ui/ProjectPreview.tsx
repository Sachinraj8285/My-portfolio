import Image from "next/image";
import {
  Bot,
  Clock,
  FileCheck2,
  MapPin,
  Sparkles,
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
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#080a10]">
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
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#070910] p-4 sm:p-5"
      aria-label={`${title} interface preview`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_10%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(ellipse_60%_55%_at_85%_90%,rgba(139,92,246,0.18),transparent_60%)]" />
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-45" />

      {slug === "hoc-sales-crm" && (
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-white/[0.1] bg-[#0b0e17]/90 p-3.5 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-[10px] font-medium text-slate-200">
                HOC Sales CRM · Leads
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] text-amber-300">
              <Clock className="h-2.5 w-2.5" aria-hidden="true" />
              Idle Alert
            </span>
          </div>

          <div className="flex items-center justify-between gap-1 py-2">
            {["New", "Nego", "PI Form", "Lost"].map((step, i) => (
              <div
                key={step}
                className={`flex-1 rounded-md border px-1.5 py-1 text-center font-mono text-[9px] ${
                  i === 2
                    ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                    : i < 2
                      ? "border-blue-400/25 bg-blue-500/10 text-blue-200"
                      : "border-white/[0.06] bg-white/[0.02] text-slate-500"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["Move", "Lost", "Not Picked"].map((tab, i) => (
              <div
                key={tab}
                className={`rounded-lg border px-2 py-1.5 font-mono text-[9px] ${
                  i === 0
                    ? "border-violet-400/35 bg-violet-500/15 text-violet-200"
                    : "border-white/[0.06] bg-white/[0.02] text-slate-400"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-mono text-[9px]">
            <span className="text-slate-400">Team & POC Breakdown</span>
            <div className="flex items-end gap-1">
              {[42, 74, 58, 90, 68].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1.5 rounded-sm bg-gradient-to-t from-blue-500 to-cyan-300"
                  style={{ height: `${Math.round(h * 0.2)}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {slug === "rentellor-rental-agreement-platform" && (
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-white/[0.1] bg-[#0b0e17]/90 p-3.5 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="flex items-center gap-1.5">
            {["Property", "Owner", "Tenant", "Terms", "Review", "Pay", "Done"].map(
              (step, idx) => (
                <div
                  key={step}
                  className={`h-1.5 flex-1 rounded-full ${
                    idx < 4
                      ? "bg-blue-400/80"
                      : idx === 4
                        ? "bg-gradient-to-r from-violet-400 to-cyan-400"
                        : "bg-white/[0.08]"
                  }`}
                />
              )
            )}
          </div>

          <div className="my-2 flex-1 rounded-lg border border-violet-300/20 bg-gradient-to-b from-[#131727] to-[#0d101c] p-3">
            <div className="mb-2 flex items-center justify-between border-b border-dashed border-white/[0.12] pb-2">
              <div className="flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-200">
                  Stamp-Paper Review
                </span>
              </div>
              <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[8px] text-violet-200">
                STEP 5 / 7
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 w-2/3 rounded bg-white/15" />
              <div className="h-1.5 w-full rounded bg-white/[0.08]" />
              <div className="h-1.5 w-5/6 rounded bg-white/[0.08]" />
              <div className="h-1.5 w-3/4 rounded bg-white/[0.06]" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-slate-500">User Portal & Admin Console</span>
            <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-300">
              RTK Query
            </span>
          </div>
        </div>
      )}

      {slug === "hyperlocal-living-cost-calculator" && (
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-white/[0.1] bg-[#0b0e17]/90 p-3.5 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              Living Cost Estimator
            </span>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[9px] text-cyan-300">
              Geocoding
            </span>
          </div>

          <div className="my-2 grid flex-1 grid-cols-5 gap-2">
            <div className="relative col-span-3 flex items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] bg-[#090c14]">
              <div className="absolute h-16 w-16 rounded-full border border-blue-400/20" />
              <div className="absolute h-28 w-28 rounded-full border border-violet-400/15" />
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-400" />
              </span>
            </div>

            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5">
              <div>
                <p className="font-mono text-[8px] uppercase text-slate-500">
                  Rent
                </p>
                <div className="mt-1 h-1.5 w-full rounded-full bg-white/[0.08]">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400" />
                </div>
              </div>
              <div>
                <p className="font-mono text-[8px] uppercase text-slate-500">
                  Distance
                </p>
                <div className="mt-1 h-1.5 w-full rounded-full bg-white/[0.08]">
                  <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-violet-200">
              <Bot className="h-3 w-3" aria-hidden="true" />
              AI Chatbot · Cloudflare Workers
            </span>
            <Sparkles className="h-3 w-3 text-cyan-300" aria-hidden="true" />
          </div>
        </div>
      )}

      {slug === "api-testing-console" && (
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-white/[0.1] bg-[#0b0e17]/90 p-3.5 font-mono text-[9px] shadow-[0_12px_36px_-16px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-200">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              API Console
            </span>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[8px] text-blue-300">
              React + Vite
            </span>
          </div>

          <div className="space-y-1.5 py-2">
            {[
              { method: "GET", path: "/api/agreements", slice: "consoleSlice" },
              { method: "POST", path: "/api/auth/session", slice: "authSlice" },
              { method: "GET", path: "/api/logs/history", slice: "logsSlice" },
            ].map((req) => (
              <div
                key={req.path}
                className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className={
                      req.method === "POST"
                        ? "text-violet-300"
                        : "text-cyan-300"
                    }
                  >
                    {req.method}
                  </span>
                  <span className="truncate text-slate-300">{req.path}</span>
                </div>
                <span className="ml-2 shrink-0 text-slate-500">{req.slice}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 text-slate-500">
            <span>Vanilla JS → React + RTK Query</span>
            <span className="text-cyan-300">Structured</span>
          </div>
        </div>
      )}
    </div>
  );
}
