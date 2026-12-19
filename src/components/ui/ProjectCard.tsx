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
    <TiltCard maxTilt={4} spotlightColor="rgba(213, 246, 111, 0.08)">
      <article className="pop-card pop-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
        >
          <ProjectPreview
            title={project.title}
            image={project.image}
            imageAlt={project.imageAlt ?? `${project.title} preview screenshot`}
            slug={project.slug}
          />
        </Link>

        <div className="relative z-20 flex flex-1 flex-col p-6">
          <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[11px]">
            <span className="font-bold uppercase text-[#d5f66f]">
              {project.category}
            </span>
            <span className="text-zinc-400">{project.year}</span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/title block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
          >
            <h3 className="font-display flex items-center gap-1.5 text-xl font-bold tracking-[-0.02em] text-white transition-colors group-hover/title:text-[#d5f66f]">
              <span>{project.title}</span>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5 group-hover/title:text-[#d5f66f]"
                aria-hidden="true"
              />
            </h3>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-[#b4b4bc]">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
            {project.stack.length > 4 ? (
              <Badge className="text-zinc-400">+{project.stack.length - 4}</Badge>
            ) : null}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-white/15 pt-4 text-xs">
            <Link
              href={`/projects/${project.slug}`}
              className="font-bold text-white transition-colors hover:text-[#d5f66f]"
            >
              Case details ↗
            </Link>

            <div className="flex items-center gap-3 text-zinc-300">
              {project.isPrivate ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  <Lock className="h-2.5 w-2.5 text-[#f78bc8]" aria-hidden="true" />
                  Private
                </span>
              ) : null}

              {!project.isPrivate && project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium transition-colors hover:text-[#d5f66f]"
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
                  className="inline-flex items-center gap-1 font-medium transition-colors hover:text-[#d5f66f]"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
