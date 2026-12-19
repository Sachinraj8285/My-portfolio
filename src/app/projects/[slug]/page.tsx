import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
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
          className="mb-10 inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to projects</span>
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500">
          <span className="text-cyan-400">{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-slate-400">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Private Company Project
            </span>
          ) : null}
        </div>

        <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 px-4.5 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)] transition-all hover:brightness-110"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {!project.isPrivate && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-4.5 text-sm font-medium text-slate-100 transition-colors hover:border-blue-400/40 hover:bg-white/[0.08]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          ) : null}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0f17]">
          <ProjectPreview
            title={project.title}
            image={project.image}
            imageAlt={project.imageAlt ?? `${project.title} preview screenshot`}
            slug={project.slug}
          />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-white/[0.08] bg-[#0d0f17] p-5 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Role
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {project.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Timeline / Context
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {project.timeline}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Category
            </p>
            <p className="mt-1 text-sm font-medium text-cyan-400">
              {project.category}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>

        <div className="mt-14 space-y-12 border-t border-white/[0.06] pt-12">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              Problem / Goal
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              Approach & Solution
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              {project.solution}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              Key Features & Highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-white/[0.06] bg-[#0d0f17] p-4"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              Notes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.outcomes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400"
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
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Next Project
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-100">
              {nextProject.title}
            </p>
          </div>
          <LinkButton href={`/projects/${nextProject.slug}`} variant="secondary">
            <span>View Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </article>
  );
}
