import { FolderKanban } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-subtle-dots scroll-mt-20 border-b-2 border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Work Experience"
            title="Real-world SaaS & CRM journey."
            description="Latest role first — building Sales CRMs, real estate SaaS platforms, and React developer tooling."
          />
        </Reveal>

        <div className="relative mt-14 space-y-8 before:absolute before:top-4 before:bottom-4 before:left-[10px] before:hidden before:w-[2px] before:bg-white/25 md:pl-12 md:before:block">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article
                className={`pop-card ${
                  item.isCurrent ? "pop-card-lime" : "pop-card-hover"
                } relative rounded-2xl p-6 sm:p-8`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-9 -left-[46px] hidden h-5 w-5 rounded-full border-2 border-[#121214] md:block ${
                    item.isCurrent ? "bg-[#d5f66f]" : "bg-[#6c72ff]"
                  }`}
                />

                <div className="grid gap-6 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-zinc-200">
                        {item.period}
                      </span>
                      {item.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d5f66f] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#121214]">
                          Current
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display mt-3.5 text-xl font-bold tracking-[-0.02em] text-white">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#9fa4ff]">
                      {item.role}
                    </p>

                    {item.location ? (
                      <p className="mt-1.5 font-mono text-xs text-zinc-400">
                        {item.location}
                      </p>
                    ) : null}

                    {item.project ? (
                      <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-white/20 bg-[#121214] px-3.5 py-1.5 text-xs font-medium text-white">
                        <FolderKanban
                          className="h-3.5 w-3.5 shrink-0 text-[#f78bc8]"
                          aria-hidden="true"
                        />
                        <span>{item.project}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="md:col-span-8">
                    <ul className="space-y-3 text-sm leading-relaxed text-zinc-200">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#d5f66f]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/15 pt-5">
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
