import type { MetadataRoute } from "next";
import { getAllBlogs, getProjects } from "@/lib/content";
import { SITE_URL } from "@/data/portfolio";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/projects",
    "/startups",
    "/experience",
    "/blogs",
    "/bookshelf",
    "/records",
    "/newsletter",
    "/contact",
    "/contributions",
    "/certifications",
  ];

  const [posts, projects] = await Promise.all([getAllBlogs(), getProjects()]);
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: route === "" || route === "/blogs" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/blogs" || route === "/projects" ? 0.9 : 0.7,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects#${project.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
