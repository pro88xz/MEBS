"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** A time in the visitor's own zone. Until the page is running it is given in UTC, and says so. */
export function LocalTime({ iso }: { iso: string }) {
  const text = useSyncExternalStore(
    never,
    () => new Date(iso).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZoneName: "short" }),
    () => `${new Date(iso).toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "UTC" })} UTC`,
  );
  return <time dateTime={iso}>{text}</time>;
}

const NOT_HERE = "#not-installed";

function onHash(changed: () => void) {
  window.addEventListener("hashchange", changed);
  return () => window.removeEventListener("hashchange", changed);
}

/**
 * Opens the app on Android. When it isn't installed, the browser comes back to this page with a mark in the address, and
 * the page says so instead of doing nothing.
 */
export function OpenInApp({ url, label }: { url: string; label: string }) {
  const android = useSyncExternalStore(never, () => /Android/i.test(navigator.userAgent), () => true);
  const missing = useSyncExternalStore(onHash, () => window.location.hash === NOT_HERE, () => false);
  if (!android) return <p className="live-link-note">Nalipo is an Android app. Open this link on an Android phone that has Nalipo.</p>;
  const intent = `intent://${url.replace(/^https?:\/\//, "")}#Intent;scheme=https;package=com.devbangs.orbit;S.browser_fallback_url=${encodeURIComponent(url + NOT_HERE)};end`;
  return (
    <>
      <a className="live-link-open" href={intent}>
        {label}
      </a>
      {missing ? (
        <p className="live-link-note" role="status">
          Nalipo isn’t on this phone. It is still being tested and isn’t open to everyone yet.
        </p>
      ) : null}
    </>
  );
}
