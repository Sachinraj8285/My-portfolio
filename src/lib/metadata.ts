import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteMetadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "Sachin Raj | Frontend Developer Portfolio",
    template: "%s · Sachin Raj | Frontend Developer",
  },
  description:
    "Sachin Raj — Frontend Developer (React) based in Delhi NCR. Building fast, clean, and scalable SaaS & CRM web apps with React, Redux Toolkit, and RTK Query.",
  keywords: [
    "Sachin Raj",
    "Frontend Developer",
    "React Developer",
    "Redux Toolkit",
    "RTK Query",
    "JavaScript",
    "Delhi NCR",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: profile.siteUrl,
    title: "Sachin Raj | Frontend Developer Portfolio",
    description: profile.heroSubheading,
    siteName: profile.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Raj | Frontend Developer Portfolio",
    description: profile.heroSubheading,
  },
  robots: {
    index: true,
    follow: true,
  },
};
