import { Code2, Database, Layers, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";

const groupIcons = [Code2, Layers, Database, Wrench];
const accentStyles = [
  {
    bg: "bg-[#d5f66f] text-[#121214]",
    hover: "pop-card-lime",
  },
  {
    bg: "bg-[#6c72ff] text-white",
    hover: "pop-card-hover",
  },
  {
    bg: "bg-[#f78bc8] text-[#121214]",
    hover: "pop-card-pink",
  },
  {
    bg: "bg-white text-[#121214]",
    hover: "pop-card-lime",
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b-2 border-white/10 bg-[#121214] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Technical Skills"
            title="Fullstack toolkit I build with."
            description="Languages, MERN stack frameworks, state management, edge tooling, and core engineering principles."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[idx % groupIcons.length];
            const style = accentStyles[idx % accentStyles.length];
            return (
              <Reveal key={group.category} delay={idx * 0.05} className="h-full">
                <div
                  className={`pop-card ${style.hover} flex h-full flex-col rounded-2xl p-6`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#121214] ${style.bg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-white">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 mb-5 text-xs leading-relaxed text-[#b4b4bc]">
                    {group.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
