import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { getBlogPosts } from "@/lib/blog";

// Only set lastModified for dated content changes. A rebuild is not a revision.
const pages: { path: string; lastModified?: string }[] = [
  {
    path: "",
  },
  {
    path: "/capabilities",
  },
  {
    path: "/capacity",
  },
  {
    path: "/compliance",
    lastModified: "2026-12-26",
  },
  {
    path: "/denim-jeans-private-label",
  },
  {
    path: "/factory",
  },
  {
    path: "/inquiry",
    lastModified: "2026-12-26",
  },
  {
    path: "/knit-garment-manufacturer",
  },
  {
    path: "/low-moq-clothing-manufacturer",
    lastModified: "2026-12-09",
  },
  {
    path: "/quality",
    lastModified: "2026-12-15",
  },
  {
    lastModified: "2026-12-16",
    path: "/usa-canada-apparel-sourcing",
  },
  {
    path: "/woven-apparel-manufacturer-usa",
    lastModified: "2026-12-15",
  },
  {
    path: "/wrap-bsci-compliant-factory",
  },
  {
    path: "/work-with-us",
  },
  {
    path: "/blog",
  },
];

const blogPages = getBlogPosts().map((post) => ({
  path: `/blog/${post.slug}`,
  lastModified: post.updatedAt >= post.publishedAt ? post.updatedAt : undefined,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [...pages, ...blogPages].map(({ path: pagePath, lastModified }) => ({
    url: new URL(pagePath || "/", siteUrl).toString(),
    lastModified,
    changeFrequency:
      pagePath === "" ? "weekly" : pagePath.startsWith("/blog") ? "weekly" : "monthly",
    priority: pagePath === "" ? 1 : 0.8,
  }));
}
