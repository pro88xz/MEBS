import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppIcon";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { PlayBadge } from "@/components/PlayBadge";
import { Shot, ShotRail } from "@/components/Shot";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Check, Container, ImageLicenses, JsonLd, SectionHeading } from "@/components/ui";
import { type App, listingUrl, liveAppBySlug, liveApps, playUrl } from "@/lib/apps";
import { guides } from "@/lib/guides";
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
  morpho: "Morpho: PDF Compressor, Scanner and File Converter for Android",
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
  const image = app.heroShot ?? { src: app.icon!, width: 512, height: 512, alt: `${app.shortName} app icon` };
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
      <ImageLicenses
        images={[
          ...(app.heroShot ? [{ src: app.heroShot.src, caption: app.heroShot.alt }, ...(app.heroShot.srcSmall ? [{ src: app.heroShot.srcSmall, caption: app.heroShot.alt }] : [])] : []),
          ...liveApps.map((item) => ({ src: item.icon!.replace(/\.png$/, "-256.webp"), caption: `${item.shortName} app icon` })),
        ]}
      />
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Apps", href: "/#apps" },
          { name: app.shortName, href: `/apps/${app.slug}` },
        ]}
        eyebrow={
          <span className="flex items-center gap-3 normal-case tracking-normal">
            <AppIcon app={app} size={40} priority />
            <span className="text-sm font-semibold text-white/85">
              {app.category} · Free on Google Play
            </span>
          </span>
        }
        title={app.name}
        lede={app.tagline}
        aside={
          app.heroShot ? (
            <Shot shot={app.heroShot} priority caption={false} dark sizes="(min-width: 1024px) 540px, 100vw" />
          ) : app.shots?.[0] ? (
            <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
              <Shot shot={app.shots[0]} priority caption={false} dark />
              <Shot shot={app.shots[1] ?? app.shots[0]} caption={false} dark className="mt-10" />
            </div>
          ) : null
        }
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <PlayBadge href={href} appName={app.shortName} />
          <a href="#how-it-works" className="text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-paper">
            How it works
          </a>
        </div>
        {app.pricing ? <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-white/55">{app.pricing}</p> : null}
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
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-[#33334a]">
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

        {/* Screenshots */}
        {app.shots?.length ? (
          <section aria-labelledby="screenshots" className="bg-canvas py-16 md:py-24">
            <Container>
              <SectionHeading id="screenshots" eyebrow="Screenshots" title={`Inside ${app.shortName}`} />
              <div className="mt-10">
                <ShotRail shots={app.shots} />
              </div>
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
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-strong">{index + 1}</span>
                    <h3 className="mt-5 text-lg font-bold tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.description}</p>
                  </li>
                ))}
              </ol>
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
                  <div key={group.title} className={`card p-6 md:p-8 ${group.pro ? "border-brand/25 bg-brand-soft/40" : ""}`}>
                    <h3 className="flex items-center gap-3 text-lg font-bold tracking-[-0.01em]">
                      {group.title}
                      {group.pro ? <span className="chip bg-brand text-white">Pro</span> : null}
                    </h3>
                    <ul className="mt-5 space-y-2.5 text-[0.9375rem] text-[#33334a]">
                      {group.items.map((item) => <Check key={item}>{item}</Check>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Requirements */}
        <section aria-labelledby="requirements" className="bg-canvas py-16 md:py-24">
          <Container>
            <SectionHeading id="requirements" eyebrow="Requirements" title="Compatibility, price and languages" />
            <dl className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                ["Works with", app.compatibility],
                ["Price", app.pricing],
                ["Platform", `${app.platform}. Built with ${app.stack}.`],
                ["Languages", app.languages],
              ]
                .filter(([, value]) => value)
                .map(([term, value]) => (
                  <div key={term} className="card p-6 md:p-7">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{term}</dt>
                    <dd className="mt-3 leading-relaxed text-[#2b2b3a]">{value}</dd>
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
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedGuides.map((guide) => (
                  <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card card-hover group flex flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{guide.readingMinutes} min read</p>
                    <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em] group-hover:text-brand-strong">{guide.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{guide.excerpt}</p>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* FAQ */}
        {app.faqs?.length ? (
          <section aria-labelledby="faq" className="border-t border-line py-16 md:py-24">
            <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
              <SectionHeading id="faq" eyebrow="FAQ" title={`Questions about ${app.shortName}`} lede={<>Something else? Email <a className="text-brand-strong underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</>} />
              <div className="divide-y divide-line rounded-2xl border border-line">
                {app.faqs.map((faq) => (
                  <details key={faq.question} className="group px-5 py-5 md:px-6" open>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                      <h3 className="font-semibold leading-snug">{faq.question}</h3>
                      <span aria-hidden="true" className="text-lg leading-none text-subtle transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-[#33334a]">{faq.answer}</p>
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
                      <h3 className="font-bold leading-snug group-hover:text-brand-strong">{other.name}</h3>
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
