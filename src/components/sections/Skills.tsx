import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";

export function Skills() {
  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Tech Stack"
            title="Tools I reach for in production."
            description="A pragmatic, strongly typed stack across frontend, backend APIs, data storage, and deployment."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.05} className="h-full">
              <TiltCard
                maxTilt={5.5}
                spotlightColor="rgba(16, 185, 129, 0.09)"
              >
                <div className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/[0.16]">
                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-600">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mb-5 text-xs leading-relaxed text-zinc-500">
                    {group.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
