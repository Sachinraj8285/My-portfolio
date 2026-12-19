import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            label="Experience"
            title="Where I have worked & studied."
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:hidden before:w-px before:bg-white/[0.08] md:pl-8 md:before:block">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="group relative grid gap-4 rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#131316] sm:p-6 md:grid-cols-12 md:gap-8">
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[31px] hidden h-3 w-3 rounded-full border-2 border-[#09090b] md:block ${
                    idx === 0
                      ? "bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.65)]"
                      : "bg-zinc-600 transition-colors group-hover:bg-zinc-400"
                  }`}
                />

                <div className="md:col-span-3">
                  <p className="font-mono text-xs text-zinc-400">{item.period}</p>
                  <p className="mt-1 text-xs text-zinc-500">{item.location}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx === 0 ? "bg-emerald-400" : "bg-zinc-600"
                      }`}
                    />
                    {item.type}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                      {item.role}
                    </h3>
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-zinc-300 transition-colors hover:text-emerald-400"
                      >
                        <span>{item.company}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-sm text-zinc-400">{item.company}</span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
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
