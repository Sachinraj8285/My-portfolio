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
      "Focus: MERN Stack, Sales CRMs, SaaS platforms & Redux Toolkit.",
    ],
  },
  {
    key: "stack",
    cmd: "cat stack.json",
    output: [
      '{ "mern":  ["MongoDB", "Express.js", "React.js", "Node.js"],',
      '  "state": ["Redux Toolkit", "RTK Query", "REST APIs"],',
      '  "tools": ["Git", "GitHub", "Vite", "Postman", "Cloudflare Workers"] }',
    ],
  },
  {
    key: "education",
    cmd: "ls education/",
    output: [
      "Master of Computer Applications (MCA) — IGNOU (Pursuing)",
      "Bachelor of Computer Applications (BCA) — MERI, Janakpuri, Delhi (2024)",
    ],
  },
  {
    key: "contact",
    cmd: "echo $CONTACT",
    output: [
      `Phone:    ${profile.phone}`,
      `Email:    ${profile.email}`,
      `LinkedIn: ${profile.linkedinUrl}`,
      `GitHub:   ${profile.githubUrl}`,
    ],
  },
];

export function DeveloperTerminal() {
  const [active, setActive] = useState<CommandKey>("whoami");
  const current = commands.find((c) => c.key === active) ?? commands[0];

  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          {profile.brand} ~ %
        </span>
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-black/20 px-3 py-2.5"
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
              className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                isActive
                  ? "bg-white/[0.1] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                  : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-200"
              }`}
            >
              $ {item.key}
            </button>
          );
        })}
      </div>

      <div className="min-h-[168px] p-5 font-mono text-xs leading-6 sm:p-6">
        <div className="flex items-center gap-2 text-slate-100">
          <span className="text-cyan-400">$</span>
          <span>{current.cmd}</span>
          <span
            className="inline-block h-3.5 w-1.5 animate-pulse bg-blue-400/90"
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
            className="mt-3.5 space-y-1.5 text-slate-300/85"
          >
            {current.output.map((line, i) => (
              <p key={i} className="break-words">
                {line}
              </p>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
