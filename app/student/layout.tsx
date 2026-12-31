import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Dashboard & Diagnostic",
  description: "Take a short subject diagnostic, find your current practice starting point, and get recommended lessons for your next learning steps.",
  openGraph: {
    title: "Student Dashboard | Next Step Learning",
    description: "A short self-check with personal practice recommendations.",
    images: ["/opengraph-image"],
  },
};

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
