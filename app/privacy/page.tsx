import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { BeamPadBand } from "@/components/BeamPadBand";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";
import { liveApps } from "@/lib/apps";
import { EFFECTIVE_DATE } from "@/lib/privacy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policies",
  description: `Privacy policies for BeamPad, Morpho, Search and Via — one per app, saying exactly what each app does with your data. No accounts and no analytics SDKs.`,
  alternates: { canonical: `${site.url}/privacy` },
};

export default function PrivacyIndex() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "Privacy policies", href: "/privacy" }]}
        eyebrow={`Privacy policies · Effective ${EFFECTIVE_DATE}`}
        title="One privacy policy per app, saying exactly what it does."
        lede="None of the MEBS apps on Google Play has an account or an analytics SDK. Rather than one policy that hedges, each app has its own that lists precisely what leaves your phone, when, and to whom."
      />
      <main className="bg-paper">
        <Container className="py-16 md:py-24">
          <ul className="grid gap-5 md:grid-cols-2">
            {liveApps.map((app) => (
              <li key={app.slug}>
                <Link href={`/privacy/${app.slug}`} className="card card-hover flex h-full items-start gap-5 p-6">
                  <AppIcon app={app} size={56} />
                  <span>
                    <span className="block text-lg font-semibold tracking-[-0.01em]">{app.shortName} privacy policy</span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">
                      {[
                        app.data.cloudProcessing && "Online tools send the chosen file for processing",
                        app.data.aiProcessing && "AI tools",
                        app.data.ads && "Ads on the free tier",
                        app.data.billing && "Google Play purchases",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[66ch] leading-relaxed text-muted">
            Privacy requests and questions: <a href={`mailto:${site.email}`} className="font-semibold text-brand-strong underline underline-offset-4">{site.email}</a>. Terms of service for each app are on the{" "}
            <Link href="/legal" className="font-semibold text-brand-strong underline underline-offset-4">legal page</Link>.
            Nalipo has its own{" "}
            <Link href="/nalipo/privacy" className="font-semibold text-brand-strong underline underline-offset-4">privacy policy</Link>
            ,{" "}
            <Link href="/nalipo/terms" className="font-semibold text-brand-strong underline underline-offset-4">terms of service</Link>
            {" "}and{" "}
            <Link href="/nalipo/guidelines" className="font-semibold text-brand-strong underline underline-offset-4">community guidelines</Link>.
          </p>
        </Container>
      </main>
      <BeamPadBand campaign="privacy_index" />
      <SiteFooter />
    </>
  );
}
