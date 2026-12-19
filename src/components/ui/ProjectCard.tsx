import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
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
    <TiltCard maxTilt={5} spotlightColor="rgba(56, 189, 248, 0.14)">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0f17]/95 transition-colors duration-300 hover:border-blue-400/35 hover:shadow-[0_0_32px_-16px_rgba(59,130,246,0.5)]">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <ProjectPreview
            title={project.title}
            image={project.image}
            imageAlt={project.imageAlt ?? `${project.title} preview screenshot`}
            slug={project.slug}
          />
        </Link>

        <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
            <span className="text-cyan-400/90">{project.category}</span>
            <span>{project.year}</span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/title block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <h3 className="flex items-center gap-1.5 text-lg font-semibold tracking-tight text-slate-100 transition-colors group-hover/title:text-white sm:text-xl">
              {project.title}
              <ArrowUpRight
                className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5 group-hover/title:text-cyan-400"
                aria-hidden="true"
              />
            </h3>
          </Link>

          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
            {project.stack.length > 4 ? (
              <Badge className="text-slate-500">+{project.stack.length - 4}</Badge>
            ) : null}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-slate-400">
            <Link
              href={`/projects/${project.slug}`}
              className="font-medium text-slate-200 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              View Details
            </Link>

            <div className="flex items-center gap-3.5">
              {project.isPrivate ? (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Private Project</span>
                </span>
              ) : null}

              {!project.isPrivate && project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
