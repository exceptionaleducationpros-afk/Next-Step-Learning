import type { MetadataRoute } from "next";

const slugs = [
  "solving-two-step-equations", "arithmetic-sequences", "finding-the-main-idea",
  "main-idea", "building-a-clear-paragraph", "paragraph-writing",
  "understanding-food-chains", "cell-organelles", "cause-and-effect", "study-strategies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.DEPLOY_PRIME_URL || process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || "https://nextsteps-learning.netlify.app").replace(/\/+$/, "");
  const main = [
    { url: base, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/student`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${base}/learn`, changeFrequency: "weekly" as const, priority: 0.9 },
  ];
  return [
    ...main,
    ...slugs.map((slug) => ({ url: `${base}/learn/${slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
