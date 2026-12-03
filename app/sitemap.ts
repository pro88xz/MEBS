import type { MetadataRoute } from "next";
import { liveApps } from "@/lib/apps";
import { guides } from "@/lib/guides";
import { type LegalKind, legalSlugs } from "@/lib/legal";
import { SITE_UPDATED as SITE_UPDATED_ISO, founder, site } from "@/lib/site";
import { videoPagePath, videoThumbnail, youtubeEmbedUrl } from "@/lib/video";

const SITE_UPDATED = new Date(SITE_UPDATED_ISO);

const abs = (path: string) => `${site.url}${path}`;

/** ISO 8601 duration (PT1M5S) to whole seconds, as video sitemaps expect. */
const isoSeconds = (iso: string) => {
  const [, h = "0", m = "0", sec = "0"] = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso) ?? [];
  return Number(h) * 3600 + Number(m) * 60 + Number(sec);
};

/** Next.js writes sitemap text as-is, so escape it for XML. */
const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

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
    ...liveApps
      .filter((app) => app.video)
      .map((app) => {
        const video = app.video!;
        return {
          url: abs(videoPagePath(app)),
          lastModified: SITE_UPDATED,
          changeFrequency: "monthly" as const,
          priority: 0.8,
          images: [abs(videoThumbnail(app))],
          // A video entry needs the publication date; until it is known the page is listed without one.
          ...(video.uploadDate
            ? {
                videos: [
                  {
                    title: xml(video.title),
                    description: xml(video.description),
                    thumbnail_loc: abs(videoThumbnail(app)),
                    player_loc: youtubeEmbedUrl(video),
                    publication_date: `${video.uploadDate}T00:00:00+00:00`,
                    ...(video.duration ? { duration: isoSeconds(video.duration) } : {}),
                    family_friendly: "yes" as const,
                  },
                ],
              }
            : {}),
        };
      }),
    ...guides.map((guide) => ({
      url: abs(`/guides/${guide.slug}`),
      lastModified: new Date(`${guide.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: guide.app === "beampad" ? 0.85 : 0.7,
      images: (guide.figures ?? []).map((figure) => abs(figure.src)),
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
