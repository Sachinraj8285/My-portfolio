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
      className="bg-subtle-dots scroll-mt-20 border-b-2 border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              index="05"
              label="Featured Projects"
              title="Real systems I built & shipped."
              description="Interactive previews of key MERN stack, SaaS, CRM, and developer tooling projects from my resume."
            />
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wide text-[#d5f66f] transition-colors hover:text-white"
            >
              <span>All projects</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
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
