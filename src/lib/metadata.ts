import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteMetadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "Sachin Raj | Fullstack Developer Portfolio",
    template: "%s · Sachin Raj | Fullstack Developer",
  },
  description:
    "Sachin Raj — Fullstack Developer (MERN Stack) based in Delhi NCR, India. Building scalable web apps, Sales CRMs, and SaaS platforms with MongoDB, Express.js, React.js, Node.js, Redux Toolkit, and RTK Query.",
  keywords: [
    "Sachin Raj",
    "Fullstack Developer",
    "MERN Stack",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux Toolkit",
    "RTK Query",
    "Cloudflare Workers",
    "Delhi NCR",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: profile.siteUrl,
    title: "Sachin Raj | Fullstack Developer Portfolio",
    description: profile.heroSubheading,
    siteName: profile.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Raj | Fullstack Developer Portfolio",
    description: profile.heroSubheading,
  },
  robots: {
    index: true,
    follow: true,
  },
};
