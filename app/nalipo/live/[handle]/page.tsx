import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalTime, OpenInApp } from "@/components/LiveLink";
import { LiveShell } from "@/components/LiveShell";
import { type LiveCard, liveCard } from "@/lib/live-card";
import { site } from "@/lib/site";

// Made for each request, because it says what is happening now. next.config.ts lets the CDN keep it for one minute.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ handle: string }> };

const address = (card: LiveCard) => `${site.url}/nalipo/live/${card.handle}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = await liveCard((await params).handle);
  // The page itself answers "not found". Doing it here too would show the studio's preview instead of the one in layout.tsx.
  if (!card) return {};
  const title = card.live
    ? card.live.title || `${card.name} is live`
    : card.next
      ? card.next.title || `${card.name} plans a live`
      : `${card.name} on Nalipo`;
  const description = card.live ? `${card.name} is live on Nalipo.` : card.next ? `${card.name} has a live planned on Nalipo.` : `${card.name} goes live on Nalipo.`;
  const image = card.live?.cover ?? card.avatar ?? "/images/apps/nalipo/nalipo-icon.png";
  return {
    title: { absolute: `${title} | Nalipo` },
    description,
    alternates: { canonical: address(card) },
    // Hosts share a link. They didn't ask to be found in a search engine.
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    referrer: "no-referrer",
    openGraph: { title, description, url: address(card), siteName: "Nalipo", type: "website", images: [{ url: image, alt: title }] },
    twitter: { card: card.live?.cover ? "summary_large_image" : "summary", title, description, images: [image] },
  };
}

export default async function LivePage({ params }: Props) {
  const card = await liveCard((await params).handle);
  if (!card) notFound();
  const { live, next } = card;
  const picture = live?.cover ?? card.avatar;
  return (
    <LiveShell>
      <div className={live?.cover ? "live-link-cover" : "live-link-photo"}>
        {/* The letter stands behind the picture, so a missing one never leaves a hole. */}
        <span aria-hidden="true">{Array.from(card.name)[0]?.toUpperCase()}</span>
        {picture ? <img src={picture} alt="" referrerPolicy="no-referrer" /> : null}
      </div>
      <div className="live-link-words">
        {live ? (
          <p className="live-link-state">
            <span className="live-link-badge">LIVE</span>
            {live.watching > 0 ? <span>{live.watching.toLocaleString("en")} watching</span> : null}
          </p>
        ) : next ? (
          <p className="live-link-state">Planned live</p>
        ) : null}
        <h1>{live ? live.title || `${card.name} is live` : next ? next.title || `${card.name} plans a live` : card.name}</h1>
        <p className="live-link-host">
          {live || next ? <strong>{card.name}</strong> : null} <span>@{card.handle}</span>
        </p>
        {live ? null : next ? (
          <p className="live-link-when">
            <LocalTime iso={next.startsAt} />
          </p>
        ) : (
          <p className="live-link-when">Not live right now. This link stays the same, so you can come back to it.</p>
        )}
        <OpenInApp url={address(card)} label={live ? "Watch in Nalipo" : "Open in Nalipo"} />
      </div>
    </LiveShell>
  );
}
