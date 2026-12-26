import type { MetadataRoute } from "next";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/content/blog";

const PRIORITY: Partial<Record<keyof typeof routes, number>> = { home: 1, blog: 0.7, privacidade: 0.3 };
const FREQUENCY: Partial<Record<keyof typeof routes, MetadataRoute.Sitemap[number]["changeFrequency"]>> = {
  blog: "weekly",
  privacidade: "yearly",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = Object.entries(routes).map(([key, path]) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: FREQUENCY[key as keyof typeof routes] ?? "monthly",
    priority: PRIORITY[key as keyof typeof routes] ?? 0.9,
  }));
  const posts: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.url}${blogPostPath(post.slug)}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...posts];
}
