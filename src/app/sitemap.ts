import { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedArticles = getPublishedArticles();

  const blogEntries: MetadataRoute.Sitemap = publishedArticles.map(
    (article) => ({
      url: `https://alltradesteel.com/blog/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    {
      url: "https://alltradesteel.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://alltradesteel.com/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
