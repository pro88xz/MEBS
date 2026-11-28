/**
 * The official "Get it on Google Play" badge, self-hosted so it never depends
 * on a third-party request. The artwork carries its own clear space (41px of
 * 250), so the negative margin lines the visible badge up with buttons beside
 * it without cropping Google's artwork.
 */
export function PlayBadge({
  href,
  appName,
  className = "",
}: {
  href: string;
  appName: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`-my-[11px] -ml-[11px] inline-block shrink-0 transition-opacity hover:opacity-90 ${className}`}
      aria-label={`Get ${appName} on Google Play`}
    >
      <img
        src="/images/badges/google-play-badge.png"
        alt={`Get ${appName} on Google Play`}
        width={646}
        height={250}
        className="h-[70px] w-auto"
        loading="lazy"
        decoding="async"
      />
    </a>
  );
}
