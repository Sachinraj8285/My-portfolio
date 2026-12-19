import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="About"
            title={profile.aboutHeading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.06} className="space-y-6 lg:col-span-6">
            <div className="space-y-4">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3.5 pt-2">
              {profile.highlights.map((item) => (
                <TiltCard
                  key={item.label}
                  maxTilt={5}
                  spotlightColor="rgba(255, 255, 255, 0.07)"
                >
                  <div className="h-full rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/[0.16] sm:p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.detail}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Interactive Shell · Click commands below
              </p>
              <DeveloperTerminal />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
