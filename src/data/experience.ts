import type { ExperienceItem } from "@/types";

// Latest experience appears first (exact details from Sachin Raj's resume).
export const experience: ExperienceItem[] = [
  {
    id: "hoc",
    role: "Fullstack Developer",
    company: "House of Creasip",
    period: "Oct 2026 – Present",
    isCurrent: true,
    project: "HOC Sales CRM",
    highlights: [
      "Built the Leads module with stage tracking, time spent in each stage, idle lead alerts and a visual lead journey path with hover cards.",
      "Developed the brand and budget flow (Brand / Agency budget with validations) and a multi-campaign Proforma Invoice form with campaign tabs and Final Sum calculation.",
      "Implemented lead assignment and brand-move workflows with Assignment History, Move / Lost / Not Picked tabs and a complete Activity log.",
      "Created a team analysis dashboard (calls picked / not picked, Team and POC views, stage-wise breakdown) and a server-driven, role-based To-do system with configurable rules.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux Toolkit"],
  },
  {
    id: "rentellor",
    role: "Fullstack Developer",
    company: "Ziehorealtech Private Limited (Rentellor)",
    location: "Delhi NCR",
    period: "Jun 2026 – Oct 2026",
    project: "Rentellor, real estate for Delhi NCR",
    highlights: [
      "Worked on Rentellor, a real estate platform, as part of a team using the MERN stack with Redux Toolkit and RTK Query for state and API management.",
      "Built a multi-step Rental Agreement flow (Property, Owner, Tenant, Terms, Review, Payment) integrated with REST APIs for both the user portal and the admin console.",
      "Converted a large vanilla JavaScript API testing console into a structured React + Vite + RTK Query project with Redux slices for auth, API logs and console state.",
      "Built a hyperlocal living cost calculator with geocoding and distance logic, plus an AI chatbot widget served through a Cloudflare Workers proxy.",
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux Toolkit",
      "RTK Query",
    ],
  },
];
