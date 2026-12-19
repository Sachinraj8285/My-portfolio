import { FolderKanban } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Experience"
            title="Work experience timeline."
            description="Latest role first — real-world SaaS and CRM frontend work."
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:hidden before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/45 before:to-blue-500/20 md:pl-9 md:before:block">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[35px] hidden h-3 w-3 rounded-full border-2 border-[#06070a] md:block ${
                    item.isCurrent
                      ? "bg-gradient-to-tr from-blue-400 to-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
                      : "bg-violet-400/80"
                  }`}
                />

                <TiltCard
                  maxTilt={2.5}
                  spotlightColor="rgba(59, 130, 246, 0.1)"
                >
                  <article className="group grid gap-5 rounded-2xl border border-white/[0.08] bg-[#0d0f17] p-5 transition-colors duration-300 hover:border-blue-400/35 hover:bg-[#101320] sm:p-6 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono text-xs text-slate-300">
                          {item.period}
                        </p>
                        {item.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                              aria-hidden="true"
                            />
                            Current
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-100">
                        {item.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-blue-300">
                        {item.role}
                      </p>

                      {item.location ? (
                        <p className="mt-2 font-mono text-xs text-slate-500">
                          {item.location}
                        </p>
                      ) : null}

                      {item.project ? (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">
                          <FolderKanban
                            className="h-3.5 w-3.5 shrink-0 text-violet-400"
                            aria-hidden="true"
                          />
                          <span>{item.project}</span>
                        </div>
                      ) : null}
                    </div>

                    <div className="md:col-span-8">
                      <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                        {item.highlights.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                        {item.stack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
