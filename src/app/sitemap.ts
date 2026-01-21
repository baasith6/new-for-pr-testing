import type { MetadataRoute } from "next";
import { sanityFetch } from "@/lib/sanityFetch";
import { pageSlugsQuery, postSlugsQuery } from "@/sanity/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/products`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/research`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const pages = (await sanityFetch<Array<{ slug: string }>>(pageSlugsQuery)) || [];
  const posts =
    (await sanityFetch<Array<{ slug: string; _updatedAt?: string }>>(postSlugsQuery)) || [];

  const pageRoutes: MetadataRoute.Sitemap = pages
    .map((p) => p.slug)
    .filter((slug) => !["about", "products", "research", "contact"].includes(slug))
    .map((slug) => ({
      url: `${baseUrl}/${slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: p._updatedAt ? new Date(p._updatedAt) : undefined,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...pageRoutes, ...postRoutes];
}


