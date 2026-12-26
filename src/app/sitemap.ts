import type { MetadataRoute } from "next";
import { posts } from "@/data/journal";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/shop", ...products.map((p) => `/shop/${p.id}`), ...posts.map((p) => `/journal/${p.slug}`)].map((path) => ({
      url: `https://bhullea.com${path}`,
    })),
    {
      url: "https://bhullea.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://bhullea.com/the-house",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://bhullea.com/our-brands",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://bhullea.com/h2o",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://bhullea.com/philosophy",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://bhullea.com/journal",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://bhullea.com/contact",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
