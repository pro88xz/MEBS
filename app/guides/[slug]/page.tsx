import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppIcon";
import { AuthorByline, AuthorCard } from "@/components/AuthorCard";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { PlayBadge } from "@/components/PlayBadge";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container, ImageLicenses, JsonLd } from "@/components/ui";
import { liveAppBySlug, playUrl } from "@/lib/apps";
import { type GuideSection, guideBySlug, guideImage, guides, readingMinutes, sectionId } from "@/lib/guides";
import { founder, imageObject, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const url = `${site.url}/guides/${guide.slug}`;
  const image = guideImage(guide);
  return {
    title: guide.seoTitle ?? guide.title,
    description: guide.description,
    alternates: { canonical: url },
    authors: [{ name: founder.name, url: founder.profileUrl }],
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url,
      publishedTime: `${guide.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${guide.updatedAt}T00:00:00.000Z`,
      authors: [founder.profileUrl],
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [image.src] },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00.000Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const isFaq = (section: GuideSection) => /frequently asked questions/i.test(section.heading);

/** FAQ bullets are written "Question? Answer." — split on the first question mark. */
const splitFaq = (text: string) => {
  const index = text.indexOf("? ");
  return index === -1 ? { q: text, a: "" } : { q: text.slice(0, index + 1), a: text.slice(index + 2) };
};

function SectionBody({ section }: { section: GuideSection }) {
  if (isFaq(section) && section.bullets) {
    return (
      <div className="not-prose mt-6 divide-y divide-line rounded-xl border border-line">
        {section.bullets.map((item) => {
          const { q, a } = splitFaq(item);
          return (
            <details key={q} className="group px-5 py-4 md:px-6" open>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold leading-snug text-ink">
                <h3 className="text-[1.0625rem]">{q}</h3>
                <span aria-hidden="true" className="mt-0.5 text-lg text-subtle transition-transform group-open:rotate-45">+</span>
              </summary>
              {a ? <p className="mt-2 leading-relaxed text-ink-soft">{a}</p> : null}
            </details>
          );
        })}
      </div>
    );
  }
  return (
    <>
      {section.paragraphs?.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
      {section.steps ? (
        <ol className="not-prose mt-6 space-y-4">
          {section.steps.map((step, index) => (
            <li key={step.slice(0, 48)} className="flex gap-4">
              <span className="mt-[0.2rem] w-7 shrink-0 font-mono text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="leading-relaxed text-ink-soft">{step}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {section.bullets ? (
        <ul>
          {section.bullets.map((bullet) => <li key={bullet.slice(0, 48)}>{bullet}</li>)}
        </ul>
      ) : null}
      {section.note ? (
        <p className="not-prose mt-6 border-l-2 border-accent bg-canvas py-4 pl-5 pr-5 text-[0.9375rem] leading-relaxed text-ink-soft">
          {section.note}
        </p>
      ) : null}
    </>
  );
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const url = `${site.url}/guides/${guide.slug}`;
  const app = liveAppBySlug(guide.app);
  const appName = app?.shortName ?? guide.app;
  const campaign = `guide_${guide.slug.replaceAll("-", "_")}`;
  const storeUrl = app?.packageId ? playUrl(app.packageId, campaign, "guide") : null;
  const image = guideImage(guide);
  const pinned = (guide.related ?? []).map((slug) => guideBySlug(slug)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const related = [
    ...pinned,
    ...guides.filter((item) => item.slug !== guide.slug && item.app === guide.app),
    ...guides.filter((item) => item.slug !== guide.slug && item.app !== guide.app),
  ]
    .filter((item, index, all) => all.findIndex((other) => other.slug === item.slug) === index)
    .slice(0, 3);
  const ctaAfter = Math.min(2, guide.sections.length - 1);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.description,
    image: [imageObject(image.src, image.alt), ...(guide.figures ?? []).map((figure) => imageObject(figure.src, figure.alt))],
    datePublished: `${guide.publishedAt}T00:00:00Z`,
    dateModified: `${guide.updatedAt}T00:00:00Z`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", "@id": `${site.url}/about#mohamed-bangura`, name: founder.name, url: founder.profileUrl },
    publisher: { "@id": `${site.url}/#organization` },
    isPartOf: { "@id": `${site.url}/#website` },
    inLanguage: "en",
    ...(app
      ? {
          about: {
            "@type": "SoftwareApplication",
            name: app.name,
            operatingSystem: "Android",
            applicationCategory: app.category,
            url: `${site.url}/apps/${app.slug}`,
          },
        }
      : {}),
  };

  const appCta = app && storeUrl ? (
    <aside aria-label={`Get ${appName}`} className="not-prose my-10 flex flex-col gap-5 rounded-xl border border-line bg-canvas p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <div className="flex items-center gap-4">
        <AppIcon app={app} size={52} />
        <div>
          <p className="font-semibold leading-snug text-ink">{app.name}</p>
          <p className="text-sm text-muted">{app.playShortDescription}</p>
        </div>
      </div>
      <PlayBadge href={storeUrl} appName={appName} />
    </aside>
  ) : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      <ImageLicenses
        images={[
          ...(guide.figures ?? []).map((figure) => ({ src: figure.src, caption: figure.alt })),
          ...(app?.icon ? [{ src: app.icon.replace(/\.png$/, "-256.webp"), caption: `${app.shortName} app icon` }] : []),
        ]}
      />
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Guides", href: "/guides" },
          { name: guide.title, href: `/guides/${guide.slug}` },
        ]}
        eyebrow={`${appName} guide`}
        title={guide.title}
        lede={guide.excerpt}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <AuthorByline>
            Updated <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time> · {readingMinutes(guide)} min read
          </AuthorByline>
        </div>
      </PageHero>

      <main className="bg-paper">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <article className="prose-mebs min-w-0 max-w-[70ch]">
            {guide.keyPoints?.length ? (
              <div className="not-prose mb-10 rounded-xl border border-line bg-canvas p-6 md:p-7">
                <p className="eyebrow">The short answer</p>
                <ul className="mt-3 space-y-2.5 text-[1.0625rem] leading-relaxed text-ink">
                  {guide.keyPoints.map((point) => (
                    <li key={point.slice(0, 40)} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.8rem] h-px w-3 shrink-0 bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {guide.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={sectionId(section.heading)}>
                <h2 id={sectionId(section.heading)} className={index === 0 && !guide.keyPoints?.length ? "!mt-0" : ""}>
                  {section.heading}
                </h2>
                <SectionBody section={section} />
                {guide.figures
                  ?.filter((figure) => figure.after === index)
                  .map((figure) => (
                    <figure key={figure.src} className={`not-prose my-10 ${figure.height > figure.width ? "mx-auto max-w-[300px]" : ""}`}>
                      <img
                        src={figure.src}
                        alt={figure.alt}
                        width={figure.width}
                        height={figure.height}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-xl ring-1 ring-black/5"
                      />
                      <figcaption className="mt-3 text-sm leading-relaxed text-muted">{figure.caption}</figcaption>
                    </figure>
                  ))}
                {index === ctaAfter ? appCta : null}
              </section>
            ))}

            {guide.testedOn?.length ? (
              <section aria-labelledby="tested-devices">
                <h2 id="tested-devices">Tested devices</h2>
                <p>Devices the author has tested this method on, with the date of the test.</p>
                <div className="not-prose mt-6 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
                    <thead className="bg-canvas text-xs uppercase tracking-[0.1em] text-subtle">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Device</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Result</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Tested</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {guide.testedOn.map((row) => (
                        <tr key={row.device + row.date}>
                          <th scope="row" className="px-5 py-4 font-semibold">
                            {row.device}
                            {row.software ? <span className="block text-sm font-normal text-muted">{row.software}</span> : null}
                          </th>
                          <td className="px-5 py-4">
                            <span className={`status ${row.result === "Works" ? "status-ok" : row.result === "Partly" ? "status-warn" : "status-no"}`}>{row.result}</span>
                          </td>
                          <td className="px-5 py-4 text-muted"><time dateTime={row.date}>{formatDate(row.date)}</time></td>
                          <td className="px-5 py-4 text-muted">{row.notes ?? ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {guide.references?.length ? (
              <section aria-labelledby="sources">
                <h2 id="sources">Sources</h2>
                <p>Manufacturer documentation this guide relies on for device-specific behaviour:</p>
                <ul>
                  {guide.references.map((reference) => (
                    <li key={reference.url}>
                      <a href={reference.url} target="_blank" rel="noopener">
                        {reference.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="not-prose mt-14 space-y-10">
              {appCta}
              <AuthorCard />
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <nav aria-label="On this page" className="card p-5">
                <p className="meta uppercase">On this page</p>
                <ol className="mt-3 space-y-2 text-sm">
                  {guide.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${sectionId(section.heading)}`} className="leading-snug text-muted hover:text-ink">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              {app && storeUrl ? (
                <div className="card p-5">
                  <div className="flex items-center gap-3">
                    <AppIcon app={app} size={44} />
                    <div>
                      <p className="text-sm font-semibold leading-snug">{app.shortName}</p>
                      <p className="text-xs text-muted">Free on Google Play</p>
                    </div>
                  </div>
                  <a href={storeUrl} target="_blank" rel="noopener" className="btn btn-primary btn-sm mt-4 w-full">
                    Install {app.shortName}
                  </a>
                  <Link href={`/apps/${app.slug}`} className="mt-3 block text-center text-xs font-semibold text-muted hover:text-ink">
                    What {app.shortName} does →
                  </Link>
                </div>
              ) : null}
            </div>
          </aside>
        </Container>

        <section aria-labelledby="related-guides" className="border-t border-line bg-canvas py-16 md:py-20">
          <Container>
            <h2 id="related-guides" className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">Related guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/guides/${item.slug}`} className="card card-hover group flex flex-col p-6">
                  <p className="meta">
                    {liveAppBySlug(item.app)?.shortName} · {readingMinutes(item)} min read
                  </p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.01em] group-hover:text-brand-strong">{item.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <BeamPadBand campaign={campaign} />
      <SiteFooter />
    </>
  );
}
