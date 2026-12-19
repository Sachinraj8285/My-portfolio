import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";

const hoverStyles = [
  "pop-card-lime",
  "pop-card-hover",
  "pop-card-pink",
  "pop-card-lime",
];

export function About() {
  return (
    <section
      id="about"
      className="bg-subtle-dots scroll-mt-20 border-b-2 border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            label="About Me"
            title={profile.aboutHeading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.06} className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-7 text-[#c6c6ce] sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {profile.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className={`pop-card ${hoverStyles[idx % hoverStyles.length]} rounded-2xl p-4 sm:p-5`}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d5f66f]">
                    {item.label}
                  </p>
                  <p className="font-display mt-2 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[#9e9ea8]">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <DeveloperTerminal />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
