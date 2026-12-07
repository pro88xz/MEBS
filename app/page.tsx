import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PlayBadge } from "@/components/PlayBadge";
import { ShotRail } from "@/components/Shot";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VideoPlayer } from "@/components/VideoPlayer";
import { Container, ImageLicenses, JsonLd, SectionHeading } from "@/components/ui";
import { beampad, beampadInstallUrl, listingUrl, liveApps, playUrl } from "@/lib/apps";
import { guides, readingMinutes } from "@/lib/guides";
import { founder, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "MEBS — Android apps by Mohameds Engineering and Build Studio" },
  description:
    "MEBS is an independent Android studio in Freetown, Sierra Leone, making BeamPad, Morpho, Search and Via — focused apps published on Google Play as MEBS Software.",
  alternates: { canonical: site.url },
};


const compatibility = {
  works: ["Android TV and Google TV", "Chromecast with Google TV", "NVIDIA Shield", "Amazon Fire TV and Fire TV Stick", "Sony, TCL, Hisense and Philips TVs", "Windows, macOS and ChromeOS"],
  limited: ["Samsung TVs (varies by model)", "LG TVs (some accept USB keyboards only)", "Apple TV (keyboard yes, gamepad no)"],
  no: ["Roku — no Bluetooth keyboard support"],
};

const principles = [
  { title: "No account, in any of them", text: "BeamPad, Morpho, Search and Via work without sign-up. There is no MEBS account to create, lose or leak." },
  { title: "On the device first", text: "Typing goes phone to TV over Bluetooth. 118 of Morpho's 133 tools run offline. Via plays without a connection." },
  { title: "Clear about what runs where", text: "When a feature needs the internet, the app says so before you use it, and each app has its own privacy policy." },
  { title: "Support from the developer", text: "Questions and bug reports go straight to the person who wrote the code, and every Play review gets a reply." },
];

