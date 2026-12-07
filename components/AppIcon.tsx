import type { App } from "@/lib/apps";

/** The app's Google Play icon, in the same squircle everywhere it appears. */
export function AppIcon({
  app,
  size = 56,
  className = "",
  priority = false,
}: {
  app: Pick<App, "icon" | "shortName">;
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  if (!app.icon) return null;
  const small = app.icon.replace(/\.png$/, "-256.webp");
  return (
    <img
      src={size <= 128 ? small : app.icon}
      alt={`${app.shortName} app icon`}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`shrink-0 rounded-[22%] shadow-[0_4px_14px_-8px_rgb(12_15_23_/_0.4)] ring-1 ring-black/[0.06] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
