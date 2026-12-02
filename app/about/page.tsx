import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container, ImageLicenses, JsonLd } from "@/components/ui";
import { liveApps } from "@/lib/apps";
import { guides } from "@/lib/guides";
import { SITE_UPDATED, founder, personSchema, site } from "@/lib/site";

const title = "About Mohamed Bangura and the MEBS studio";
const description =
  "Mohamed Bangura is the Freetown-based Android developer behind MEBS and the apps BeamPad, Morpho, Search and Via. Who runs the studio, how the apps are built and how the guides are written.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    type: "profile",
    title,
    url: `${site.url}/about`,
    images: [{ url: founder.photo, width: 640, height: 640, alt: founder.photoAlt }],
  },
};

const stack = [
  { term: "Apps", text: "Kotlin and Jetpack Compose, written natively for Android rather than wrapped from the web." },
  { term: "Bluetooth input", text: "Android's Bluetooth HID device profile, which lets BeamPad present a phone as a standard keyboard, mouse and gamepad." },
  { term: "Media", text: "AndroidX Media3 for Via's audio and video playback." },
  { term: "Servers, only where needed", text: "Cloudflare Workers for the handful of Morpho tools that cannot run on a phone. The other apps have no MEBS server." },
];

const editorial = [
  "Every guide is written by Mohamed Bangura, the developer of the app it mentions, and signed with the author's name and the date it was last updated.",
  "Steps describe how the app actually behaves. Where a result depends on a TV brand or model, the guide says so, names the limitation and links to the manufacturer's own documentation.",
  "Guides never claim compatibility that has not been established. If a method does not work on a device — Roku and Bluetooth keyboards, for example — the guide says that first.",
  "AI writing tools may help with drafting and editing. The technical claims, steps and limits are checked against the apps and the cited sources before a guide is published.",
  "When an app or a TV's software changes, the affected guides are revised and their “Updated” date changes. Corrections are welcome at the address below.",
];

export default function AboutPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site.url}/about`,
    url: `${site.url}/about`,
    name: title,
    dateModified: SITE_UPDATED,
    mainEntity: {
      ...personSchema,
      description: founder.shortBio,
    },
  };

  return (
    <>
      <JsonLd data={profileSchema} />
      <ImageLicenses
        images={[
          { src: founder.photo, caption: founder.photoAlt, owner: "founder" },
          ...liveApps.map((app) => ({ src: app.icon!.replace(/\.png$/, "-256.webp"), caption: `${app.shortName} app icon` })),
        ]}
      />
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About MEBS"
        title={<>Mohamed Bangura and the MEBS studio</>}
        lede={`${site.name} — ${site.legalName} — is an independent Android software studio in ${site.location}. It is run by its founder, ${founder.name}, who builds and supports every app it publishes.`}
        aside={
          <figure className="mx-auto max-w-sm lg:ml-auto">
            <img
              src={founder.photo}
              alt={founder.photoAlt}
              width={640}
              height={640}
              fetchPriority="high"
              className="h-auto w-full rounded-2xl ring-1 ring-white/10"
            />
            <figcaption className="mt-3 text-sm text-white/55">
              {founder.name}, founder and Android developer at {site.name}.
            </figcaption>
          </figure>
        }
      >
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-primary">Contact Mohamed</a>
          <a href={site.playDeveloperUrl} target="_blank" rel="noopener" className="btn btn-dark">MEBS Software on Google Play</a>
        </div>
      </PageHero>

      <main className="bg-paper">
        <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <article className="prose-mebs max-w-[68ch]">
            <h2 className="!mt-0">Who runs MEBS</h2>
            <p>
              {founder.name} is an Android developer based in Freetown, Sierra Leone, and the founder of {site.name}. The studio is
              deliberately small: Mohamed designs each app, writes the Kotlin, builds the store listings, answers the support email and
              replies to Google Play reviews. Apps are published under the {site.playDeveloper} developer account.
            </p>
            <p>
              The studio makes Android utilities that each solve one problem properly. BeamPad exists because typing a long Wi-Fi
              password on a TV, one letter at a time with a remote, is miserable. Morpho exists because most file jobs on a phone end
              with an upload to a website you have never heard of. Search and Via are a browser and a media player built to be fast,
              private and free of accounts.
            </p>

            <h2>What the studio has shipped</h2>
            <p>Four apps are live on Google Play. Each has its own page on this site with screenshots, requirements, a privacy policy and terms.</p>
            <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2">
              {liveApps.map((app) => (
                <Link key={app.slug} href={`/apps/${app.slug}`} className="card card-hover flex items-center gap-4 p-4 no-underline">
                  <AppIcon app={app} size={52} />
                  <span>
                    <span className="block font-semibold leading-snug text-ink">{app.name}</span>
                    <span className="block text-sm text-muted">{app.category}</span>
                  </span>
                </Link>
              ))}
            </div>

            <h2>How the apps are built</h2>
            <p>
              Every MEBS app is written natively for Android and built to current platform standards from the first commit:
              edge-to-edge layouts, no deprecated APIs, real assets, and known bugs fixed before release rather than logged for later.
              Features that can run on the phone do run on the phone.
            </p>
            <ul>
              {stack.map((item) => (
                <li key={item.term}>
                  <strong>{item.term}:</strong> {item.text}
                </li>
              ))}
            </ul>

            <h2 id="editorial-standards">How the guides are written</h2>
            <p>
              The <Link href="/guides">guides</Link> on this site answer specific problems people search for — usually ones BeamPad
              users write in about. They follow five rules:
            </p>
            <ol>
              {editorial.map((rule) => (
                <li key={rule.slice(0, 32)}>{rule}</li>
              ))}
            </ol>
            <p>
              There are currently {guides.length} guides. None are sponsored, and no other company pays for a mention or a
              recommendation.
            </p>

            <h2 id="contact">Contact</h2>
            <p>
              For support with any MEBS app, a correction to a guide, a privacy request or a business enquiry, email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. Messages are answered by Mohamed directly, from Freetown, so allow for
              the time difference (GMT, no daylight saving).
            </p>
          </article>

          <aside className="lg:pt-2">
            <dl className="card divide-y divide-line">
              {[
                ["Founder", founder.name],
                ["Role", founder.role],
                ["Studio", site.legalName],
                ["Location", site.location],
                ["Publishes as", site.playDeveloper],
              ].map(([term, value]) => (
                <div key={term} className="px-5 py-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{term}</dt>
                  <dd className="mt-1 text-[0.9375rem] font-medium text-ink">{value}</dd>
                </div>
              ))}
              <div className="px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">Email</dt>
                <dd className="mt-1 break-words text-[0.9375rem] font-medium">
                  <a href={`mailto:${site.email}`} className="text-brand-strong underline decoration-brand/30 underline-offset-4">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </Container>
      </main>

      <BeamPadBand campaign="about" />
      <SiteFooter />
    </>
  );
}