export default function Home() {
  const video = beampad.video!;
  const featuredGuides = guides.filter((guide) => guide.app === "beampad").slice(0, 6);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Android apps by MEBS",
    itemListElement: liveApps.map((app, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "MobileApplication",
        name: app.name,
        url: `${site.url}/apps/${app.slug}`,
        image: `${site.url}${app.icon}`,
        operatingSystem: "Android",
        applicationCategory: app.category,
        installUrl: listingUrl(app.packageId!),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": `${site.url}/#organization` },
      },
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <ImageLicenses
        images={[
          { src: video.poster, caption: video.title },
          ...beampad.shots!.map((shot) => ({ src: shot.src, caption: shot.alt })),
          ...liveApps.map((app) => ({ src: app.icon!.replace(/\.png$/, "-256.webp"), caption: `${app.shortName} app icon` })),
          { src: founder.photo, caption: founder.photoAlt, owner: "founder" as const },
          { src: founder.photoSmall, caption: founder.photoAlt, owner: "founder" as const },
        ]}
      />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="bg-paper">
          <Container className="pb-12 pt-14 md:pb-16 md:pt-24">
            <p className="eyebrow mebs-rise">Mohameds Engineering and Build Studio · Freetown, Sierra Leone</p>
            <h1 className="mebs-rise mt-6 max-w-[17ch] text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[4.4rem]">
              {site.name}: focused Android apps, built and supported by one studio.
            </h1>
            <div className="mebs-rise mt-10 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-16" style={{ animationDelay: "80ms" }}>
              <p className="max-w-[54ch] text-lg leading-relaxed text-muted md:text-[1.1875rem]">
                {site.name} makes BeamPad, Morpho, Search and Via: four apps on Google Play that each do one job properly,
                work on your phone first, and never ask you to make an account.
              </p>
              <div className="flex flex-col gap-6 md:items-end">
                <div className="flex flex-wrap gap-3">
                  <a href={beampadInstallUrl("home_hero")} target="_blank" rel="noopener" className="btn btn-primary">
                    Get BeamPad, free
                  </a>
                  <Link href="#apps" className="btn btn-light">
                    All four apps
                  </Link>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <img src={founder.photoSmall} alt={founder.photoAlt} width={36} height={36} className="h-9 w-9 rounded-full object-cover ring-1 ring-black/10" />
                  <p>
                    Designed, built and supported by{" "}
                    <Link href="/about" className="font-semibold text-ink underline decoration-accent/40 underline-offset-4 hover:decoration-ink">
                      {founder.name}
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </Container>

          {/* The stage: BeamPad's own film, on its navy. */}
          <Container className="pb-20 md:pb-28">
            <div className="hero-backdrop mebs-rise grid gap-8 rounded-xl p-4 text-paper sm:p-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-10 lg:p-8" style={{ animationDelay: "140ms" }}>
              <VideoPlayer video={video} priority />
              <div className="flex flex-col justify-between gap-8 px-2 pb-2 lg:px-0 lg:py-2">
                <div>
                  <div className="flex items-center gap-3">
                    <AppIcon app={beampad} size={44} priority />
                    <div>
                      <p className="font-semibold leading-tight">BeamPad</p>
                      <p className="text-xs text-white/55">Flagship app · Updated December 2026</p>
                    </div>
                  </div>
                  <p className="mt-6 text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.02em]">
                    Your phone becomes the keyboard, trackpad and remote for your TV.
                  </p>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/60">
                    Over Bluetooth, with nothing to install on the TV and no Wi-Fi needed.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <PlayBadge href={beampadInstallUrl("home_stage")} appName="BeamPad" />
                  <Link href="/apps/beampad" className="text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-paper">
                    How it works
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Apps */}
        <section id="apps" aria-labelledby="apps-heading" className="scroll-mt-16 border-t border-line bg-paper py-20 md:py-28">
          <Container>
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
              <SectionHeading id="apps-heading" eyebrow="The apps" title="Four apps. Each one does its job properly." />
              <p className="max-w-[48ch] text-lg leading-relaxed text-muted md:justify-self-end">
                All four are published by {site.playDeveloper}, free to install, and built natively for Android in Kotlin.
              </p>
            </div>
            <ol className="mt-14 border-b border-line">
              {liveApps.map((app, index) => (
                <li key={app.slug} className="grid gap-5 border-t border-line py-8 md:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.3fr)_auto] md:items-start md:gap-8">
                  <span className="meta pt-1">{String(index + 1).padStart(2, "0")}</span>
                  <div className="flex items-start gap-4">
                    <AppIcon app={app} size={56} />
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold leading-tight tracking-[-0.015em]">
                        <Link href={`/apps/${app.slug}`} className="hover:underline hover:decoration-accent/50 hover:underline-offset-4">
                          {app.shortName}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted">{app.name.split(": ")[1] ?? app.category}</p>
                    </div>
                  </div>
                  <p className="leading-relaxed text-ink-soft">{app.summary}</p>
                  <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-stretch">
                    <Link href={`/apps/${app.slug}`} className="btn btn-light btn-sm">
                      Learn more
                    </Link>
                    <a href={playUrl(app.packageId!, `home_card_${app.slug}`)} target="_blank" rel="noopener" className="btn btn-sm text-ink hover:bg-canvas">
                      Google Play ↗
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* BeamPad screens */}
        <section aria-labelledby="beampad-spotlight" className="bg-canvas py-20 md:py-28">
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                id="beampad-spotlight"
                eyebrow="BeamPad · redesigned December 2026"
                title="The remote, rebuilt. On the phone you already own."
                lede="BeamPad registers your Android phone as a Bluetooth keyboard, trackpad and remote. The TV sees an ordinary keyboard, so there is nothing to install on it and no Wi-Fi needed."
              />
              <Link href="/apps/beampad" className="btn btn-light shrink-0">
                Everything BeamPad does
              </Link>
            </div>

            <div className="mt-12">
              <ShotRail shots={beampad.shots!} />
            </div>

            <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
              <div>
                <p className="status status-ok">Works with</p>
                <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-soft">
                  {compatibility.works.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <p className="status status-warn">Depends on the model</p>
                <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-soft">
                  {compatibility.limited.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <p className="status status-no">Not supported</p>
                <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-soft">
                  {compatibility.no.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  The TV must accept a standard Bluetooth keyboard. Bluetooth audio support alone is not enough.{" "}
                  <Link href="/guides/connect-bluetooth-keyboard-to-tv" className="font-semibold text-ink underline decoration-accent/40 underline-offset-4">
                    Check your brand
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Guides */}
        <section aria-labelledby="guides-heading" className="bg-paper py-20 md:py-28">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                id="guides-heading"
                eyebrow="Guides"
                title="Answers for the TV problems BeamPad solves."
                lede="Step-by-step guides written by BeamPad's developer, with the limits stated plainly."
              />
              <Link href="/guides" className="btn btn-light shrink-0">
                All {guides.length} guides
              </Link>
            </div>
            <ol className="mt-12 border-b border-line">
              {featuredGuides.map((guide, index) => (
                <li key={guide.slug}>
                  <Link href={`/guides/${guide.slug}`} className="row-link group grid gap-2 py-6 md:grid-cols-[3rem_minmax(0,1fr)_7rem] md:gap-6">
                    <span className="meta pt-1">{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-lg font-semibold leading-snug tracking-[-0.012em] group-hover:underline group-hover:decoration-accent/50 group-hover:underline-offset-4">
                        {guide.title}
                      </span>
                      <span className="mt-2 line-clamp-2 block max-w-[72ch] text-[0.9375rem] leading-relaxed text-muted">{guide.excerpt}</span>
                    </span>
                    <span className="meta pt-1 md:text-right">{readingMinutes(guide)} min read</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Founder */}
        <section aria-labelledby="founder-heading" className="border-t border-line bg-canvas py-20 md:py-28">
          <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16">
            <img
              src={founder.photo}
              alt={founder.photoAlt}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-md rounded-xl grayscale-[15%]"
            />
            <div>
              <p className="eyebrow">Who is behind MEBS</p>
              <h2 id="founder-heading" className="mt-4 text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.4rem]">
                Made by {founder.name}, in Freetown.
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                <p>
                  {site.name}, {site.legalName}, is the studio of {founder.name}, an Android developer in {site.location}.
                  Mohamed designs, codes, publishes and supports every app, under the {site.playDeveloper} account on Google Play.
                </p>
                <p>
                  That is also why the guides on this site exist: they are written by the person who built the app, from the
                  problems users actually write in about.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <dt className="meta uppercase">Apps on Google Play</dt>
                  <dd className="mt-1 text-2xl font-semibold">{liveApps.length}</dd>
                </div>
                <div>
                  <dt className="meta uppercase">Based in</dt>
                  <dd className="mt-1 text-lg font-semibold">Freetown, SL</dd>
                </div>
                <div>
                  <dt className="meta uppercase">Publishes as</dt>
                  <dd className="mt-1 text-lg font-semibold">{site.playDeveloper}</dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="btn btn-primary">About the studio</Link>
                <a href={`mailto:${site.email}`} className="btn btn-light">Email Mohamed</a>
              </div>
            </div>
          </Container>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-heading" className="bg-paper py-20 md:py-28">
          <Container>
            <SectionHeading id="principles-heading" eyebrow="How the apps are made" title="Four rules every MEBS app follows." />
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {principles.map((item, index) => (
                <div key={item.title} className="border-t border-ink pt-5">
                  <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <BeamPadBand campaign="home_footer_cta" />
      <SiteFooter />
    </>
  );
}
