import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppIcon";
import { AuthorByline } from "@/components/AuthorCard";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { PlayBadge } from "@/components/PlayBadge";
import { Shot, ShotRail } from "@/components/Shot";
import { VideoPlayer } from "@/components/VideoPlayer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Check, Container, ImageLicenses, JsonLd, SectionHeading } from "@/components/ui";
import { type App, type Video, listingUrl, liveAppBySlug, liveApps, playUrl } from "@/lib/apps";
import { guides, readingMinutes } from "@/lib/guides";
import { type LegalKind, legalDoc, legalLabels } from "@/lib/legal";
import { imageObject, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return liveApps.map((app) => ({ slug: app.slug }));
}

const schemaCategory: Record<string, string> = {
  beampad: "UtilitiesApplication",
  morpho: "BusinessApplication",
  search: "BrowserApplication",
  via: "MultimediaApplication",
};

const seoTitles: Record<string, string> = {
  beampad: "BeamPad: Use Your Phone as a TV Keyboard and Mouse",
  morpho: "Morpho App: PDF Compressor, Scanner and Converter for Android",
  search: "Search: Private Web Browser with Ad Blocker for Android",
  via: "Via: Offline Music and Video Player for Android",
};

const steps: Record<string, { title: string; description: string }[]> = {
  beampad: [
    { title: "Install BeamPad on your phone", description: "Open BeamPad on your Android phone and turn on Bluetooth. Nothing is installed on the TV." },
    { title: "Pair from the TV's Bluetooth menu", description: "Open the TV's Bluetooth, accessories or input-device menu once with its remote, then choose your phone from the list." },
    { title: "Type, point and control", description: "Use your phone's own keyboard to type, the trackpad to point and click, and the remote buttons to navigate." },
  ],
  morpho: [
    { title: "Pick a file or describe the job", description: "Choose a PDF, image, audio or video file — or type what you need, such as “this PDF is too big”." },
    { title: "Run the tool", description: "Offline tools run on the phone. The few online tools say so before you pick a file." },
    { title: "Save or chain the next step", description: "Save the result, share it, or pass it straight into the next tool: merge, then compress, then protect." },
  ],
  search: [
    { title: "Browse with ads blocked", description: "Ads, trackers and pop-ups are blocked from the first page, with no extension to install." },
    { title: "Go private when you need to", description: "Open a Night Owl tab: no history, cookies or form data saved, and lockable with your fingerprint." },
    { title: "Save it for later", description: "Keep pages offline with their pictures, have them read aloud, or download the files on them." },
  ],
  via: [
    { title: "Open your library", description: "Via finds the music, videos, podcasts and audiobooks already stored on your phone." },
    { title: "Play your way", description: "Tune the 10-band equalizer, set the speed, follow synced lyrics or set a sleep timer." },
    { title: "Pick up where you stopped", description: "Every file remembers its position, so long audiobooks and films resume exactly." },
  ],
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const app = liveAppBySlug(slug);
  if (!app) return {};
  const url = `${site.url}/apps/${app.slug}`;
  const image = { src: `/images/og/${app.slug}.png`, width: 1200, height: 630, alt: `${app.name} — ${app.playShortDescription}` };
  return {
    title: { absolute: seoTitles[app.slug] ?? app.name },
    description: app.summary,
    alternates: { canonical: url },
    openGraph: {
      title: seoTitles[app.slug] ?? app.name,
      description: app.summary,
      url,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: app.name, description: app.summary, images: [image.src] },
  };
}

