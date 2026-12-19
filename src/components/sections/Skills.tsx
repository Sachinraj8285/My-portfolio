import { Code2, Database, Layers, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";

const groupIcons = [Code2, Layers, Database, Wrench];
const spotlights = [
  "rgba(59, 130, 246, 0.14)",
  "rgba(139, 92, 246, 0.14)",
  "rgba(34, 211, 238, 0.12)",
  "rgba(99, 102, 241, 0.14)",
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Technical Skills"
            title="Fullstack toolkit built for production."
            description="Languages, MERN stack frameworks, state layers, edge tooling, and core engineering principles."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[idx % groupIcons.length];
            return (
              <Reveal key={group.category} delay={idx * 0.05} className="h-full">
                <TiltCard
                  maxTilt={4.5}
                  spotlightColor={spotlights[idx % spotlights.length]}
                >
                  <div className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-cyan-300 transition-colors group-hover:border-blue-400/35 group-hover:bg-blue-500/[0.1]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-600">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold tracking-[-0.015em] text-slate-50">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 mb-5 text-xs leading-relaxed text-slate-400">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
