import type { App, AppVideo } from "./apps";
import { site } from "./site";

/** YouTube's own player, used as the canonical embed in structured data. */
export const youtubeEmbedUrl = (video: AppVideo) => `https://www.youtube.com/embed/${video.youtubeId}`;

/** The privacy-enhanced player the page loads: no YouTube cookies until the visitor presses play. */
export const youtubePlayerUrl = (video: AppVideo) => `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`;

export const youtubeWatchUrl = (video: AppVideo) => `https://www.youtube.com/watch?v=${video.youtubeId}`;

/** Self-hosted copy of the video's 1280×720 thumbnail, so it is indexed under mebs.app. */
export const videoThumbnail = (app: App) => `/images/apps/${app.slug}/${app.slug}-video-thumbnail.jpg`;

export const videoPagePath = (app: App) => `/apps/${app.slug}/video`;

/**
 * VideoObject for the watch page. Returns null until the upload date is known:
 * Google requires it, and a guessed date would be a false statement.
 */
export function videoSchema(app: App) {
  const video = app.video;
  if (!video?.uploadDate) return null;
  const page = `${site.url}${videoPagePath(app)}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${page}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${site.url}${videoThumbnail(app)}`, `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`],
    uploadDate: `${video.uploadDate}T00:00:00+00:00`,
    ...(video.duration ? { duration: video.duration } : {}),
    embedUrl: youtubeEmbedUrl(video),
    url: page,
    inLanguage: "en",
    isFamilyFriendly: true,
    about: { "@id": `${site.url}/apps/${app.slug}#app` },
    author: { "@id": `${site.url}/about#mohamed-bangura` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}
