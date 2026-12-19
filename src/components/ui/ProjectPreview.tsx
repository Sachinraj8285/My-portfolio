import type { ProjectPreviewVariant } from "@/types";

interface ProjectPreviewProps {
  variant: ProjectPreviewVariant;
  title: string;
}

export function ProjectPreview({ variant, title }: ProjectPreviewProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0c0c0e] p-4 sm:p-5"
      aria-label={`${title} interface preview`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_0%,rgba(16,185,129,0.08),transparent_55%)]" />

      {variant === "dashboard" && (
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </div>
            <span className="font-mono text-[10px] text-emerald-400/90">live · 42ms</span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-2.5">
            {[
              { k: "EVENTS", v: "148.2k" },
              { k: "RETENTION", v: "64.8%" },
              { k: "ERRORS", v: "0.02%" },
            ].map((stat) => (
              <div
                key={stat.k}
                className="rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-2"
              >
                <div className="font-mono text-[9px] tracking-wider text-zinc-500">
                  {stat.k}
                </div>
                <div className="mt-1 text-xs font-semibold text-zinc-100 sm:text-sm">
                  {stat.v}
                </div>
              </div>
            ))}
          </div>

          <div className="flex h-14 items-end gap-1.5 pt-1">
            {[35, 52, 44, 68, 58, 76, 62, 88, 79, 95, 84, 100].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm bg-white/[0.1] transition-colors duration-300 group-hover:bg-white/[0.16]"
                style={{
                  height: `${height}%`,
                  backgroundColor: idx >= 10 ? "rgba(16, 185, 129, 0.55)" : undefined,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {variant === "api" && (
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-3.5 font-mono text-[10px] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015] sm:text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-zinc-300">webhook.delivery.log</span>
            <span className="text-emerald-400">200 OK</span>
          </div>
          <div className="space-y-1.5 py-2">
            {[
              { code: "200", route: "POST /hooks/billing", time: "38ms", ok: true },
              { code: "200", route: "POST /hooks/invoice", time: "44ms", ok: true },
              { code: "502", route: "POST /hooks/partner", time: "retry #2", ok: false },
              { code: "200", route: "POST /hooks/partner", time: "61ms", ok: true },
            ].map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className={
                      row.ok ? "text-emerald-400" : "text-amber-400/90"
                    }
                  >
                    {row.code}
                  </span>
                  <span className="truncate text-zinc-300">{row.route}</span>
                </div>
                <span className="ml-2 shrink-0 text-zinc-500">{row.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === "realtime" && (
        <div className="relative flex h-full gap-2.5 rounded-lg border border-white/[0.08] bg-[#111114] p-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
          <div className="hidden w-1/3 flex-col gap-2 border-r border-white/[0.06] pr-3 sm:flex">
            <div className="h-2.5 w-16 rounded bg-white/15" />
            <div className="mt-1 space-y-1.5">
              <div className="h-5 rounded bg-white/[0.08]" />
              <div className="h-5 rounded bg-white/[0.03]" />
              <div className="h-5 rounded bg-white/[0.03]" />
              <div className="h-5 rounded bg-white/[0.03]" />
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-400">
                architecture-spec.md
              </span>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-mono text-[9px] text-zinc-400">3 syncing</span>
              </div>
            </div>
            <div className="my-3 space-y-2">
              <div className="h-3 w-2/3 rounded bg-white/20" />
              <div className="h-2 w-full rounded bg-white/[0.08]" />
              <div className="h-2 w-5/6 rounded bg-white/[0.08]" />
              <div className="flex items-center gap-1.5 pt-1">
                <div className="h-2 w-3/5 rounded bg-white/[0.08]" />
                <span className="h-3.5 w-0.5 bg-emerald-400" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[9px] text-zinc-500">
              <span>Saved · v14</span>
              <span>⌘K Search</span>
            </div>
          </div>
        </div>
      )}

      {variant === "terminal" && (
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-3.5 font-mono text-[10px] leading-relaxed transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.015] sm:text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </div>
            <span className="text-zinc-500">zsh</span>
          </div>
          <div className="space-y-1.5 py-2 text-zinc-300">
            <div>
              <span className="text-emerald-400">$</span> npx envguard check
            </div>
            <div className="text-zinc-500">Reading schema: env.schema.ts</div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-400">✓ DATABASE_URL</span>
              <span className="text-zinc-500">valid</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-400">✓ REDIS_URL</span>
              <span className="text-zinc-500">valid</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-400">✓ JWT_SECRET</span>
              <span className="text-zinc-500">32+ chars</span>
            </div>
            <div className="pt-1 text-zinc-400">
              All 12 variables verified in 18ms.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
