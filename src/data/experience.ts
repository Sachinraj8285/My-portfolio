import type { ExperienceItem } from "@/types";

// Latest experience appears first.
export const experience: ExperienceItem[] = [
  {
    id: "hoc",
    role: "Frontend Developer",
    company: "House of Creasip (HOC)",
    period: "Oct 2026 - Present",
    isCurrent: true,
    project: "HOC Sales CRM",
    highlights: [
      "Sales CRM ka Leads module build kiya: lead stage tracking, idle lead alerts, aur lead journey ka visual path with hover card.",
      "Brand & budget flow banaya (Brand/Agency budget, validations) aur multi-campaign PI form with tabs aur Final Sum calculation.",
      "Lead assignment aur brand-move workflow implement kiya: Assignment History, Not Picked / Lost / Move tabs, Activity log ke saath.",
      "Team analysis dashboard banaya: calls picked/not picked, POC aur Team views, stage-wise lead breakdown.",
      "Role-based To-do system aur Leaves analysis (calendar view) par kaam kiya.",
    ],
    stack: ["React", "Redux Toolkit", "JavaScript", "REST APIs"],
  },
  {
    id: "rentellor",
    role: "Frontend Intern",
    company: "Ziehorealtech Private Limited (Rentellor)",
    location: "Delhi NCR",
    period: "Jun 2026 - Oct 2026",
    project: "Rentellor (Real estate SaaS, Delhi NCR)",
    highlights: [
      "Rentellor platform ka frontend build kiya React aur Redux Toolkit se.",
      "Multi-step Rental Agreement flow banaya (Property, Owner, Tenant, Terms, Review, Payment).",
      "Large API testing console ko React + Vite + RTK Query project mein convert kiya.",
      "Hyperlocal living cost calculator banaya (geocoding + distance logic) with AI chatbot widget.",
    ],
    stack: ["React", "Redux Toolkit", "RTK Query", "Vite"],
  },
];
