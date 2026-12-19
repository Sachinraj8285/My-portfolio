import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcon";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to projects</span>
        </Link>

        <div className="mb-4 flex items-center gap-3 font-mono text-xs text-zinc-500">
          <span className="text-emerald-400">{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-100 bg-zinc-100 px-4.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-4.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/[0.18] hover:bg-white/[0.08]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Source Code</span>
            </a>
          ) : null}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113]">
          <ProjectPreview variant={project.previewVariant} title={project.title} />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Role
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-200">
              {project.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Timeline
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-200">
              {project.timeline}
            </p>
          </div>
          {project.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {metric.label}
              </p>
              <p className="mt-1 text-sm font-medium text-emerald-400">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>

        <div className="mt-14 space-y-12 border-t border-white/[0.06] pt-12">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              The Problem
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              The Solution
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
              {project.solution}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              Architecture Highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {project.architecture.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-lg border border-white/[0.06] bg-[#111113] p-4"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              Outcomes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {project.outcomes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Next Project
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-100">
              {nextProject.title}
            </p>
          </div>
          <LinkButton href={`/projects/${nextProject.slug}`} variant="secondary">
            <span>View Case Study</span>
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </article>
  );
}
