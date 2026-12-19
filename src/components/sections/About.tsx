import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            title={profile.aboutHeading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.06} className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-7 text-slate-300/90 sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {profile.highlights.map((item) => (
                <TiltCard
                  key={item.label}
                  maxTilt={4.5}
                  spotlightColor="rgba(139, 92, 246, 0.14)"
                >
                  <div className="glass-panel glass-panel-hover h-full rounded-2xl p-4 sm:p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="font-display mt-2 text-lg font-semibold tracking-[-0.02em] text-slate-50 sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                Developer Shell
              </p>
              <DeveloperTerminal />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
