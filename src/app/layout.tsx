import type { Metadata, Viewport } from "next";
import { inter, jetbrainsMono, spaceGrotesk } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#05060a] text-[#f8fafc] antialiased">
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[100] opacity-[0.028]"
        />
        <MotionProvider>
          <ScrollProgress />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
