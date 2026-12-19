import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Fast, accessible, responsive interfaces.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "HTML & CSS",
    ],
  },
  {
    category: "Backend & APIs",
    description: "Clean contracts and resilient services.",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Zod",
    ],
  },
  {
    category: "Database & Infra",
    description: "Reliable storage and smooth deploys.",
    items: [
      "PostgreSQL",
      "Prisma",
      "Drizzle ORM",
      "Redis",
      "MongoDB",
      "Docker",
    ],
  },
  {
    category: "Tools & Workflow",
    description: "Testing, CI/CD, and developer craft.",
    items: [
      "Git & GitHub",
      "Vercel",
      "Linux",
      "Vitest",
      "Playwright",
      "Figma",
    ],
  },
];
