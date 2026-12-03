import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { PlayBadge } from "@/components/PlayBadge";
import { Shot } from "@/components/Shot";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Check, Container, ImageLicenses, JsonLd, SectionHeading } from "@/components/ui";
import { beampad, beampadInstallUrl, listingUrl, liveApps, playUrl } from "@/lib/apps";
import { guides, readingMinutes } from "@/lib/guides";
import { founder, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "MEBS — Android apps by Mohameds Engineering and Build Studio" },
  description:
    "MEBS is an independent Android studio in Freetown, Sierra Leone, making BeamPad, Morpho, Search and Via — focused apps published on Google Play as MEBS Software.",
  alternates: { canonical: site.url },
};

const spotlight = [
  { title: "Keyboard", text: "Type with your phone's own keyboard — autocorrect, swipe and voice all work.", shot: 0 },
  { title: "Remote", text: "D-pad, OK, Back, Home, volume and channels when the remote is lost.", shot: 1 },
  { title: "Snippets", text: "Send a saved Wi-Fi password or login to the TV in one tap.", shot: 2 },
  { title: "Trackpad", text: "Move and click a cursor in TV browsers and on computers.", shot: 3 },
];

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
  const hero = beampad.heroShot!;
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
          { src: hero.src, caption: hero.alt },
          ...spotlight.map((item) => ({ src: beampad.shots![item.shot].src, caption: beampad.shots![item.shot].alt })),
          ...liveApps.map((app) => ({ src: app.icon!.replace(/\.png$/, "-256.webp"), caption: `${app.shortName} app icon` })),
          { src: founder.photo, caption: founder.photoAlt, owner: "founder" as const },
          { src: founder.photoSmall, caption: founder.photoAlt, owner: "founder" as const },
        ]}
      />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="hero-backdrop text-paper">
          <Container className="grid items-center gap-14 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="mebs-rise">
              <p className="eyebrow eyebrow-dark">Independent Android studio · Freetown, Sierra Leone</p>
              <h1 className="mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-balance md:text-6xl">
                {site.name}: focused Android apps, built and supported by one studio.
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-white/70 md:text-xl md:leading-relaxed">
                {site.name} makes BeamPad, Morpho, Search and Via — four apps on Google Play that each do one job properly,
                work on your phone first, and never ask you to make an account.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={beampadInstallUrl("home_hero")} target="_blank" rel="noopener" className="btn btn-primary">
                  Get BeamPad — free
                </a>
                <Link href="#apps" className="btn btn-dark">
                  See all four apps
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
                <img src={founder.photoSmall} alt={founder.photoAlt} width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2 ring-white/15" />
                <p>
                  Designed, built and supported by{" "}
                  <Link href="/about" className="font-semibold text-paper underline decoration-white/25 underline-offset-4 hover:decoration-white">
                    {founder.name}
                  </Link>
                </p>
              </div>
            </div>

            <div className="mebs-rise card-dark p-3 sm:p-4" style={{ animationDelay: "120ms" }}>
              <Shot shot={hero} priority caption={false} dark sizes="(min-width: 1024px) 560px, 100vw" />
              <div className="flex flex-wrap items-center justify-between gap-4 px-2 pb-1 pt-5">
                <div className="flex items-center gap-3">
                  <AppIcon app={beampad} size={44} priority />
                  <div>
                    <p className="text-[0.9375rem] font-semibold">{beampad.name}</p>
                    <p className="text-xs text-white/55">Flagship app · Free on Google Play</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href="/apps/beampad/video" className="btn btn-dark btn-sm">
                    Watch the video
                  </Link>
                  <Link href="/apps/beampad" className="btn btn-dark btn-sm">
                    How it works
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Apps */}
        <section id="apps" aria-labelledby="apps-heading" className="scroll-mt-16 bg-paper py-20 md:py-28">
          <Container>
            <SectionHeading
              id="apps-heading"
              eyebrow="The apps"
              title="Four apps on Google Play. Each one does its job properly."
              lede={`All four are published by ${site.playDeveloper}, free to install, and built natively for Android in Kotlin.`}
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {liveApps.map((app) => (
                <article key={app.slug} className="card card-hover flex flex-col p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <AppIcon app={app} size={64} />
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold leading-tight tracking-[-0.015em]">
                        <Link href={`/apps/${app.slug}`} className="hover:text-brand-strong">
                          {app.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted">{app.category} · Android</p>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-[#33334a]">{app.summary}</p>
                  <ul className="mt-5 space-y-2 text-sm text-[#33334a]">
                    {app.highlights.slice(0, 3).map((item) => (
                      <Check key={item}>{item}</Check>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                    <Link href={`/apps/${app.slug}`} className="btn btn-light btn-sm">
                      Learn more
                    </Link>
                    <a href={playUrl(app.packageId!, `home_card_${app.slug}`)} target="_blank" rel="noopener" className="btn btn-sm text-brand-strong hover:bg-brand-soft">
                      Get it on Google Play →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* BeamPad spotlight */}
        <section aria-labelledby="beampad-spotlight" className="bg-canvas py-20 md:py-28">
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                id="beampad-spotlight"
                eyebrow="Flagship · BeamPad"
                title="Your phone is the TV keyboard you already own."
                lede="BeamPad registers your Android phone as a Bluetooth keyboard, trackpad and remote. The TV sees an ordinary keyboard — so there is nothing to install on it, and no Wi-Fi needed."
              />
              <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
                <PlayBadge href={beampadInstallUrl("home_spotlight")} appName="BeamPad" />
                <Link href="/apps/beampad" className="text-sm font-semibold text-brand-strong underline decoration-brand/30 underline-offset-4">
                  Full BeamPad guide
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {spotlight.map((item) => (
                <div key={item.title} className="card overflow-hidden">
                  <div className="bg-ink px-6 pt-6">
                    <img
                      src={beampad.shots![item.shot].src}
                      alt={beampad.shots![item.shot].alt}
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto -mb-24 h-auto w-full max-w-[220px] rounded-t-2xl"
                    />
                  </div>
                  <div className="relative bg-paper p-6">
                    <h3 className="text-lg font-bold tracking-[-0.01em]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <div className="card p-6">
                <p className="chip bg-emerald-50 text-emerald-700">Works with</p>
                <ul className="mt-4 space-y-2 text-sm text-[#33334a]">
                  {compatibility.works.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="card p-6">
                <p className="chip bg-amber-50 text-amber-700">Depends on the model</p>
                <ul className="mt-4 space-y-2 text-sm text-[#33334a]">
                  {compatibility.limited.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="card p-6">
                <p className="chip bg-rose-50 text-rose-700">Not supported</p>
                <ul className="mt-4 space-y-2 text-sm text-[#33334a]">
                  {compatibility.no.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  The TV must accept a standard Bluetooth keyboard. Bluetooth audio support alone is not enough.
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
                All guides
              </Link>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredGuides.map((guide) => (
                <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card card-hover group flex flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">BeamPad · {readingMinutes(guide)} min read</p>
                  <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em] group-hover:text-brand-strong">{guide.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{guide.excerpt}</p>
                  <span className="mt-auto pt-5 text-sm font-semibold text-ink">Read the guide →</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Founder */}
        <section aria-labelledby="founder-heading" className="hero-backdrop py-20 text-paper md:py-28">
          <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
            <img
              src={founder.photo}
              alt={founder.photoAlt}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-md rounded-2xl ring-1 ring-white/10"
            />
            <div>
              <p className="eyebrow eyebrow-dark">Who is behind MEBS</p>
              <h2 id="founder-heading" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] md:text-[2.5rem]">
                Made by {founder.name}, in Freetown.
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/70">
                <p>
                  {site.name} — {site.legalName} — is the studio of {founder.name}, an Android developer in {site.location}.
                  Mohamed designs, codes, publishes and supports every app, under the {site.playDeveloper} account on Google Play.
                </p>
                <p>
                  That is also why the guides on this site exist: they are written by the person who built the app, from the
                  problems users actually write in about.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/45">Apps on Google Play</dt>
                  <dd className="mt-1 text-2xl font-bold">{liveApps.length}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/45">Based in</dt>
                  <dd className="mt-1 text-lg font-semibold">Freetown, SL</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/45">Publishes as</dt>
                  <dd className="mt-1 text-lg font-semibold">{site.playDeveloper}</dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="btn btn-dark">About the studio</Link>
                <a href={`mailto:${site.email}`} className="btn btn-dark">Email Mohamed</a>
              </div>
            </div>
          </Container>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-heading" className="bg-paper py-20 md:py-28">
          <Container>
            <SectionHeading id="principles-heading" eyebrow="How the apps are made" title="Four rules every MEBS app follows." />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((item, index) => (
                <div key={item.title} className="card p-6">
                  <span className="text-sm font-semibold tabular-nums text-brand">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-canvas p-6 sm:flex-row sm:items-center md:p-8">
              <div className="flex items-center gap-4">
                <AppIcon app={beampad} size={56} />
                <div>
                  <p className="text-lg font-bold tracking-[-0.01em]">Start with BeamPad</p>
                  <p className="text-sm text-muted">Free on Google Play. Type on your TV from your Android phone over Bluetooth.</p>
                </div>
              </div>
              <PlayBadge href={beampadInstallUrl("home_footer_cta")} appName="BeamPad" />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
