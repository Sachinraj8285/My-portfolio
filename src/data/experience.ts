import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full-Stack Developer",
    company: "Acme Digital Labs",
    companyUrl: "https://example.com",
    location: "Remote",
    period: "2025 — Present",
    type: "Work",
    summary:
      "Leading full-stack feature development across customer-facing SaaS dashboards, REST APIs, and PostgreSQL data pipelines.",
    highlights: [
      "Architected core Next.js App Router migration that lowered Time to First Byte by 45%.",
      "Designed type-safe API layers and automated integration tests reducing production regressions.",
      "Built a shared dark-mode component library adopted across three internal web products.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "exp-2",
    role: "Software Engineer",
    company: "Northstar Web Studio",
    companyUrl: "https://example.com",
    location: "Bengaluru, India",
    period: "2023 — 2025",
    type: "Work",
    summary:
      "Delivered custom web applications, authentication flows, payment integrations, and performance audits for startup clients.",
    highlights: [
      "Shipped 6+ production web apps using React, Next.js, Express, and Prisma ORM.",
      "Implemented Stripe webhooks, role-based access control, and background job queues.",
      "Improved Lighthouse performance scores from 62 to 95+ across key landing pages.",
    ],
    stack: ["React", "Express", "Prisma", "Redis", "Tailwind CSS"],
  },
  {
    id: "edu-1",
    role: "B.Tech in Computer Science",
    company: "Your University Name",
    location: "India",
    period: "2019 — 2023",
    type: "Education",
    summary:
      "Focused on data structures, database management systems, computer networks, and modern software engineering.",
    highlights: [
      "Built capstone distributed task scheduler using Node.js, Redis, and React.",
      "Mentored juniors on Git workflows, TypeScript fundamentals, and full-stack architecture.",
    ],
    stack: ["DSA", "DBMS", "OS", "Web Engineering"],
  },
];
