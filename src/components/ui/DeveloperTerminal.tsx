"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";

type CommandKey = "whoami" | "stack" | "education" | "contact";

const commands: { key: CommandKey; cmd: string; output: string[] }[] = [
  {
    key: "whoami",
    cmd: "whoami",
    output: [
      `${profile.name} — ${profile.role}`,
      `Based in ${profile.location}`,
      "Focus: Real-world SaaS & CRM products with React & Redux Toolkit.",
    ],
  },
  {
    key: "stack",
    cmd: "cat stack.json",
    output: [
      '{ "frontend": ["React", "JavaScript (ES6+)", "HTML5", "CSS3"],',
      '  "state":    ["Redux Toolkit", "RTK Query", "REST APIs"],',
      '  "tools":    ["Git", "GitHub", "Vite", "Postman"] }',
    ],
  },
  {
    key: "education",
    cmd: "ls education/",
    output: [
      "MCA — IGNOU (Pursuing)",
      "BCA — MERI, Janakpuri, Delhi (2024)",
    ],
  },
  {
    key: "contact",
    cmd: "echo $LINKS",
    output: [
      `LinkedIn: ${profile.linkedinUrl}`,
      `GitHub:   ${profile.githubUrl}`,
      `Email:    ${profile.email}`,
    ],
  },
];

export function DeveloperTerminal() {
  const [active, setActive] = useState<CommandKey>("whoami");
  const current = commands.find((c) => c.key === active) ?? commands[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0c13] shadow-[0_0_40px_-20px_rgba(59,130,246,0.35)]">
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0f121d] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/60" />
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          {profile.brand} ~ %
        </span>
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-[#0c0f18] px-3 py-2"
        role="tablist"
        aria-label="Interactive terminal commands"
      >
        {commands.map((item) => {
          const isActive = item.key === active;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(item.key)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                isActive
                  ? "bg-blue-500/15 text-cyan-300 ring-1 ring-blue-400/35"
                  : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-300"
              }`}
            >
              $ {item.key}
            </button>
          );
        })}
      </div>

      <div className="min-h-[152px] p-4 font-mono text-xs leading-6 sm:p-5">
        <div className="flex items-center gap-2 text-slate-200">
          <span className="text-cyan-400">$</span>
          <span>{current.cmd}</span>
          <span
            className="inline-block h-3.5 w-1.5 animate-pulse bg-violet-400/80"
            aria-hidden="true"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-3 space-y-1 text-slate-400"
          >
            {current.output.map((line, i) => (
              <p key={i} className="break-all">
                {line}
              </p>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
