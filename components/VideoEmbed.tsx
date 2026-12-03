import type { AppVideo } from "@/lib/apps";
import { youtubePlayerUrl } from "@/lib/video";

/**
 * A YouTube video in the standard 16:9 frame. The iframe is in the HTML, so
 * Google can find the video; the privacy-enhanced player sets no YouTube
 * cookies until the visitor presses play.
 */
export function VideoEmbed({
  video,
  poster,
  priority = false,
  dark = false,
}: {
  video: AppVideo;
  /** The video's thumbnail, shown behind the player until it loads. */
  poster?: string;
  priority?: boolean;
  dark?: boolean;
}) {
  return (
    <div
      className={`aspect-video w-full overflow-hidden rounded-2xl bg-ink bg-cover bg-center ${dark ? "ring-1 ring-white/10" : "ring-1 ring-black/5"}`}
      style={poster ? { backgroundImage: `url(${poster})` } : undefined}
    >
      <iframe
        src={youtubePlayerUrl(video)}
        title={video.title}
        width={1280}
        height={720}
        loading={priority ? "eager" : "lazy"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}
