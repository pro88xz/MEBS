import { cache } from "react";

/*
 * What the page behind a shared live link may show, asked from Nalipo's server (`live_card`).
 *
 * The server decides who has a page: only a host of 18 or over with an open account who is live, has a live planned
 * that is open to everyone, or has hosted one before. For anyone else it answers null, the same as for a name nobody
 * has, so the page never gives a reason.
 *
 * Everything in the answer was written by people. It is checked here, and React shows it as text.
 */
const API = (process.env.ORBIT_API_URL?.trim() || "https://yfdofrwksaimftitgzkb.supabase.co").replace(/\/$/, "");
// The key every copy of the Nalipo app carries. It identifies the project and opens nothing by itself.
const PUBLISHABLE_KEY = "sb_publishable_3ybPQc9t92-aZ62AX3x9FQ_keEme1TP";
const FILES = `${API}/storage/v1/object/public/profiles/`;

export type LiveCard = {
  handle: string;
  name: string;
  avatar: string | null;
  live: { title: string; cover: string | null; watching: number } | null;
  next: { title: string; startsAt: string } | null;
};

const HANDLE = /^[A-Za-z0-9._]{1,40}$/;
const COVER = /^[0-9a-f-]{36}\/live-[0-9a-f-]{36}\.jpg$/;

/** One line of plain words: no control characters, and none of the invisible ones that turn text around. */
function words(value: unknown, most: number): string {
  if (typeof value !== "string") return "";
  const line = value.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]+/g, " ").replace(/\s+/g, " ").trim();
  return Array.from(line).slice(0, most).join("");
}

const record = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;

export function readCard(answer: unknown): LiveCard | null {
  const card = record(answer);
  if (!card || typeof card.handle !== "string" || !HANDLE.test(card.handle)) return null;
  const live = record(card.live);
  const next = record(card.next);
  const starts = next && typeof next.starts_at === "string" ? new Date(next.starts_at) : null;
  return {
    handle: card.handle,
    name: words(card.name, 60) || card.handle,
    // Only pictures kept by Nalipo. Any other address could be used to follow whoever opens the link.
    avatar: typeof card.avatar === "string" && card.avatar.startsWith(FILES) && !card.avatar.includes("..") ? card.avatar : null,
    live: live && {
      title: words(live.title, 120),
      cover: typeof live.cover === "string" && COVER.test(live.cover) ? FILES + live.cover : null,
      watching: typeof live.watching === "number" && live.watching > 0 ? Math.floor(live.watching) : 0,
    },
    next: next && starts && !Number.isNaN(starts.getTime()) ? { title: words(next.title, 120), startsAt: starts.toISOString() } : null,
  };
}

/** Null when there is nobody to show. Throws when Nalipo can't be reached, which must never look like nobody. */
export const liveCard = cache(async (handle: string): Promise<LiveCard | null> => {
  if (!HANDLE.test(handle)) return null;
  const response = await fetch(`${API}/rest/v1/rpc/live_card`, {
    method: "POST",
    headers: { apikey: PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p_handle: handle }),
    // The minute this may be kept is set on the finished page, in next.config.ts. Next's own cache would hand out an
    // old answer once more after that, and yesterday's link would say "live now".
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`live_card answered ${response.status}`);
  return readCard(await response.json());
});
