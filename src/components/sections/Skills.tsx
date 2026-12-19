import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";

const accentColors = [
  "rgba(59, 130, 246, 0.16)",
  "rgba(139, 92, 246, 0.16)",
  "rgba(34, 211, 238, 0.14)",
];

const accentBars = [
  "from-blue-500 to-cyan-400",
  "from-violet-500 to-blue-400",
  "from-cyan-400 to-violet-500",
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Skills"
            title="Technologies & tools."
            description="Core frontend, state management, and daily development workflow."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.06} className="h-full">
              <TiltCard
                maxTilt={5.5}
                spotlightColor={accentColors[idx % accentColors.length]}
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0f17] p-6 transition-colors hover:border-blue-400/35">
                  <div
                    className={`mb-5 h-0.5 w-10 rounded-full bg-gradient-to-r ${
                      accentBars[idx % accentBars.length]
                    } transition-all duration-300 group-hover:w-16`}
                    aria-hidden="true"
                  />

                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="text-base font-semibold text-slate-100">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[10px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mb-5 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2">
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
