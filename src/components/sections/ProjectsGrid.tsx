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
        className="mb-8 inline-flex flex-wrap items-center gap-1.5 rounded-full border-2 border-white/20 bg-[#17171b] p-1"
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
              className="relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f]"
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#d5f66f]"
                />
              ) : null}
              <span
                className={`relative z-10 ${
                  isActive ? "text-[#121214]" : "text-zinc-300 hover:text-white"
                }`}
              >
                {category}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-7 md:grid-cols-2">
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
