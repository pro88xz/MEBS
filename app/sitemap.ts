import type { MetadataRoute } from "next";
import { detailedApps } from "@/lib/apps";
import { guides } from "@/lib/guides";
import { type LegalKind, legalSlugs } from "@/lib/legal";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/guides`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.4 },
    ...guides.map((guide) => ({
      url: `${site.url}/guides/${guide.slug}`,
      lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...detailedApps.map((app) => ({
      url: `${site.url}/apps/${app.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...detailedApps.map((app) => ({
      url: `${site.url}/privacy/${app.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...(["terms", "refund", "delete"] as LegalKind[]).flatMap((kind) =>
      legalSlugs(kind).map((slug) => ({
        url: `${site.url}/${kind}/${slug}`,
        changeFrequency: "yearly" as const,
        priority: 0.3,
      })),
    ),
  ];
}
