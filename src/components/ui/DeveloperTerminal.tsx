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
    <div className="overflow-hidden rounded-2xl border-2 border-white bg-[#17171b] shadow-[7px_7px_0_0_#6c72ff]">
      <div className="flex items-center justify-between border-b-2 border-white bg-[#121214] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d5f66f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f78bc8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#6c72ff]" />
        </div>
        <span className="font-mono text-[11px] font-semibold text-zinc-300">
          {profile.brand} ~ %
        </span>
      </div>

      <div
        className="flex flex-wrap gap-2 border-b border-white/15 bg-[#121214]/60 px-3.5 py-2.5"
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
              className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5f66f] ${
                isActive
                  ? "bg-[#d5f66f] text-[#121214]"
                  : "border border-white/15 text-zinc-300 hover:border-[#d5f66f] hover:text-[#d5f66f]"
              }`}
            >
              $ {item.key}
            </button>
          );
        })}
      </div>

      <div className="min-h-[172px] p-5 font-mono text-xs leading-6 sm:p-6">
        <div className="flex items-center gap-2 text-white">
          <span className="text-[#d5f66f]">&gt;</span>
          <span className="font-semibold">{current.cmd}</span>
          <span
            className="inline-block h-4 w-2 animate-pulse bg-[#d5f66f]"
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
            className="mt-3.5 space-y-1.5 text-zinc-300"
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
