"use client";

import { useState } from "react";
import type { Video } from "@/lib/apps";

/**
 * A YouTube video that is only a local picture until the visitor presses play.
 * Nothing is requested from YouTube before that, so the page stays fast and
 * sets no third-party cookies on load. The player then comes from
 * youtube-nocookie.com.
 */
export function VideoPlayer({ video, priority = false }: { video: Video; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#070a14] ring-1 ring-white/10">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Play video: ${video.title}`}
        >
          <img
            src={video.poster}
            alt=""
            width={1280}
            height={720}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-semibold text-ink shadow-lg transition-transform group-hover:scale-[1.03] sm:bottom-6 sm:left-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white" aria-hidden="true">
              <svg viewBox="0 0 16 16" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            </span>
            Play · {formatDuration(video.duration)}
          </span>
        </button>
      )}
      <noscript>
        <a href={watchUrl} className="absolute inset-0 flex items-end p-6 text-sm font-semibold text-white underline">
          Watch on YouTube
        </a>
      </noscript>
    </div>
  );
}

/** PT1M18S → 1:18 */
function formatDuration(iso: string) {
  const match = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  if (!match) return "";
  const minutes = Number(match[1] ?? 0);
  const seconds = Number(match[2] ?? 0);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
