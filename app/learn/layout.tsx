import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Library",
  description: "Search supportive, step-by-step lessons in math, reading, writing, science, social studies, and learning strategies for grades 7–12.",
  openGraph: { title: "Learning Library | Next Step Learning", description: "Find a useful starting point and move one step at a time.", images: ["/opengraph-image"] },
};

export default function LearningLayout({ children }: { children: React.ReactNode }) {
  return children;
}
