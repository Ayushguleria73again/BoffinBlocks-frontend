import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://boffinblocks.com";

  // Define static routes
  const routes = [
    "",
    "/about",
    "/work",
    "/careers",
    "/blog",
    "/contact",
    "/features",
    "/api",
    "/security",
    "/updates",
    "/privacy",
    "/terms",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  return routes;
}
