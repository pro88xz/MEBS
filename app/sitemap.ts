import type { MetadataRoute } from "next";
import { liveApps } from "@/lib/apps";
import { guideImage, guides } from "@/lib/guides";
import { type LegalKind, legalSlugs } from "@/lib/legal";
import { founder, site } from "@/lib/site";

/** Last substantive update to the site's static pages. */
const SITE_UPDATED = new Date("2026-11-28T00:00:00.000Z");

const abs = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const icons = liveApps.map((app) => abs(app.icon!));
  const latestGuide = guides.reduce((latest, guide) => (guide.updatedAt > latest ? guide.updatedAt : latest), "2026-01-01");

  return [
    {
      url: site.url,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [...icons, abs(liveApps[0].heroShot!.src), abs(founder.photo)],
    },
    {
      url: abs("/about"),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [abs(founder.photo)],
    },
    {
      url: abs("/guides"),
      lastModified: new Date(`${latestGuide}T00:00:00.000Z`),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...liveApps.map((app) => ({
      url: abs(`/apps/${app.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: app.slug === "beampad" ? 1 : 0.9,
      images: [app.icon!, app.heroShot?.src, ...(app.shots ?? []).map((shot) => shot.src)]
        .filter((src): src is string => Boolean(src))
        .map(abs),
    })),
    ...guides.map((guide) => ({
      url: abs(`/guides/${guide.slug}`),
      lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: guide.app === "beampad" ? 0.85 : 0.7,
      images: [guideImage(guide).src, ...(guide.figures ?? []).slice(1).map((figure) => figure.src)].map(abs),
    })),
    { url: abs("/legal"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: abs("/image-use"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: abs("/privacy"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    ...liveApps.map((app) => ({
      url: abs(`/privacy/${app.slug}`),
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...(["terms", "refund", "delete"] as LegalKind[]).flatMap((kind) =>
      legalSlugs(kind)
        .filter((slug) => liveApps.some((app) => app.slug === slug))
        .map((slug) => ({
          url: abs(`/${kind}/${slug}`),
          lastModified: SITE_UPDATED,
          changeFrequency: "yearly" as const,
          priority: 0.3,
        })),
    ),
  ];
}
