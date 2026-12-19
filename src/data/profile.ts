export const profile = {
  name: "Sachin",
  brand: "sachin.dev",
  role: "Full-Stack Developer",
  location: "India",
  timezone: "IST (UTC+5:30)",
  availability: "Available for new opportunities",
  email: "hello@example.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  resumeUrl: "/resume.pdf",
  heroHeadline: "Building reliable web apps from database to pixel.",
  heroSubheading:
    "I design and engineer fast, maintainable full-stack products with Next.js, TypeScript, Node.js, and PostgreSQL — focused on clean architecture and sharp interfaces.",
  aboutHeading: "Full-stack engineering with a product mindset.",
  aboutParagraphs: [
    "I enjoy owning features end to end — modeling relational schemas, designing predictable APIs, shipping accessible interfaces, and keeping production latency low.",
    "My default toolkit centers around TypeScript across the entire stack so contracts stay tight, refactors stay safe, and iteration stays fast.",
    "Outside of core product work, I care deeply about minimal visual systems, developer experience, and writing code that teammates enjoy reading six months later.",
  ],
  highlights: [
    { label: "Experience", value: "3+ Years", detail: "Shipping production web apps" },
    { label: "Primary Stack", value: "Next.js & Node", detail: "TypeScript end to end" },
    { label: "Location", value: "India", detail: "Remote & IST friendly" },
    { label: "Focus", value: "Full-Stack SaaS", detail: "APIs, data & clean UI" },
  ],
};
