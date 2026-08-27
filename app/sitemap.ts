import { MetadataRoute } from "next";
import { therapiesData } from "@/lib/therapiesData";
import { blogPosts } from "@/lib/blogData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cubbe.org";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/child-care",
    "/services/rehab-care",
    "/services/outreach",
    "/therapies",
    "/clinicians",
    "/gallery",
    "/videos",
    "/blog",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const therapyRoutes = therapiesData.map((therapy) => ({
    url: `${baseUrl}/therapies/${therapy.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...therapyRoutes, ...blogRoutes];
}
