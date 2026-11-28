import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { AuthorByline } from "@/components/AuthorCard";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container, JsonLd } from "@/components/ui";
import { liveAppBySlug } from "@/lib/apps";
import { guides, readingMinutes } from "@/lib/guides";
import { founder, site } from "@/lib/site";

const title = "Guides: smart TV keyboards, PDFs, private browsing and offline media";
const description =
  "Step-by-step guides from the developer of BeamPad, Morpho, Search and Via: typing on smart TVs from your phone, Bluetooth keyboards, PDF tools, private browsing and offline media on Android.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${site.url}/guides` },
  openGraph: {
    title: "MEBS guides",
    description,
    url: `${site.url}/guides`,
    images: [{ url: "/images/og/mebs.png", width: 1200, height: 630, alt: "MEBS guides" }],
  },
};

const groups = [
  { app: "beampad", heading: "Smart TVs, keyboards and remotes", lede: "Typing on a TV from your phone, pairing Bluetooth keyboards by brand, and what to do when the remote is gone." },
  { app: "morpho", heading: "PDFs and files on Android", lede: "Compressing, merging and converting documents and photos on the phone, without uploading them." },
  { app: "search", heading: "Browsing on Android", lede: "Private browsing, offline reading and getting more from a mobile browser." },
  { app: "via", heading: "Offline music, video and audiobooks", lede: "Playing the media already on your phone, with resume points and sleep timers." },
] as const;

export default function GuidesIndex() {
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${site.url}/guides`,
    description,
    author: { "@id": `${site.url}/about#mohamed-bangura` },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site.url}/guides/${guide.slug}`,
        name: guide.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collection} />
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "Guides", href: "/guides" }]}
        eyebrow="MEBS guides"
        title="Practical answers, from the developer who built the app."
        lede="Clear, step-by-step guides for the problems BeamPad, Morpho, Search and Via solve — with the limits stated up front, so you know whether a method will work on your device before you start."
      >
        <AuthorByline>{founder.role} · {guides.length} guides</AuthorByline>
      </PageHero>

      <main className="bg-paper">
        <Container className="py-16 md:py-24">
          <nav aria-label="Guide topics" className="flex flex-wrap gap-2">
            {groups.map((group) => {
              const count = guides.filter((guide) => guide.app === group.app).length;
              return count ? (
                <a key={group.app} href={`#${group.app}`} className="chip border border-line bg-paper px-4 py-2 text-sm text-ink hover:border-brand/40 hover:text-brand-strong">
                  {group.heading} <span className="text-subtle">{count}</span>
                </a>
              ) : null;
            })}
          </nav>

          {groups.map((group) => {
            const items = guides.filter((guide) => guide.app === group.app);
            const app = liveAppBySlug(group.app);
            if (!items.length || !app) return null;
            return (
              <section key={group.app} id={group.app} aria-labelledby={`${group.app}-heading`} className="scroll-mt-24 pt-16 first-of-type:pt-12">
                <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-start gap-4">
                    <AppIcon app={app} size={48} />
                    <div>
                      <h2 id={`${group.app}-heading`} className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{group.heading}</h2>
                      <p className="mt-1 max-w-[60ch] text-muted">{group.lede}</p>
                    </div>
                  </div>
                  <Link href={`/apps/${app.slug}`} className="shrink-0 text-sm font-semibold text-brand-strong underline decoration-brand/30 underline-offset-4">
                    About {app.shortName}
                  </Link>
                </div>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((guide) => (
                    <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card card-hover group flex flex-col p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                        {app.shortName} · {readingMinutes(guide)} min read
                      </p>
                      <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em] group-hover:text-brand-strong">{guide.title}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{guide.excerpt}</p>
                      <span className="mt-auto pt-5 text-sm font-semibold text-ink">Read the guide →</span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </Container>
      </main>

      <BeamPadBand campaign="guides_index" />
      <SiteFooter />
    </>
  );
}
