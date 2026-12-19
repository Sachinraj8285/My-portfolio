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
    <article className="bg-[#121214] pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#d5f66f] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to projects</span>
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="rounded-full bg-[#d5f66f] px-3 py-0.5 font-bold uppercase text-[#121214]">
            {project.category}
          </span>
          <span className="text-zinc-400">{project.year}</span>
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-0.5 text-[10px] text-zinc-200">
              <Lock className="h-3 w-3 text-[#f78bc8]" aria-hidden="true" />
              Private Company Project
            </span>
          ) : null}
        </div>

        <h1 className="font-display text-balance text-3xl font-bold uppercase tracking-[-0.03em] text-white sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-[#c6c6ce] sm:text-lg">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#d5f66f] px-5 text-sm font-bold text-[#121214] transition-all hover:shadow-[4px_4px_0_0_#ffffff]"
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
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-white/25 px-5 text-sm font-bold text-white transition-all hover:border-white hover:shadow-[4px_4px_0_0_#6c72ff]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          ) : null}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-white bg-[#17171b] shadow-[7px_7px_0_0_#6c72ff]">
          <ProjectPreview
            title={project.title}
            image={project.image}
            imageAlt={project.imageAlt ?? `${project.title} preview screenshot`}
            slug={project.slug}
          />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border-2 border-white/20 bg-[#17171b] p-5 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#d5f66f]">
              Role
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {project.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f78bc8]">
              Company / Context
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {project.timeline}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9fa4ff]">
              Category
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {project.category}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>

        <div className="mt-14 space-y-12 border-t-2 border-white/10 pt-12">
          <section>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              Problem / Goal
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#c6c6ce] sm:text-base">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              Approach & Solution
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#c6c6ce] sm:text-base">
              {project.solution}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              Key Features & Highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border-2 border-white/15 bg-[#17171b] p-4"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#d5f66f]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              Notes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#c6c6ce] sm:text-base">
              {project.outcomes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f78bc8]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t-2 border-white/10 pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#d5f66f]">
              Next Project
            </p>
            <p className="font-display mt-1 text-lg font-bold text-white">
              {nextProject.title}
            </p>
          </div>
          <LinkButton href={`/projects/${nextProject.slug}`} variant="primary">
            <span>View Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </article>
  );
}
