import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://beautytrendzunisexsalon.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/branches",
    "/privilege-club",
    "/offers",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/offers" || route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/branches" || route === "/contact" ? 0.9 : 0.8,
  }));
}
