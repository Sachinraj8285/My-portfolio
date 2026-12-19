import { FolderKanban } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Work Experience"
            title="Real-world systems shipped in production."
            description="Latest role first — building Sales CRMs, real estate SaaS platforms, and internal developer tooling."
          />
        </Reveal>

        <div className="relative mt-14 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:hidden before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/40 before:to-transparent md:pl-10 md:before:block">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="glass-panel glass-panel-hover relative rounded-2xl p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className={`absolute top-9 -left-[39px] hidden h-3 w-3 rounded-full border-2 border-[#05060a] md:block ${
                    item.isCurrent
                      ? "bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)]"
                      : "bg-violet-400/80"
                  }`}
                />

                <div className="grid gap-6 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-slate-300">
                        {item.period}
                      </span>
                      {item.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                          <span
                            className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400"
                            aria-hidden="true"
                          />
                          Current
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display mt-3.5 text-xl font-semibold tracking-[-0.02em] text-slate-50">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-300">
                      {item.role}
                    </p>

                    {item.location ? (
                      <p className="mt-1.5 font-mono text-xs text-slate-500">
                        {item.location}
                      </p>
                    ) : null}

                    {item.project ? (
                      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-200">
                        <FolderKanban
                          className="h-3.5 w-3.5 shrink-0 text-violet-400"
                          aria-hidden="true"
                        />
                        <span>{item.project}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="md:col-span-8">
                    <ul className="space-y-3 text-sm leading-relaxed text-slate-300/95">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-5">
                      {item.stack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