function appSchema(app: App) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${site.url}/apps/${app.slug}#app`,
    name: app.name,
    alternateName: app.shortName,
    description: app.summary,
    url: `${site.url}/apps/${app.slug}`,
    image: imageObject(app.icon!, `${app.shortName} app icon`),
    screenshot: [app.heroShot, ...(app.shots ?? [])]
      .filter(Boolean)
      .map((shot) => imageObject(shot!.src, shot!.alt)),
    operatingSystem: "Android",
    applicationCategory: schemaCategory[app.slug] ?? "UtilitiesApplication",
    applicationSubCategory: app.category,
    installUrl: listingUrl(app.packageId!),
    sameAs: [listingUrl(app.packageId!)],
    ...(app.languages ? { inLanguage: app.languages.replace(/ and /g, ", ").split(", ") } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    author: { "@id": `${site.url}/about#mohamed-bangura` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

function videoSchema(video: Video, pageUrl: string) {
  if (!video.uploadDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${site.url}${video.poster}`],
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: pageUrl,
  };
}

export default async function AppPage({ params }: Params) {
  const { slug } = await params;
  const app = liveAppBySlug(slug);
  if (!app || !app.packageId) notFound();

  const href = playUrl(app.packageId, `app_${app.slug}`, "app_page");
  const appSteps = steps[app.slug] ?? [];
  const relatedGuides = guides.filter((guide) => guide.app === app.slug);
  const otherApps = liveApps.filter((item) => item.slug !== app.slug);
  const legal = (["privacy", "terms", "refund", "delete"] as LegalKind[]).filter((kind) => kind === "privacy" || legalDoc(kind, app.slug));

  return (
    <>
      <JsonLd data={appSchema(app)} />
      {app.video && videoSchema(app.video, `${site.url}/apps/${app.slug}`) ? <JsonLd data={videoSchema(app.video, `${site.url}/apps/${app.slug}`)} /> : null}
      <ImageLicenses
        images={[
          ...(app.heroShot ? [{ src: app.heroShot.src, caption: app.heroShot.alt }, ...(app.heroShot.srcSmall ? [{ src: app.heroShot.srcSmall, caption: app.heroShot.alt }] : [])] : []),
          ...(app.wideShots ?? []).map((shot) => ({ src: shot.src, caption: shot.alt })),
          ...(app.video ? [{ src: app.video.poster, caption: app.video.title }] : []),
          ...liveApps.map((item) => ({ src: item.icon!.replace(/\.png$/, "-256.webp"), caption: `${item.shortName} app icon` })),
        ]}
      />
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Apps", href: "/#apps" },
          { name: app.shortName, href: `/apps/${app.slug}` },
        ]}
        eyebrow={`${app.category} · Free on Google Play`}
        title={app.name}
        lede={app.tagline}
        aside={
          app.heroShot ? (
            <Shot shot={app.heroShot} priority caption={false} sizes="(min-width: 1024px) 540px, 100vw" />
          ) : app.shots?.[0] ? (
            <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
              <Shot shot={app.shots[0]} priority caption={false} />
              <Shot shot={app.shots[1] ?? app.shots[0]} caption={false} className="mt-10" />
            </div>
          ) : null
        }
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <AppIcon app={app} size={52} priority />
          <PlayBadge href={href} appName={app.shortName} />
          <a href={app.video ? "#video" : app.compatibilityTable ? "#compatibility" : "#how-it-works"} className="text-sm font-semibold text-ink underline decoration-accent/40 underline-offset-4 hover:decoration-ink">
            {app.video ? "Watch the 1-minute tour" : app.compatibilityTable ? "Check your TV" : "How it works"}
          </a>
        </div>
        {app.pricing ? <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-muted">{app.pricing}</p> : null}
      </PageHero>

      <main className="bg-paper">
        {/* Overview */}
        <section aria-labelledby="overview" className="py-16 md:py-24">
          <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
            <div>
              <SectionHeading id="overview" eyebrow="Overview" title={`What ${app.shortName} does`} />
              <div className="prose-mebs mt-2 max-w-[66ch]">
                {app.body.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
              </div>
            </div>
            <div className="card self-start p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">At a glance</p>
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-ink-soft">
                {app.highlights.map((item) => <Check key={item}>{item}</Check>)}
              </ul>
              <div className="mt-7 border-t border-line pt-6">
                <a href={href} target="_blank" rel="noopener" className="btn btn-primary w-full">
                  Install {app.shortName} from Google Play
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* Video */}
        {app.video ? (
          <section id="video" aria-labelledby="video-heading" className="hero-backdrop scroll-mt-16 py-16 text-paper md:py-24">
            <Container>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-end lg:gap-14">
                <div>
                  <SectionHeading id="video-heading" dark eyebrow="Watch" title={`${app.shortName} in a minute`} lede={app.video.description} />
                  <p className="meta mt-6 !text-white/45">
                    Plays from YouTube when you press play. Nothing loads from YouTube before that.
                  </p>
                </div>
                <VideoPlayer video={app.video} />
              </div>
            </Container>
          </section>
        ) : null}

        {/* Screenshots */}
        {app.shots?.length ? (
          <section aria-labelledby="screenshots" className={`py-16 md:py-24 ${app.video ? "bg-paper" : "bg-canvas"}`}>
            <Container>
              <SectionHeading id="screenshots" eyebrow="Screenshots" title={`Inside ${app.shortName}`} />
              <div className="mt-10">
                <ShotRail shots={app.shots} />
              </div>
              {app.wideShots?.length ? (
                <>
                  <div className="mt-16 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <h3 className="text-xl font-semibold tracking-[-0.015em]">On a tablet</h3>
                    <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">The same app spreads out: controls on one side, the trackpad on the other.</p>
                  </div>
                  <div className="mt-6">
                    <ShotRail shots={app.wideShots} wide />
                  </div>
                </>
              ) : null}
            </Container>
          </section>
        ) : null}

        {/* How it works */}
        {appSteps.length ? (
          <section aria-labelledby="how-it-works" className="scroll-mt-20 py-16 md:py-24">
            <Container>
              <SectionHeading id="how-it-works" eyebrow="How it works" title={`${app.shortName} in three steps`} />
              <ol className="mt-10 grid gap-5 md:grid-cols-3">
                {appSteps.map((step, index) => (
                  <li key={step.title} className="card p-6 md:p-7">
                    <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.description}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
        ) : null}

        {/* Use cases */}
        {app.useCases?.length ? (
          <section aria-labelledby="use-cases" className="bg-canvas py-16 md:py-24">
            <Container>
              <SectionHeading id="use-cases" eyebrow="Use cases" title={`What people use ${app.shortName} for`} />
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {app.useCases.map((useCase) => {
                  const guide = useCase.guide ? guides.find((item) => item.slug === useCase.guide) : undefined;
                  return (
                    <div key={useCase.title} className="card flex flex-col p-6">
                      <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em]">{useCase.title}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{useCase.text}</p>
                      {guide ? (
                        <Link href={`/guides/${guide.slug}`} className="mt-auto pt-5 text-sm font-semibold text-brand-strong hover:underline">
                          Read the guide →
                        </Link>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Compatibility */}
        {app.compatibilityTable?.length ? (
          <section id="compatibility" aria-labelledby="compatibility-heading" className="scroll-mt-20 py-16 md:py-24">
            <Container>
              <SectionHeading
                id="compatibility-heading"
                eyebrow="Compatibility"
                title={`Which TVs and devices work with ${app.shortName}`}
                lede={
                  <>
                    The device you connect to must accept a standard Bluetooth keyboard. Here is where each platform stands, and where its pairing
                    menu lives. Sony, TCL, Hisense or Philips?{" "}
                    <Link href="/guides/connect-bluetooth-keyboard-to-tv" className="font-semibold text-ink underline decoration-accent/40 underline-offset-4">
                      Pairing steps by brand
                    </Link>
                    .
                  </>
                }
              />
              <div className="mt-10 overflow-hidden rounded-xl border border-line">
                <table className="w-full border-collapse text-left text-[0.9375rem]">
                  <caption className="sr-only">{app.shortName} compatibility by platform</caption>
                  <thead className="hidden bg-canvas text-xs uppercase tracking-[0.1em] text-subtle md:table-header-group">
                    <tr>
                      <th scope="col" className="px-6 py-4 font-semibold">Platform</th>
                      <th scope="col" className="px-6 py-4 font-semibold">Status</th>
                      <th scope="col" className="px-6 py-4 font-semibold">Where to pair</th>
                      <th scope="col" className="px-6 py-4 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {app.compatibilityTable.map((row) => {
                      const guide = row.guide ? guides.find((item) => item.slug === row.guide) : undefined;
                      const chip =
                        row.status === "works"
                          ? { label: "Works", className: "status-ok" }
                          : row.status === "limited"
                            ? { label: "Depends on model", className: "status-warn" }
                            : { label: "Not supported", className: "status-no" };
                      return (
                        <tr key={row.platform} className="grid gap-2 px-5 py-5 align-top md:table-row md:p-0">
                          <th scope="row" className="font-semibold md:px-6 md:py-5">
                            {row.platform}
                            <span className="mt-1 block text-sm font-normal text-muted">{row.examples}</span>
                          </th>
                          <td className="md:px-6 md:py-5">
                            <span className={`status ${chip.className}`}>{chip.label}</span>
                          </td>
                          <td className="text-sm leading-relaxed text-ink-soft md:px-6 md:py-5">{row.path ?? "—"}</td>
                          <td className="text-sm leading-relaxed text-muted md:px-6 md:py-5">
                            {row.note}
                            {guide ? (
                              <Link href={`/guides/${guide.slug}`} className="mt-2 block font-semibold text-brand-strong hover:underline">
                                Step-by-step guide →
                              </Link>
                            ) : null}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Container>
          </section>
        ) : null}

        {/* Developer explainer */}
        {app.explainer ? (
          <section aria-labelledby="explainer" className="hero-backdrop py-16 text-paper md:py-24">
            <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
              <div>
                <p className="eyebrow eyebrow-dark">From the developer</p>
                <h2 id="explainer" className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] md:text-[2.5rem]">{app.explainer.heading}</h2>
                <div className="mt-8">
                  <AuthorByline dark>{app.shortName} developer</AuthorByline>
                </div>
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-white/75">
                {app.explainer.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Comparison */}
        {app.comparison ? (
          <section aria-labelledby="comparison" className="py-16 md:py-24">
            <Container>
              <SectionHeading id="comparison" eyebrow="Compare" title={`${app.shortName} and the other ways to type on a TV`} />
              <div className="mt-10 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[720px] border-collapse text-left text-[0.9375rem]">
                  <thead className="bg-canvas">
                    <tr>
                      <th scope="col" className="w-[24%] px-5 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-subtle"><span className="sr-only">Feature</span></th>
                      {app.comparison.columns.map((column, index) => (
                        <th key={column} scope="col" className={`px-5 py-4 font-semibold ${index === 0 ? "text-brand-strong" : "text-ink"}`}>{column}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {app.comparison.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row" className="px-5 py-4 font-medium text-ink">{row.label}</th>
                        {row.values.map((value, index) => (
                          <td key={`${row.label}-${index}`} className={`px-5 py-4 leading-relaxed ${index === 0 ? "bg-brand-soft/50 font-semibold text-ink" : "text-muted"}`}>
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Container>
          </section>
        ) : null}

        {/* Features */}
        {app.featureGroups?.length ? (
          <section aria-labelledby="features" className="border-t border-line py-16 md:py-24">
            <Container>
              <SectionHeading id="features" eyebrow="Features" title={`Everything ${app.shortName} can do`} />
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {app.featureGroups.map((group) => (
                  <div key={group.title} className={`card p-6 md:p-8 ${group.pro ? "bg-canvas" : ""}`}>
                    <h3 className="flex items-center gap-3 text-lg font-semibold tracking-[-0.01em]">
                      {group.title}
                      {group.pro ? <span className="chip chip-pro">Pro</span> : null}
                    </h3>
                    <ul className="mt-5 space-y-2.5 text-[0.9375rem] text-ink-soft">
                      {group.items.map((item) => <Check key={item}>{item}</Check>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Plans */}
        {app.plans?.length ? (
          <section aria-labelledby="plans" className="bg-canvas py-16 md:py-24">
            <Container>
              <SectionHeading id="plans" eyebrow="Pricing" title={`${app.shortName} Free and Pro`} lede={app.pricing} />
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {app.plans.map((plan) => (
                  <div key={plan.name} className={`card flex flex-col p-6 md:p-8 ${plan.highlight ? "border-ink" : ""}`}>
                    <h3 className="text-xl font-semibold tracking-[-0.015em]">{plan.name}</h3>
                    <p className="mt-1 text-sm text-muted">{plan.price}</p>
                    <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-ink-soft">
                      {plan.items.map((item) => <Check key={item}>{item}</Check>)}
                    </ul>
                    <div className="mt-auto pt-8">
                      <a href={href} target="_blank" rel="noopener" className={`btn w-full ${plan.highlight ? "btn-primary" : "btn-light"}`}>
                        {plan.highlight ? `Get ${app.shortName} Pro in the app` : `Install ${app.shortName} free`}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Requirements */}
        <section aria-labelledby="requirements" className={`py-16 md:py-24 ${app.plans?.length ? "border-t border-line bg-paper" : "bg-canvas"}`}>
          <Container>
            <SectionHeading id="requirements" eyebrow="Requirements" title="Compatibility, price and languages" />
            <dl className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                ["Works with", app.compatibility],
                ["Price", app.plans?.length ? undefined : app.pricing],
                ["Platform", `${app.platform}. Built with ${app.stack}.`],
                ["Languages", app.languages],
              ]
                .filter(([, value]) => value)
                .map(([term, value]) => (
                  <div key={term} className="card p-6 md:p-7">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{term}</dt>
                    <dd className="mt-3 leading-relaxed text-ink-soft">{value}</dd>
                  </div>
                ))}
            </dl>
          </Container>
        </section>

        {/* Guides */}
        {relatedGuides.length ? (
          <section aria-labelledby="app-guides" className="py-16 md:py-24">
            <Container>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <SectionHeading id="app-guides" eyebrow="Guides" title={`${app.shortName} guides`} lede="Step-by-step answers for the jobs people use it for." />
                <Link href="/guides" className="btn btn-light shrink-0">All guides</Link>
              </div>
              <ol className="mt-10 border-b border-line">
                {relatedGuides.map((guide, index) => (
                  <li key={guide.slug}>
                    <Link href={`/guides/${guide.slug}`} className="row-link group grid gap-2 py-5 md:grid-cols-[3rem_minmax(0,1fr)_7rem] md:gap-6">
                      <span className="meta pt-1">{String(index + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] group-hover:underline group-hover:decoration-accent/50 group-hover:underline-offset-4">{guide.title}</span>
                        <span className="mt-1.5 line-clamp-1 block max-w-[72ch] text-sm leading-relaxed text-muted">{guide.excerpt}</span>
                      </span>
                      <span className="meta pt-1 md:text-right">{readingMinutes(guide)} min read</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
        ) : null}

        {/* FAQ */}
        {app.faqs?.length ? (
          <section aria-labelledby="faq" className="border-t border-line py-16 md:py-24">
            <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
              <SectionHeading id="faq" eyebrow="FAQ" title={`Questions about ${app.shortName}`} lede={<>Something else? Email <a className="text-brand-strong underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</>} />
              <div className="divide-y divide-line rounded-xl border border-line">
                {app.faqs.map((faq) => (
                  <details key={faq.question} className="group px-5 py-5 md:px-6" open>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                      <h3 className="font-semibold leading-snug">{faq.question}</h3>
                      <span aria-hidden="true" className="text-lg leading-none text-subtle transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink-soft">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Permissions and legal */}
        <section aria-labelledby="privacy" className="bg-canvas py-16 md:py-24">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading id="privacy" eyebrow="Privacy" title="Permissions and your data" lede={`What ${app.shortName} asks Android for, and why. ${app.shortName} has no account and no analytics SDK.`} />
              <div className="mt-8 flex flex-wrap gap-3">
                {legal.map((kind) => (
                  <Link key={kind} href={`/${kind}/${app.slug}`} className="btn btn-light btn-sm">
                    {legalLabels[kind]}
                  </Link>
                ))}
              </div>
            </div>
            <dl className="card divide-y divide-line">
              {app.permissions.map((perm) => (
                <div key={perm.name} className="grid gap-1 px-6 py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] md:gap-6">
                  <dt className="font-semibold">{perm.name}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-muted">{perm.reason}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Other apps */}
        <section aria-labelledby="more-apps" className="py-16 md:py-24">
          <Container>
            <SectionHeading id="more-apps" eyebrow="More from MEBS" title="Other apps from the studio" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {otherApps.map((other) => (
                <Link key={other.slug} href={`/apps/${other.slug}`} className="card card-hover group flex flex-col p-6">
                  <div className="flex items-center gap-4">
                    <AppIcon app={other} size={52} />
                    <div>
                      <h3 className="font-semibold leading-snug group-hover:text-brand-strong">{other.name}</h3>
                      <p className="text-sm text-muted">{other.category}</p>
                    </div>
                  </div>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{other.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <BeamPadBand campaign={`app_${app.slug}_band`} />
      <SiteFooter />
    </>
  );
}
