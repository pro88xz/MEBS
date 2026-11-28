import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { guideBySlug, guides } from "@/lib/guides";
import { appBySlug, playUrl } from "@/lib/apps";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const url = `${site.url}/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url,
      publishedTime: new Date(guide.publishedAt).toISOString(),
      modifiedTime: new Date(guide.updatedAt).toISOString(),
      authors: ["https://mebs.app/about"],
      images: [{ url: "/mebs-og.png", width: 1200, height: 630, alt: guide.title }]
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: ["/mebs-og.png"] }
  };
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const url = `${site.url}/guides/${guide.slug}`;
  const appName = guide.app === "beampad" ? "BeamPad" : guide.app === "morpho" ? "Morpho" : guide.app === "search" ? "Search" : "Via";
  const relatedGuides = [
    ...guides.filter((item) => item.slug !== guide.slug && item.app === guide.app),
    ...guides.filter((item) => item.slug !== guide.slug && item.app !== guide.app)
  ].slice(0, 2);
  const authorUrl = `${site.url}/about`;
  const product = appBySlug(guide.app);
  const storeUrl = product?.packageId ? playUrl(product.packageId, `guide_${guide.slug.replaceAll("-", "_")}`) : null;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", name: "Mohamed Bangura", url: authorUrl },
    publisher: { "@type": "Organization", name: site.legalName, url: site.url }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: url }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SiteHeader />
      <PageHeader eyebrow={`MEBS guide · ${appName}`} title={guide.title} lede={guide.excerpt} />
      <main className="bg-paper text-ink">
        <article className="mx-auto max-w-4xl px-6 pb-24 pt-10 md:pt-16">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ink/15 pb-6 text-xs text-graphite">
            <span>{guide.readingMinutes} min read</span>
            <time dateTime={guide.publishedAt}>Published {new Date(guide.publishedAt).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
            <time dateTime={guide.updatedAt}>Updated {new Date(guide.updatedAt).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
            <span>By <Link href="/about" className="font-semibold underline underline-offset-2">Mohamed Bangura</Link></span>
          </div>
          <div className="prose-mebs mt-10 space-y-12">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-5 max-w-[72ch] text-base leading-8 text-ink/75">{paragraph}</p>)}
                {section.steps ? <ol className="mt-6 list-decimal space-y-3 pl-6 text-base leading-7 text-ink/75">{section.steps.map((step) => <li key={step} className="pl-2">{step}</li>)}</ol> : null}
                {section.bullets ? <ul className="mt-6 list-disc space-y-3 pl-6 text-base leading-7 text-ink/75">{section.bullets.map((bullet) => <li key={bullet} className="pl-2">{bullet}</li>)}</ul> : null}
              </section>
            ))}
          </div>
          {guide.references?.length ? (
            <section className="mt-14 border-t border-ink/15 pt-8" aria-labelledby="guide-references">
              <h2 id="guide-references" className="font-display text-xl font-bold">Official references</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                {guide.references.map((reference) => (
                  <li key={reference.url}>
                    <a href={reference.url} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4 hover:opacity-70">{reference.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <div className="mt-16 border-t border-ink/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite">Related product</p>
            <h2 className="mt-3 font-display text-2xl font-bold">{appName}</h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-graphite">Explore the product page for its features, requirements and official Google Play listing.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/apps/${guide.app}`} className="inline-flex rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold hover:bg-ink/5">View {appName}</Link>
              {storeUrl ? <a href={storeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:opacity-85">Get {appName} on Google Play</a> : null}
            </div>
          </div>
          <section className="mt-16 border-t border-ink/15 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite">More from MEBS</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {relatedGuides.map((item) => (
                <Link key={item.slug} href={`/guides/${item.slug}`} className="border-t border-ink/20 py-5">
                  <span className="font-semibold leading-snug hover:underline">{item.title}</span>
                  <p className="mt-2 text-sm leading-relaxed text-graphite">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
          <p className="mt-12 border-t border-ink/15 pt-6 text-sm text-graphite"><Link href="/guides" className="underline underline-offset-4">← All guides</Link></p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
