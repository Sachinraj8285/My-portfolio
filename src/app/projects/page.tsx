import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack applications, backend systems, and open-source tools.",
};

export default function ProjectsPage() {
  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back home</span>
        </Link>

        <SectionHeading
          index="01"
          label="Archive"
          title="All projects & case studies."
          description="A closer look at the products, backend infrastructure, and developer tools I have shipped."
          className="mb-12"
        />

        <ProjectsGrid items={projects} />
      </div>
    </section>
  );
}
