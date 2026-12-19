import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "pulseboard-analytics",
    title: "Pulseboard",
    tagline: "Multi-tenant SaaS analytics dashboard with real-time event ingestion.",
    description:
      "A privacy-friendly product analytics platform built for indie SaaS teams. Handles batched event ingestion, time-series rollups in PostgreSQL, role-based workspaces, and instant filtering.",
    category: "Full-Stack",
    year: "2026",
    role: "Lead Full-Stack Developer",
    timeline: "8 weeks",
    featured: true,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Tailwind CSS"],
    liveUrl: "https://example.com/pulseboard",
    repoUrl: "https://github.com/Sachinraj8285/pulseboard",
    previewVariant: "dashboard",
    metrics: [
      { label: "Ingest Latency", value: "42ms" },
      { label: "Query p95", value: "110ms" },
      { label: "Bundle Size", value: "88 KB" },
    ],
    challenge:
      "Small teams needed fast funnel and retention reporting without paying enterprise analytics pricing or shipping bloated tracking scripts to their users.",
    solution:
      "Built a lightweight edge-compatible collector endpoint backed by Redis buffering and hourly PostgreSQL materialized rollups, paired with a calm keyboard-navigable dashboard UI.",
    architecture: [
      "Edge ingest route validates payloads with Zod and queues batches into Redis streams.",
      "Background worker deduplicates sessions and writes partitioned rows to PostgreSQL.",
      "Server Components read pre-aggregated materialized views with short stale-while-revalidate caching.",
      "Row-level workspace scoping guarantees clean multi-tenant isolation across every API call.",
    ],
    outcomes: [
      "Cut dashboard load times by 68% compared to raw unindexed event queries.",
      "Maintained a sub-3KB client tracker with zero third-party cookie dependency.",
      "Shipped reusable CSV export, date comparison, and team invite flows.",
    ],
  },
  {
    slug: "relay-queue-engine",
    title: "Relay Queue",
    tagline: "Reliable webhook delivery and retry microservice with live inspector.",
    description:
      "A developer-first webhook dispatcher supporting signed payloads, exponential backoff retries, dead-letter replay, and real-time delivery logs via Server-Sent Events.",
    category: "Backend",
    year: "2026",
    role: "Backend & Systems Engineer",
    timeline: "5 weeks",
    featured: true,
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "Docker"],
    liveUrl: "https://example.com/relay",
    repoUrl: "https://github.com/Sachinraj8285/relay-queue",
    previewVariant: "api",
    metrics: [
      { label: "Delivery Rate", value: "99.94%" },
      { label: "Throughput", value: "1.8k/min" },
      { label: "Retry Strategy", value: "Exp. Backoff" },
    ],
    challenge:
      "Downstream webhook endpoints frequently time out or return transient 5xx errors, silently dropping billing and order notifications.",
    solution:
      "Designed an idempotent queue worker with HMAC-SHA256 request signing, configurable retry schedules, automatic circuit breaking, and one-click replay from a clean log UI.",
    architecture: [
      "Transactional outbox table ensures events are never lost between database commit and enqueue.",
      "BullMQ workers execute signed HTTP POST requests with strict per-host timeouts.",
      "Dead-letter records preserve full headers, response bodies, and latency traces for debugging.",
      "SSE endpoint streams live attempt statuses straight to the developer inspector.",
    ],
    outcomes: [
      "Eliminated silent notification drops during third-party API outages.",
      "Reduced manual support debugging time by giving customers self-serve replay logs.",
      "Packaged cleanly with Docker Compose for local testing and CI integration checks.",
    ],
  },
  {
    slug: "syncnote-workspace",
    title: "Syncnote",
    tagline: "Collaborative Markdown workspace with instant search and version history.",
    description:
      "A minimal team documentation app combining keyboard-first editing, real-time presence indicators, full-text search, and clean shareable read-only links.",
    category: "Full-Stack",
    year: "2025",
    role: "Full-Stack Developer",
    timeline: "6 weeks",
    featured: true,
    stack: ["Next.js", "React", "WebSockets", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
    liveUrl: "https://example.com/syncnote",
    repoUrl: "https://github.com/Sachinraj8285/syncnote",
    previewVariant: "realtime",
    metrics: [
      { label: "Sync Latency", value: "28ms" },
      { label: "Search Speed", value: "<35ms" },
      { label: "Accessibility", value: "100" },
    ],
    challenge:
      "Engineering teams wanted fast internal notes without waiting on sluggish rich-text editors or digging through nested folders.",
    solution:
      "Created a command-palette driven workspace using optimistic updates, PostgreSQL tsvector indexing, and lightweight WebSocket presence sync.",
    architecture: [
      "Debounced patch persistence keeps autosave reliable without hammering the database.",
      "WebSocket rooms broadcast active cursors and document version increments in real time.",
      "PostgreSQL full-text search ranks titles and body headings with highlighted snippets.",
      "Immutable snapshot revisions enable instant side-by-side restore.",
    ],
    outcomes: [
      "Achieved instant perceived typing latency even on slow mobile connections.",
      "Keyboard shortcuts cover document creation, search, publishing, and navigation.",
    ],
  },
  {
    slug: "envguard-cli",
    title: "Envguard CLI",
    tagline: "Zero-dependency CLI to validate and sync .env schemas across teams.",
    description:
      "An open-source TypeScript command-line utility that validates environment variables against a typed schema in local development and CI pipelines before builds fail in production.",
    category: "Open Source",
    year: "2025",
    role: "Creator & Maintainer",
    timeline: "3 weeks",
    featured: true,
    stack: ["TypeScript", "Node.js", "Zod", "Vitest", "npm"],
    repoUrl: "https://github.com/Sachinraj8285/envguard-cli",
    previewVariant: "terminal",
    metrics: [
      { label: "Startup Time", value: "18ms" },
      { label: "Test Coverage", value: "96%" },
      { label: "License", value: "MIT" },
    ],
    challenge:
      "Missing or malformed environment variables routinely caused runtime crashes only after deploying a feature branch.",
    solution:
      "Shipped a tiny CLI that diffs `.env.local` against a declarative schema file, reports exact missing keys with masked previews, and generates `.env.example` automatically.",
    architecture: [
      "Pure TypeScript parser with clear exit codes for GitHub Actions and pre-commit hooks.",
      "Schema generator outputs safe placeholder examples without leaking secret values.",
      "Comprehensive Vitest suite covers multiline values, quotes, and duplicate keys.",
    ],
    outcomes: [
      "Adopted as the standard preflight check across multiple personal and team repos.",
      "Zero runtime bloat and under 100 KB packed on npm.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
