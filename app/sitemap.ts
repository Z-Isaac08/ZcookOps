import { MetadataRoute } from "next";
import { getAllWriteups } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://znote.isaacncho.tech";

// Construit depuis content/index.json : uniquement ce qui est réellement publié
// (pas de catégorie vide, chapitres de dossiers inclus).
export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${SITE_URL}/${defaultLocale}`;
  const items = getAllWriteups(defaultLocale);
  const categories = [...new Set(items.map((item) => item.category))];

  const entries: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...categories.map((category) => ({
      url: `${base}/${category}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  for (const item of items) {
    entries.push({
      url: `${base}/${item.category}/${item.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
    if (item.isFolder) {
      for (const chapter of item.items) {
        entries.push({
          url: `${base}/${item.category}/${item.slug}/${chapter.slug}`,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}
