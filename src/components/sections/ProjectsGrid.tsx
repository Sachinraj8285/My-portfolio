"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project, ProjectCategory } from "@/types";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "SaaS / CRM",
  "Web App",
];

export function ProjectsGrid({ items }: { items: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div
        className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur-md"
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
              className="relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]"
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
    </div>
  );
}
