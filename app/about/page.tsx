import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About MEBS",
  description: "Meet Mohamed, the developer behind Mohameds Engineering and Build Studio, an independent Android software studio based in Freetown, Sierra Leone.",
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    title: "About MEBS",
    description: "The people, location and engineering work behind MEBS.",
    url: `${site.url}/about`,
    images: [{ url: "/mebs-og.png", width: 1200, height: 630, alt: "MEBS — Mohameds Engineering and Build Studio" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-ink text-paper">
        <div className="mx-auto max-w-5xl px-6 pb-24 pt-20 md:pt-28">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-ash">The studio</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-6xl">
            Built in Freetown. Shipped for Android.
          </h1>
          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="space-y-6 text-lg leading-relaxed text-ash md:col-span-8">
              <p>
                MEBS stands for {site.legalName}. It is an independent software studio based in {site.location}, founded and run by Mohamed Bangura.
              </p>
              <p>
                The studio designs, builds and publishes Android apps and games. Its work includes native Android development with Kotlin and Jetpack Compose, game development with Godot, and backend services built with Cloudflare Workers and Supabase where a product needs them.
              </p>
              <p>
                Products are released under the MEBS Software developer account on Google Play. Each app has its own product page, store listing and privacy information on this site.
              </p>
              <p>
                For product support, business enquiries or other questions, contact the studio directly by email.
              </p>
              <a href={`mailto:${site.email}`} className="inline-flex rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-85">
                Contact MEBS
              </a>
            </div>
            <dl className="space-y-6 md:col-span-3 md:col-start-10">
              <div className="border-t border-white/15 pt-4">
                <dt className="text-sm text-graphite">Founder</dt>
                <dd className="mt-1">Mohamed Bangura</dd>
              </div>
              <div className="border-t border-white/15 pt-4">
                <dt className="text-sm text-graphite">Location</dt>
                <dd className="mt-1">{site.location}</dd>
              </div>
              <div className="border-t border-white/15 pt-4">
                <dt className="text-sm text-graphite">Email</dt>
                <dd className="mt-1 break-words"><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></dd>
              </div>
              <div className="border-t border-white/15 pt-4">
                <dt className="text-sm text-graphite">Google Play publisher</dt>
                <dd className="mt-1">MEBS Software</dd>
              </div>
            </dl>
          </div>
          <p className="mt-16 text-sm text-ash"><Link href="/" className="underline underline-offset-4">Back to MEBS</Link></p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
