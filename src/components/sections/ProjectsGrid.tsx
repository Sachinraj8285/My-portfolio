"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project, ProjectCategory } from "@/types";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "SaaS / CRM",
  "Web App",
  "Personal",
];

export function ProjectsGrid({ items }: { items: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div
        className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d0f17] p-1"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(category)}
              className="relative cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/25 via-violet-500/25 to-cyan-500/20 ring-1 ring-blue-400/30"
                />
              ) : null}
              <span
                className={`relative z-10 ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {category}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/[0.1] p-8 text-center text-sm text-slate-500">
          No projects added under this category yet.
        </p>
      ) : (
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
