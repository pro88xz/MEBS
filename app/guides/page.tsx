import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides for Android apps and devices",
  description: "Practical guides from MEBS on Android utilities, local media playback, Bluetooth TV input and mobile productivity.",
  alternates: { canonical: `${site.url}/guides` },
  openGraph: {
    title: "MEBS Guides",
    description: "Practical guides for Android apps and devices.",
    url: `${site.url}/guides`,
    images: [{ url: "/mebs-og.png", width: 1200, height: 630, alt: "MEBS Guides" }]
  }
};

export default function GuidesIndex() {
  return (
    <>
      <SiteHeader />
      <PageHeader eyebrow="MEBS field guides" title="Useful answers. Clear instructions." lede="Practical guidance for Android apps, devices and everyday digital tasks, written around the products we build." />
      <main className="bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-x-12 gap-y-0 md:grid-cols-2">
            {guides.map((guide, index) => (
              <article key={guide.slug} className="border-t border-ink/20 py-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite">{guide.app === "beampad" ? "BeamPad" : guide.app === "morpho" ? "Morpho" : "Via"} · {guide.readingMinutes} min read</p>
                <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                  <Link href={`/guides/${guide.slug}`} className="hover:underline">{guide.title}</Link>
                </h2>
                <p className="mt-4 max-w-[58ch] leading-relaxed text-graphite">{guide.excerpt}</p>
                <Link href={`/guides/${guide.slug}`} className="mt-6 inline-flex text-sm font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Read guide</Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
