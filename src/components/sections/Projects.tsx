import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              index="01"
              label="Selected Work"
              title="Projects built for real-world reliability."
              description="End-to-end systems covering API design, database modeling, background processing, and crisp minimal UI."
            />
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <span>All projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ProjectsGrid items={featuredProjects} />
        </Reveal>
      </div>
    </section>
  );
}
