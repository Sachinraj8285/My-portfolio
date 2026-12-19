import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    description: "Core web languages for clean, responsive UI and logic.",
    items: ["JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    description: "Fullstack MERN architecture and predictable state layers.",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "Redux Toolkit",
      "RTK Query",
      "MERN Stack",
    ],
  },
  {
    category: "Databases & Edge",
    description: "Document storage, APIs, and serverless edge proxies.",
    items: ["MongoDB", "REST APIs", "Cloudflare Workers"],
  },
  {
    category: "Tools & Concepts",
    description: "Daily engineering workflow and architectural practices.",
    items: [
      "Git",
      "GitHub",
      "Vite",
      "Postman",
      "State Management",
      "Component-Based Architecture",
      "Responsive UI",
    ],
  },
];
