import type { Shot as ShotData } from "@/lib/apps";

/** A screenshot in the standard frame, with an optional caption. */
export function Shot({
  shot,
  priority = false,
  caption = true,
  className = "",
  sizes = "(min-width: 1024px) 640px, 100vw",
  dark = false,
}: {
  shot: ShotData;
  priority?: boolean;
  caption?: boolean;
  className?: string;
  sizes?: string;
  dark?: boolean;
}) {
  return (
    <figure className={className}>
      <img
        src={shot.src}
        srcSet={shot.srcSmall ? `${shot.srcSmall} 960w, ${shot.src} ${shot.width}w` : undefined}
        sizes={shot.srcSmall ? sizes : undefined}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`h-auto w-full rounded-xl ${dark ? "ring-1 ring-white/10" : "ring-1 ring-black/[0.06]"}`}
      />
      {caption ? (
        <figcaption className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/55" : "text-muted"}`}>
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A horizontal, swipeable rail of screenshots: portrait by default, or landscape. */
export function ShotRail({ shots, dark = false, wide = false }: { shots: ShotData[]; dark?: boolean; wide?: boolean }) {
  return (
    <div className="rail -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:gap-5">
      {shots.map((shot) => (
        <Shot
          key={shot.src}
          shot={shot}
          dark={dark}
          sizes={wide ? "(min-width: 1024px) 560px, 86vw" : undefined}
          className={wide ? "w-[86%] shrink-0 sm:w-[62%] lg:w-[46%]" : "w-[62%] shrink-0 sm:w-[38%] md:w-[27%] lg:w-[22%]"}
        />
      ))}
    </div>
  );
}
