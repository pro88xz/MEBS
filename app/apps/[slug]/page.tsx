import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { CurveDivider } from "@/components/CurveDivider";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { appBySlug, detailedApps, liveApps, playUrl } from "@/lib/apps";
import { type LegalKind, legalDoc, legalLabels } from "@/lib/legal";
import { site } from "@/lib/site";
import { guides } from "@/lib/guides";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return detailedApps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const app = appBySlug(slug);
  if (!app) return {};

  const title = app.name;
  return {
    title,
    description: app.summary,
    alternates: { canonical: `${site.url}/apps/${app.slug}` },
    openGraph: {
      title: `${title} — MEBS`,
      description: app.summary,
      url: `${site.url}/apps/${app.slug}`,
      images: [{ url: "/mebs-og.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: app.summary,
      images: ["/mebs-og.png"],
    },
  };
}

const steps: Record<string, { title: string; description: string }[]> = {
  beampad: [
    { title: "Open BeamPad on your phone", description: "BeamPad runs on the Android phone. The TV does not need a companion app." },
    { title: "Connect over Bluetooth", description: "Use the TV's Bluetooth input support. The phone and TV do not need to share Wi-Fi." },
    { title: "Type and navigate", description: "Use the phone as a keyboard and trackpad wherever the TV accepts Bluetooth keyboard input." },
  ],
  morpho: [
    { title: "Choose a file", description: "Select a document, image, audio or video file from your Android device." },
    { title: "Choose a tool", description: "Pick the conversion or editing operation that matches the task." },
    { title: "Save the result", description: "On-device tools process locally. Cloud conversions and AI tools require an internet connection." },
  ],
  search: [
    { title: "Open Search", description: "Use the browser's home bar and search suggestions to find a page." },
    { title: "Browse and save", description: "Read pages, use bookmarks and save content for offline reading." },
    { title: "Return when offline", description: "Open saved offline pages without needing a live connection." },
  ],
  via: [
    { title: "Open local media", description: "Choose audio or video already available on your Android device." },
    { title: "Listen or watch", description: "Use playback controls, remembered speed and the mini player." },
    { title: "Resume later", description: "Via remembers playback position for long listening sessions and includes a sleep timer." },
  ],
};

export default async function AppPage({ params }: Params) {
  const { slug } = await params;
  const app = appBySlug(slug);
  if (!app || app.body.length === 0) notFound();

  const live = app.status === "live";
  const href = app.packageId ? playUrl(app.packageId, `app_${app.slug}`) : null;
  const appSteps = steps[app.slug] ?? [];
  const relatedApps = liveApps.filter((item) => item.slug !== app.slug && item.body.length > 0).slice(0, 3);
  const relatedGuides = guides.filter((guide) => guide.app === app.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.storeTitle ?? app.name,
    description: app.summary,
    operatingSystem: "Android",
    applicationCategory: "MobileApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    ...(href ? { url: href, installUrl: href } : {}),
    screenshot: app.screenshots?.map((item) => item.src),
    author: { "@type": "Organization", name: site.legalName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader eyebrow={live ? "Available on Google Play" : "In development"} title={app.name} lede={app.tagline} />

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)] md:items-center md:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">{app.platform} application</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">{app.tagline}</h2>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-ash md:text-lg">{app.summary}</p>
            {live && href ? (
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href={href} target="_blank" rel="noreferrer" aria-label={`Get ${app.name} on Google Play`} className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-85">
                  <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" width="194" height="75" className="h-[58px] w-auto" />
                </a>
                {app.storeTitle ? <p className="text-xs text-graphite">Google Play listing: {app.storeTitle}</p> : null}
              </div>
            ) : (
              <p className="mt-8 text-sm text-graphite">Not released yet. It will appear on Google Play under the {site.playDeveloper} developer account.</p>
            )}
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            {app.screenshots?.[0] ? (
              <img src={app.screenshots[0].src} alt={app.screenshots[0].alt} className="aspect-video w-full rounded-xl object-cover" width="526" height="296" fetchPriority="high" />
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-xl text-sm text-graphite">{app.name}</div>
            )}
          </div>
        </div>
      </section>

      {app.screenshots && app.screenshots.length > 1 ? (
        <section className="bg-ink pb-16 text-paper">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="font-display text-xl font-bold md:text-2xl">Inside the app</h2>
              <a href={`https://play.google.com/store/apps/details?id=${app.packageId}`} target="_blank" rel="noreferrer" className="text-sm text-ash underline underline-offset-4 hover:text-paper">See the Play listing</a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {app.screenshots.slice(1).map((shot) => (
                <img key={shot.src} src={shot.src} alt={shot.alt} width="526" height="296" loading="lazy" className="aspect-video w-full rounded-xl border border-white/10 object-cover" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CurveDivider above="#000000" below="#ffffff" />
      <main className="bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-6 pb-24">
          <section className="grid gap-10 py-8 md:grid-cols-[0.7fr_1.3fr] md:py-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-graphite">Product overview</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">What it does</h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-ink/75 md:text-lg">
              {app.body.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
            </div>
          </section>

          {app.highlights.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Key features</h2>
              <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
                {app.highlights.map((item) => <li key={item} className="border-t border-ink/12 py-4 text-ink/80">{item}</li>)}
              </ul>
            </section>
          ) : null}

          {appSteps.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-graphite">The workflow</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">How it works</h2>
              <ol className="mt-8 grid gap-8 md:grid-cols-3">
                {appSteps.map((step, index) => (
                  <li key={step.title} className="border-t-2 border-ink pt-5">
                    <span className="text-xs font-semibold tabular-nums text-graphite">0{index + 1}</span>
                    <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite">{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {app.compatibility ? (
            <section className="border-t border-ink/12 py-12">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Compatibility and requirements</h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink/75">{app.compatibility}</p>
            </section>
          ) : null}

          {app.faqs && app.faqs.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-ink/12 border-y border-ink/12">
                {app.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold marker:hidden">
                      {faq.question}
                      <span aria-hidden="true" className="text-xl text-graphite transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 max-w-3xl pr-8 text-sm leading-relaxed text-graphite">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {relatedGuides.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite">Practical resources</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">Guides related to {app.name}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {relatedGuides.map((guide) => (
                  <Link key={guide.slug} href={"/guides/" + guide.slug} className="border-t border-ink/20 py-5 hover:border-ink">
                    <span className="font-semibold leading-snug hover:underline">{guide.title}</span>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">{guide.excerpt}</p>
                  </Link>
                ))}
              </div>
              <Link href="/guides" className="mt-5 inline-flex text-sm font-semibold underline underline-offset-4">Browse all guides</Link>
            </section>
          ) : null}

          {app.permissions.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Permissions and data use</h2>
              <p className="mt-3 max-w-[60ch] text-sm text-graphite">The permissions the app requests and why they are needed.</p>
              <dl className="mt-6 border-t border-ink/12">
                {app.permissions.map((perm) => (
                  <div key={perm.name} className="grid gap-1 border-b border-ink/12 py-4 md:grid-cols-3 md:gap-6">
                    <dt className="font-medium">{perm.name}</dt>
                    <dd className="text-sm leading-relaxed text-graphite md:col-span-2">{perm.reason}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section className="border-t border-ink/12 py-12">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Built for Android</h2>
            <p className="mt-3 text-ink/75">{app.platform}. {app.stack}.</p>
          </section>

          {relatedApps.length > 0 ? (
            <section className="border-t border-ink/12 py-12">
              <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Explore other MEBS apps</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedApps.map((related) => (
                  <Link key={related.slug} href={`/apps/${related.slug}`} className="group border-t border-ink/20 py-4 hover:border-ink">
                    <span className="text-lg font-semibold group-hover:underline">{related.name}</span>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">{related.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="flex flex-wrap gap-3 border-t border-ink/12 pt-8">
            <Link href={`/privacy/${app.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm transition-colors hover:bg-fog">
              <ShieldCheck size={18} aria-hidden="true" /> Privacy policy for {app.name}
            </Link>
            {(["terms", "refund", "delete"] as LegalKind[]).filter((kind) => legalDoc(kind, app.slug)).map((kind) => (
              <Link key={kind} href={`/${kind}/${app.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm transition-colors hover:bg-fog">
                {legalLabels[kind]}
              </Link>
            ))}
          </div>

          {live && href ? (
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink px-7 py-9 text-paper sm:flex-row sm:items-center md:px-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">Available now</p>
                <h2 className="mt-2 font-display text-2xl font-bold">Get {app.name}</h2>
                <p className="mt-2 max-w-xl text-sm text-ash">Install the official Android app from Google Play.</p>
              </div>
              <a href={href} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink hover:opacity-85">
                <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" width="194" height="75" className="h-[58px] w-auto" />
              </a>
            </div>
          ) : null}
        </div>
      </main>
      <CurveDivider above="#ffffff" below="#000000" flip />
      <SiteFooter />
    </>
  );
}
