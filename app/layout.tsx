import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { UmamiAnalytics } from "@/components/umami-analytics";
import "./globals.css";

const siteUrl = process.env.DEPLOY_PRIME_URL || process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || "https://nextsteps-learning.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Next Step Learning | A Smartboard for Small Steps",
    template: "%s | Next Step Learning",
  },
  description:
    "Explore age-respectful lessons, worked examples, and practice for grades 7–12. Teachers can organize classes, assignments, and learning activity.",
  applicationName: "Next Step Learning",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Next Step Learning",
    title: "Next Step Learning | A Smartboard for Small Steps",
    description:
      "A welcoming learning studio for grades 7–12, with clear explanations and tools for educators.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Next Step Learning — a sketched classroom smartboard for curious minds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Step Learning",
    description: "Clear lessons. Small steps. Confident learning.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <header className="site-header">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">↗</span>
            <span>Next Step Learning</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/learn">Learning Library</Link>
            <Link href="/teacher">Teacher Dashboard</Link>
            <Link href="/signup">Create Account</Link>
            <Link href="/login">Sign In</Link>
          </nav>
          <div className="header-actions">
            <ThemeToggle />
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <span>Next Step Learning</span>
          <span>Curious minds. Small steps.</span>
          <Link href="/privacy">Privacy &amp; data use</Link>
        </footer>
        <UmamiAnalytics />
      </body>
    </html>
  );
}
