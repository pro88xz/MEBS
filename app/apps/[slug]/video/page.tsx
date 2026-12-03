import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppIcon";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { PlayBadge } from "@/components/PlayBadge";
import { ShotRail } from "@/components/Shot";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Check, Container, ImageLicenses, JsonLd, SectionHeading } from "@/components/ui";
import { VideoEmbed } from "@/components/VideoEmbed";
import { liveAppBySlug, liveApps, playUrl } from "@/lib/apps";
import { guideBySlug } from "@/lib/guides";
import { site } from "@/lib/site";
import { videoPagePath, videoSchema, videoThumbnail, youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/video";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return liveApps.filter((app) => app.video && app.packageId).map((app) => ({ slug: app.slug }));
}

/** Title tags and the page's own copy, per app with a video. */
const copy: Record<string, { seoTitle: string; metaDescription: string; lede: string; about: string[]; guides: string[] }> = {
  beampad: {
    seoTitle: "BeamPad Video: Your Phone as a Bluetooth TV Remote",
    metaDescription:
      "Watch BeamPad, the free Android app that turns your phone into a Bluetooth remote for smart TVs and PCs, with a keyboard and trackpad and no Wi-Fi needed.",
    lede: "The free Android app that turns your phone into a Bluetooth remote, keyboard and trackpad for your TV — with no Wi-Fi and nothing to install on the TV.",
    about: [
      "BeamPad presents your Android phone to a TV, streaming box or computer as a standard Bluetooth keyboard and mouse. The TV treats it like any wireless remote or keyboard, so there is no TV app to install, no account and no shared Wi-Fi network.",
      "Pair it once from the TV's Bluetooth or accessories menu, then use the remote screen for the D-pad, volume, channels, Home and Back, type searches and Wi-Fi passwords with your phone's own keyboard, and move a pointer with the trackpad.",
      "It works with devices that accept Bluetooth keyboards, including Google TV, Android TV and Fire TV devices, and Windows, Mac and ChromeOS computers. Samsung and LG support depends on the model, and Roku does not accept Bluetooth keyboards.",
    ],
    guides: ["type-wifi-password-on-smart-tv", "use-android-phone-as-tv-keyboard", "use-the-keyboard-on-your-mobile-device-android-tv"],
  },
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const app = liveAppBySlug(slug);
  const text = copy[slug];
  if (!app?.video || !text) return {};
  const url = `${site.url}${videoPagePath(app)}`;
  return {
    title: text.seoTitle,
    description: text.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "video.other",
      title: app.video.title,
      description: text.metaDescription,
      url,
      images: [{ url: videoThumbnail(app), width: 1280, height: 720, alt: `${app.video.title} — video thumbnail` }],
      videos: [{ url: youtubeEmbedUrl(app.video), width: 1280, height: 720 }],
    },
    twitter: { card: "summary_large_image", title: app.video.title, description: text.metaDescription, images: [videoThumbnail(app)] },
  };
}

export default async function AppVideoPage({ params }: Params) {
  const { slug } = await params;
  const app = liveAppBySlug(slug);
  const text = copy[slug];
  if (!app?.video || !app.packageId || !text) notFound();

  const video = app.video;
  const campaign = `video_${app.slug}`;
  const href = playUrl(app.packageId, campaign, "video_page");
  const schema = videoSchema(app);
  const relatedGuides = text.guides.map((guideSlug) => guideBySlug(guideSlug)).filter((guide) => guide !== undefined);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <ImageLicenses images={[{ src: videoThumbnail(app), caption: `${video.title} — video thumbnail` }]} />
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Apps", href: "/#apps" },
          { name: app.shortName, href: `/apps/${app.slug}` },
          { name: "Video", href: videoPagePath(app) },
        ]}
        eyebrow={
          <span className="flex items-center gap-3 normal-case tracking-normal">
            <AppIcon app={app} size={40} priority />
            <span className="text-sm font-semibold text-white/85">{app.shortName} video · Free on Google Play</span>
          </span>
        }
        title={video.title}
        lede={text.lede}
      >
        <VideoEmbed video={video} poster={videoThumbnail(app)} priority dark />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <PlayBadge href={href} appName={app.shortName} />
          <Link href={`/apps/${app.slug}`} className="text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-paper">
            What {app.shortName} does
          </Link>
          <a href={youtubeWatchUrl(video)} target="_blank" rel="noopener" className="text-sm font-semibold text-white/60 underline decoration-white/20 underline-offset-4 hover:text-paper">
            Watch on YouTube
          </a>
        </div>
      </PageHero>

      <main className="bg-paper">
        <section aria-labelledby="about-video" className="py-16 md:py-24">
          <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
            <div>
              <SectionHeading id="about-video" eyebrow="About this video" title={`What ${app.shortName} does`} />
              <div className="prose-mebs mt-2 max-w-[66ch]">
                <p>{video.description}</p>
                {text.about.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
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

        {relatedGuides.length ? (
          <section aria-labelledby="video-guides" className="py-16 md:py-24">
            <Container>
              <SectionHeading id="video-guides" eyebrow="Guides" title={`Step by step with ${app.shortName}`} />
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {relatedGuides.map((guide) => (
                  <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card card-hover group flex flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug tracking-[-0.01em] group-hover:text-brand-strong">{guide.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{guide.excerpt}</p>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        ) : null}
      </main>

      <BeamPadBand campaign={campaign} />
      <SiteFooter />
    </>
  );
}
