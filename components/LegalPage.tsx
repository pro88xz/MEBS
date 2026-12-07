import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "./AppIcon";
import { BeamPadBand } from "./BeamPadBand";
import { LegalBody, LegalToc } from "./LegalBody";
import { PageHero } from "./PageHero";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Container } from "./ui";
import { appBySlug } from "@/lib/apps";
import { type LegalKind, legalDoc, legalLabels } from "@/lib/legal";
import type { PolicySection } from "@/lib/privacy";
import { site } from "@/lib/site";

const order: LegalKind[] = ["privacy", "terms", "refund", "delete"];

export function legalMetadata(kind: LegalKind, slug: string): Metadata {
  const doc = legalDoc(kind, slug);
  const app = appBySlug(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.lede,
    alternates: { canonical: `${site.url}/${kind}/${slug}` },
    // Documents for apps that are not public stay reachable for Google Play,
    // but are kept out of search results.
    robots: app?.status === "live" ? { index: true, follow: true } : { index: false, follow: true },
  };
}

/** Shared shell for every legal document: hero, contents, numbered body, related documents. */
export function LegalShell({
  kind,
  slug,
  title,
  lede,
  effective,
  sections,
}: {
  kind: LegalKind;
  slug: string;
  title: string;
  lede: string;
  effective: string;
  sections: PolicySection[];
}) {
  const app = appBySlug(slug);
  const live = app?.status === "live";
  const others = order.filter((k) => k !== kind && (legalDoc(k, slug) || (k === "privacy" && live)));

  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Legal", href: "/legal" },
          { name: title, href: `/${kind}/${slug}` },
        ]}
        eyebrow={`${legalLabels[kind]} · Effective ${effective}`}
        title={title}
        lede={lede}
      >
        {live && app ? (
          <Link href={`/apps/${app.slug}`} className="inline-flex items-center gap-3 text-sm font-semibold text-ink underline decoration-accent/40 underline-offset-4 hover:decoration-ink">
            <AppIcon app={app} size={36} />
            About {app.shortName}
          </Link>
        ) : null}
      </PageHero>

      <main className="bg-paper">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <article className="min-w-0 max-w-[72ch]">
            <LegalBody sections={sections} />
            <div className="mt-16 rounded-xl border border-line bg-canvas p-6 text-[0.9375rem] leading-relaxed text-muted">
              <p>
                {site.legalName}, {site.location}. Questions about this document:{" "}
                <a className="font-semibold text-brand-strong underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
              {others.length ? (
                <p className="mt-3">
                  Also for {app?.shortName ?? slug}:{" "}
                  {others.map((k, i) => (
                    <span key={k}>
                      {i > 0 ? " · " : null}
                      <Link href={`/${k}/${slug}`} className="font-semibold text-ink underline underline-offset-4">
                        {legalLabels[k]}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </article>
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <LegalToc sections={sections} />
            </div>
          </aside>
        </Container>
      </main>

      {live ? <BeamPadBand campaign={`legal_${kind}_${slug}`} /> : null}
      <SiteFooter />
    </>
  );
}

/** One hand-written document. */
export function LegalPage({ kind, slug }: { kind: LegalKind; slug: string }) {
  const doc = legalDoc(kind, slug);
  if (!doc) notFound();
  return <LegalShell kind={kind} slug={slug} title={doc.title} lede={doc.lede} effective={doc.effective} sections={doc.sections} />;
}
