import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";

const BASE = "https://contactexpo.net";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = [
    "",
    "/edition/2024",
    "/edition/2024/programme",
    "/edition/2024/speakers",
    "/edition/2023",
    "/edition/2023/recap",
    "/trophees",
    "/trophees/2023/laureats",
    "/trophees/candidater",
    "/sponsoriser/pourquoi",
    "/sponsoriser/formules",
    "/exposer/qui-expose",
    "/exposer/secteurs",
    "/visiter/badge",
    "/visiter/pass-vip",
    "/visiter/infos-pratiques",
    "/assises",
    "/after-work",
    "/tendances",
    "/articles",
    "/contact",
    "/carriere",
    "/mentions-legales",
    "/politique-confidentialite",
  ];

  return [
    ...staticPaths.map((p) => ({ url: `${BASE}${p}`, lastModified, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...ARTICLES.map((a) => ({
      url: `${BASE}/articles/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
