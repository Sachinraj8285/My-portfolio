import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "hoc-sales-crm",
    title: "HOC Sales CRM",
    tagline:
      "End-to-end Sales CRM managing leads from New to Nego and Lost with idle alerts, brand moves, Proforma Invoices, team analytics, and role-based permissions.",
    description:
      "Sales CRM built at House of Creasip for sales teams to manage leads end to end — covering stage tracking, time spent per stage, idle lead alerts, visual lead journey paths with hover cards, Brand / Agency budget flows, multi-campaign Proforma Invoices, lead assignment history, team analysis dashboards, and a server-driven role-based To-do system.",
    category: "SaaS / CRM",
    year: "Oct 2026 – Present",
    role: "Fullstack Developer",
    timeline: "House of Creasip",
    featured: true,
    isPrivate: true,
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux Toolkit"],
    highlights: [
      "Leads module with stage tracking, time spent in each stage, idle lead alerts, and a visual lead journey path with hover cards.",
      "Brand & budget flow (Brand / Agency budget with validations) and multi-campaign Proforma Invoice form with campaign tabs and Final Sum calculation.",
      "Lead assignment and brand-move workflows with Assignment History, Move / Lost / Not Picked tabs, and a complete Activity log.",
      "Team analysis dashboard (calls picked / not picked, Team and POC views, stage-wise breakdown) and server-driven role-based To-do system with configurable rules.",
    ],
    challenge:
      "Sales teams needed one unified CRM to track lead progression, enforce brand budget rules, manage re-assignments, and monitor daily call performance without losing history.",
    solution:
      "Engineered a modular MERN stack CRM powered by Redux Toolkit with stage-level timers, visual journey cards, tabbed workflows, and configurable role-based permissions.",
    outcomes: [
      "Actively used by internal sales teams at House of Creasip.",
      "Private company project — source code is confidential.",
    ],
  },
  {
    slug: "rentellor-rental-agreement-platform",
    title: "Rentellor Rental Agreement Platform",
    tagline:
      "Online rental agreement module for Delhi NCR with a 7-step flow, stamp-paper style review card, user portal, and admin console.",
    description:
      "Real estate SaaS module built at Ziehorealtech Private Limited (Rentellor). Provides a seamless online rental agreement workflow covering Property, Owner, Tenant, Terms, Review, Payment, and Success steps — complete with a stamp-paper style review card and API integration managed through RTK Query across both user portal and admin console.",
    category: "SaaS / CRM",
    year: "Jun 2026 – Oct 2026",
    role: "Fullstack Developer",
    timeline: "Ziehorealtech Private Limited",
    featured: true,
    isPrivate: true,
    stack: [
      "React.js",
      "Redux Toolkit",
      "RTK Query",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    highlights: [
      "Multi-step Rental Agreement flow: Property, Owner, Tenant, Terms, Review, Payment, and Success.",
      "Stamp-paper style review card giving users a clear preview before finalizing payment.",
      "Covers both user portal and admin console with REST APIs managed through RTK Query.",
    ],
    challenge:
      "Collecting detailed rental agreement information from property owners and tenants across multiple steps required rock-solid state sync and clean validation.",
    solution:
      "Structured the entire flow with Redux Toolkit slices and RTK Query endpoints so both customer and admin experiences stay fast, consistent, and easy to review.",
    outcomes: [
      "Streamlined online rental agreement generation for Delhi NCR.",
      "Company platform — source code is private.",
    ],
  },
  {
    slug: "hyperlocal-living-cost-calculator",
    title: "Hyperlocal Living Cost Calculator",
    tagline:
      "Locality-wise rent and commute estimator powered by geocoding, distance logic, and an AI chatbot widget via Cloudflare Workers proxy.",
    description:
      "Built at Ziehorealtech (Rentellor) to help Delhi NCR renters estimate realistic monthly living costs combining locality-wise rent and transport expenses using geocoding and distance calculation logic, paired with an AI chatbot widget served securely through a Cloudflare Workers proxy.",
    category: "Web App",
    year: "2026",
    role: "Fullstack Developer",
    timeline: "Ziehorealtech (Rentellor)",
    featured: true,
    isPrivate: true,
    stack: [
      "React.js",
      "Redux Toolkit",
      "RTK Query",
      "Cloudflare Workers",
      "REST APIs",
    ],
    highlights: [
      "Geocoding and distance calculation logic for hyperlocal rent and transport estimates.",
      "Integrated AI chatbot widget served through a Cloudflare Workers proxy.",
      "Clean responsive React interface aligned with the Rentellor real estate platform.",
    ],
    challenge:
      "Renters comparing neighborhoods needed an instant way to factor both monthly rent and daily commute costs while keeping AI API keys protected.",
    solution:
      "Combined frontend geocoding & distance calculations with a lightweight Cloudflare Workers proxy powering the embedded AI chatbot widget.",
    outcomes: [
      "Delivered guided hyperlocal cost insights directly inside the Rentellor experience.",
    ],
  },
  {
    slug: "api-testing-console",
    title: "React API Testing Console",
    tagline:
      "Migrated a large vanilla JavaScript API testing console into a structured React + Vite + RTK Query app with auth, logs, and console slices.",
    description:
      "Internal developer tool modernized at Ziehorealtech (Rentellor). Converted a sprawling vanilla JavaScript API testing console into a maintainable React + Vite + RTK Query architecture with dedicated Redux slices for authentication, API logs, and console state.",
    category: "Web App",
    year: "2026",
    role: "Fullstack Developer",
    timeline: "Ziehorealtech (Rentellor)",
    featured: true,
    isPrivate: true,
    stack: ["React.js", "Vite", "RTK Query", "Redux Toolkit", "Postman"],
    highlights: [
      "Refactored a large vanilla JavaScript codebase into modular React + Vite components.",
      "Dedicated Redux slices for authentication, API logs, and interactive console state.",
      "Centralized API requests and caching with RTK Query.",
    ],
    challenge:
      "The legacy vanilla JavaScript console had tightly coupled DOM logic, making debugging, auth handling, and adding new API endpoints slow and error-prone.",
    solution:
      "Re-architected the console on React, Vite, and RTK Query with predictable Redux slices for auth, request/response logs, and console state.",
    outcomes: [
      "Improved code maintainability and day-to-day API debugging speed across the team.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
