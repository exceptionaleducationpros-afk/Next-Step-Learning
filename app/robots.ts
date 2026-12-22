import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isPreview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== "production");
  const base = process.env.DEPLOY_PRIME_URL || process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || "https://nextsteps-learning.netlify.app";
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" }, host: base };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/teacher", "/account", "/login", "/signup", "/auth"] }, sitemap: `${base.replace(/\/+$/, "")}/sitemap.xml`, host: base };
}
