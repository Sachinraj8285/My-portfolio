import { ArrowUpRight, GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b-2 border-white/10 bg-[#121214] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            label="Education"
            title="Academic background."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {education.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <article
                className={`pop-card ${
                  idx === 0 ? "pop-card-lime" : "pop-card-pink"
                } flex h-full flex-col rounded-2xl p-6 sm:p-7`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#121214] ${
                      idx === 0
                        ? "bg-[#d5f66f] text-[#121214]"
                        : "bg-[#f78bc8] text-[#121214]"
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase ${
                      item.status === "Pursuing"
                        ? "bg-[#d5f66f] text-[#121214]"
                        : "border-2 border-white/25 text-white"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold tracking-[-0.02em] text-white">
                  {item.degree}
                </h3>

                <div className="mt-2 text-sm text-zinc-200">
                  {item.institutionUrl ? (
                    <a
                      href={item.institutionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#d5f66f] underline decoration-[#d5f66f]/50 underline-offset-4 transition-colors hover:text-white"
                    >
                      <span>{item.institution}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>{item.institution}</span>
                  )}
                </div>

                {item.location ? (
                  <p className="mt-2 font-mono text-xs text-zinc-400">
                    {item.location}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
