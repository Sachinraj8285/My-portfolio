import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { education } from "@/data/education";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "ATS-friendly resume of Sachin Raj — Fullstack Developer (MERN Stack).",
};

export default function ResumePage() {
  return (
    <section className="pt-28 pb-24 print:pt-0 print:pb-0">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 print:max-w-none print:px-0">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <PrintResumeButton />
        </div>

        {/* Printable ATS-clean resume sheet */}
        <article className="rounded-2xl border border-white/[0.1] bg-white p-7 text-slate-900 shadow-2xl sm:p-12 print:rounded-none print:border-0 print:p-6 print:shadow-none">
          <header className="border-b border-slate-300 pb-5 text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              {profile.name}
            </h1>
            <p className="mt-2 text-xs leading-6 text-slate-700 sm:text-sm">
              {profile.location} |{" "}
              <a href={profile.phoneHref} className="hover:underline">
                {profile.phone}
              </a>{" "}
              |{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-blue-700 underline underline-offset-2"
              >
                {profile.email}
              </a>{" "}
              |{" "}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                linkedin.com/in/sachin-raj-49403225b
              </a>{" "}
              |{" "}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                github.com/Sachinraj8285
              </a>
            </p>
          </header>

          {/* Experience */}
          <section className="mt-6">
            <h2 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wider text-slate-950">
              Experience
            </h2>
            <div className="mt-4 space-y-5">
              {experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">
                      {item.company}{" "}
                      <span className="font-normal text-slate-600">|</span>{" "}
                      {item.role}
                    </h3>
                    <span className="text-xs font-medium text-slate-700">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs italic text-slate-700">
                    {item.project ? (
                      <>
                        <span className="font-semibold">Project:</span>{" "}
                        {item.project} &nbsp;&nbsp;{" "}
                      </>
                    ) : null}
                    <span className="font-semibold">Tech Stack:</span>{" "}
                    {item.stack.join(", ")}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-800 sm:text-[13px]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-6">
            <h2 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wider text-slate-950">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-xs leading-5 text-slate-800 sm:text-[13px]">
              {skillGroups.map((group) => (
                <p key={group.category}>
                  <span className="font-bold text-slate-950">
                    {group.category}:
                  </span>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h2 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wider text-slate-950">
              Projects
            </h2>
            <div className="mt-4 space-y-4">
              {projects.slice(0, 2).map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-700">
                      {project.timeline}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs italic text-slate-700">
                    <span className="font-semibold">Tech Stack:</span>{" "}
                    {project.stack.join(", ")}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-800 sm:text-[13px]">
                    {project.highlights.slice(0, 3).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-6">
            <h2 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wider text-slate-950">
              Education
            </h2>
            <div className="mt-3 space-y-2.5 text-xs text-slate-800 sm:text-[13px]">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-slate-950">{edu.degree}</p>
                    <p className="text-slate-700">
                      {edu.institutionUrl ? (
                        <a
                          href={edu.institutionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 hover:underline print:no-underline"
                        >
                          <span>{edu.institution}</span>
                          <ArrowUpRight className="h-3 w-3 print:hidden" aria-hidden="true" />
                        </a>
                      ) : (
                        edu.institution
                      )}
                      {edu.location ? `, ${edu.location}` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-700">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
