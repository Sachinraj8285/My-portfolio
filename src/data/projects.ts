import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "hoc-sales-crm",
    title: "HOC Sales CRM",
    tagline:
      "Internal Sales CRM frontend covering Leads lifecycle, Brand & budget flows, multi-campaign PI forms, team analytics, and role-based workflows.",
    description:
      "Private company project built at House of Creasip (HOC). Includes lead stage tracking, idle lead alerts, visual lead journey with hover cards, Brand/Agency budget validations, multi-campaign PI form with tabs and Final Sum calculation, assignment history, activity logs, team analysis dashboard, role-based To-do, and Leaves analysis calendar view.",
    category: "SaaS / CRM",
    year: "Oct 2026 - Present",
    role: "Frontend Developer",
    timeline: "House of Creasip (HOC)",
    featured: true,
    isPrivate: true,
    stack: ["React", "Redux Toolkit", "JavaScript", "REST APIs"],
    highlights: [
      "Leads module with stage tracking, idle lead alerts, and visual lead journey with hover card.",
      "Brand & budget flow with validations plus multi-campaign PI form with tabs and Final Sum calculation.",
      "Lead assignment and brand-move workflow with Assignment History, Not Picked / Lost / Move tabs, and Activity log.",
      "Team analysis dashboard (calls picked/not picked, POC & Team views, stage-wise breakdown).",
      "Role-based To-do system and Leaves analysis in calendar view.",
    ],
    challenge:
      "Sales teams needed one structured workflow to track leads, brand budgets, assignments, team calls, and leave schedules without switching tools.",
    solution:
      "Built modular React + Redux Toolkit screens connected to REST APIs with clear status tabs, validations, and visual tracking.",
    outcomes: ["Private company project — screenshots/demo placeholder ready."],
  },
  {
    slug: "rentellor-rental-agreement-flow",
    title: "Rentellor Rental Agreement Flow",
    tagline:
      "Multi-step rental agreement builder with a stamp-paper style review card built in React.",
    description:
      "Multi-step frontend flow built during the Frontend Internship at Ziehorealtech Private Limited (Rentellor). Guides users cleanly through Property, Owner, Tenant, Terms, Review (stamp-paper style card), and Payment steps.",
    category: "SaaS / CRM",
    year: "2026",
    role: "Frontend Intern",
    timeline: "Jun 2026 - Oct 2026",
    featured: true,
    isPrivate: true,
    stack: ["React", "Redux Toolkit", "RTK Query", "Vite"],
    highlights: [
      "Structured multi-step form covering Property, Owner, Tenant, Terms, Review, and Payment.",
      "Stamp-paper style review card for clear agreement preview before payment.",
      "State persisted and coordinated cleanly across steps with React and Redux Toolkit.",
    ],
    challenge:
      "Creating a rental agreement involves many fields across multiple parties, which easily feels overwhelming in a single form.",
    solution:
      "Split the journey into focused steps with a clean stamp-paper style review screen before the payment step.",
    outcomes: ["Company SaaS platform flow — screenshots/demo placeholder ready."],
  },
  {
    slug: "hyperlocal-living-cost-calculator",
    title: "Hyperlocal Living Cost Calculator",
    tagline:
      "Locality-wise rent and transport cost estimator with geocoding, distance logic, and an AI chatbot widget.",
    description:
      "Built for Rentellor (real estate SaaS, Delhi NCR) to help users estimate locality-wise rent and transport costs using geocoding and distance logic, paired with an embedded AI chatbot widget.",
    category: "Web App",
    year: "2026",
    role: "Frontend Intern",
    timeline: "Jun 2026 - Oct 2026",
    featured: true,
    isPrivate: true,
    stack: ["React", "Redux Toolkit", "RTK Query", "Vite"],
    highlights: [
      "Locality-wise rent and transport cost estimation.",
      "Geocoding and distance calculation logic on the frontend.",
      "Integrated AI chatbot widget for guided user interaction.",
    ],
    challenge:
      "Prospective tenants needed quick, locality-level estimates combining housing rent and daily commute costs.",
    solution:
      "Implemented geocoding and distance-based estimation inside a clean React interface alongside an interactive AI chatbot widget.",
    outcomes: ["Screenshots/demo placeholder ready for future upload."],
  },
  {
    slug: "personal-project-placeholder",
    title: "[Personal Project Title]",
    tagline:
      "[Add a short description of your personal project here — replace in src/data/projects.ts]",
    description:
      "[Add full details, features, and what you learned while building this personal project.]",
    category: "Personal",
    year: "[Year]",
    role: "[Your Role]",
    timeline: "[Duration]",
    featured: true,
    isPlaceholder: true,
    stack: ["[Tech 1]", "[Tech 2]", "[Tech 3]"],
    repoUrl: "https://github.com/Sachinraj8285",
    highlights: [
      "[Add key feature 1]",
      "[Add key feature 2]",
    ],
    challenge: "[Describe the problem this project solves.]",
    solution: "[Describe how you built it.]",
    outcomes: ["[Add demo link, GitHub link, and screenshots when ready.]"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
