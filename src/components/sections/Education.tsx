import { ArrowUpRight, GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            label="Education"
            title="Academic foundation."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {education.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <TiltCard
                maxTilt={4}
                spotlightColor="rgba(139, 92, 246, 0.14)"
              >
                <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-cyan-300">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                        item.status === "Pursuing"
                          ? "border border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                          : "border border-white/[0.09] bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-50">
                    {item.degree}
                  </h3>

                  <div className="mt-2 text-sm text-slate-300">
                    {item.institutionUrl ? (
                      <a
                        href={item.institutionUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-200 underline decoration-blue-400/45 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-400"
                      >
                        <span>{item.institution}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{item.institution}</span>
                    )}
                  </div>

                  {item.location ? (
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      {item.location}
                    </p>
                  ) : null}
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
