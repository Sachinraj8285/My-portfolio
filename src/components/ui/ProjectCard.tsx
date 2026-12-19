import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcon";
import { Badge } from "@/components/ui/Badge";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { TiltCard } from "@/components/animations/TiltCard";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <TiltCard maxTilt={4.5} spotlightColor="rgba(16, 185, 129, 0.11)">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113] transition-colors duration-300 hover:border-white/[0.18] hover:bg-[#131316]">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        >
          <ProjectPreview
            variant={project.previewVariant}
            title={project.title}
          />
        </Link>

        <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <Link href={`/projects/${project.slug}`} className="group/title block">
            <h3 className="flex items-center gap-1.5 text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover/title:text-white sm:text-xl">
              {project.title}
              <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5 group-hover/title:text-emerald-400" />
            </h3>
          </Link>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
            {project.stack.length > 4 ? (
              <Badge className="text-zinc-500">+{project.stack.length - 4}</Badge>
            ) : null}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-zinc-400">
            <Link
              href={`/projects/${project.slug}`}
              className="font-medium text-zinc-200 transition-colors hover:text-emerald-400"
            >
              Read case study
            </Link>

            <div className="flex items-center gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  aria-label={`${project.title} source code`}
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  aria-label={`${project.title} live site`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Live</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
