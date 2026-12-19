"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CommandKey = "whoami" | "stack" | "focus" | "github";

const commands: { key: CommandKey; cmd: string; output: string[] }[] = [
  {
    key: "whoami",
    cmd: "whoami",
    output: [
      "Sachin — Full-Stack Developer",
      "Building fast, reliable web apps with TypeScript end to end.",
      "Location: India (Remote-friendly · IST)",
    ],
  },
  {
    key: "stack",
    cmd: "cat stack.json",
    output: [
      '{ "frontend": ["Next.js", "React", "TypeScript", "Tailwind"],',
      '  "backend":  ["Node.js", "Express", "REST", "WebSockets"],',
      '  "data":     ["PostgreSQL", "Prisma", "Redis", "Docker"] }',
    ],
  },
  {
    key: "focus",
    cmd: "echo $CURRENT_FOCUS",
    output: [
      "→ Scalable SaaS architectures & clean API contracts",
      "→ High-craft minimal dark interfaces with smooth 3D motion",
      "→ Low-latency databases, caching & reliable deployments",
    ],
  },
  {
    key: "github",
    cmd: "open github",
    output: [
      "https://github.com/Sachinraj8285",
      "Active repository: Sachinraj8285/My-portfolio (branch: my-portfolio)",
    ],
  },
];

export function DeveloperTerminal() {
  const [active, setActive] = useState<CommandKey>("whoami");
  const current = commands.find((c) => c.key === active) ?? commands[0];

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0d10]">
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#111114] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          sachin@portfolio ~ %
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-[#0f0f12] px-3 py-2">
        {commands.map((item) => {
          const isActive = item.key === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(item.key)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                isActive
                  ? "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30"
                  : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300"
              }`}
            >
              $ {item.key}
            </button>
          );
        })}
      </div>

      <div className="min-h-[144px] p-4 font-mono text-xs leading-6 sm:p-5">
        <div className="flex items-center gap-2 text-zinc-300">
          <span className="text-emerald-400">$</span>
          <span>{current.cmd}</span>
          <span className="inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400/80" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-3 space-y-1 text-zinc-400"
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
