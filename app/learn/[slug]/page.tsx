import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonClient from "./LessonClient";
import { lessons } from "./lessons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(lessons).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessons[slug];
  if (!lesson) return { title: "Lesson not found", robots: { index: false, follow: false } };
  const description = `${lesson.goal} ${lesson.intro}`.slice(0, 155);
  return {
    title: lesson.title,
    description,
    openGraph: {
      title: `${lesson.title} | Next Step Learning`,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Next Step Learning sketched classroom smartboard" }],
    },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  if (!lessons[slug]) notFound();
  return <LessonClient slug={slug} />;
}
