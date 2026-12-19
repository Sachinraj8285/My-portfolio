import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Core languages, UI library, and web fundamentals.",
    items: [
      "React",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "[Tailwind CSS agar use karte ho]",
    ],
  },
  {
    category: "State & Data",
    description: "Predictable client state and API data fetching.",
    items: ["Redux Toolkit", "RTK Query", "REST APIs"],
  },
  {
    category: "Tools",
    description: "Daily development, versioning, and API workflow.",
    items: ["Git", "GitHub", "Vite", "Postman", "[aur jo use karte ho]"],
  },
];
