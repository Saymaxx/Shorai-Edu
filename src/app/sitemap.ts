import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.shorai.in";
  const routes = [
    "",
    "/about",
    "/ecosystem",
    "/future-skills",
    "/learning-journey",
    "/school-benefits",
    "/how-it-works",
    "/partnerships",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
