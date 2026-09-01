import { MetadataRoute } from "next";
import { getDb } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rakibulhasanshuvo.me";

  let projects: any[] = [];
  let blogs: any[] = [];
  try {
    const db = getDb();
    projects = db.projects || [];
    blogs = db.blogs || [];
  } catch {
    projects = [];
    blogs = [];
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => p.published !== false)
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug || p.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((b) => b.published !== false)
    .map((b) => ({
      url: `${baseUrl}/blogs/${b.slug || b.id}`,
      lastModified: new Date(b.publishedAt || Date.now()),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
