import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";
import { liveApps } from "@/lib/apps";
import { type LegalKind, legalDoc, legalLabels } from "@/lib/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service and legal documents",
  description: "Terms of service and privacy policies for BeamPad, Morpho, Search, Via and Orbit, published by Mohameds Engineering and Build Studio.",
  alternates: { canonical: `${site.url}/legal` },
};

export default function LegalIndex() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "Legal", href: "/legal" }]}
        eyebrow="Legal"
        title="Terms of service and privacy policies"
        lede={`Every MEBS app has its own terms and privacy policy. They are published by ${site.legalName}, ${site.location}.`}
      />
      <main className="bg-paper">
        <Container className="py-16 md:py-24">
          <div className="grid gap-5 md:grid-cols-2">
            {liveApps.map((app) => {
              const docs = (["terms", "privacy", "refund", "delete"] as LegalKind[]).filter(
                (kind) => kind === "privacy" || legalDoc(kind, app.slug),
              );
              return (
                <section key={app.slug} aria-labelledby={`legal-${app.slug}`} className="card p-6">
                  <div className="flex items-center gap-4">
                    <AppIcon app={app} size={48} />
                    <h2 id={`legal-${app.slug}`} className="text-lg font-semibold tracking-[-0.01em]">{app.name}</h2>
                  </div>
                  <ul className="mt-5 divide-y divide-line border-t border-line">
                    {docs.map((kind) => (
                      <li key={kind}>
                        <Link href={`/${kind}/${app.slug}`} className="flex items-center justify-between py-3.5 text-[0.9375rem] hover:text-brand-strong">
                          {legalLabels[kind]}
                          <span aria-hidden="true" className="text-subtle">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
          <section aria-labelledby="legal-orbit" className="card mt-5 p-6">
            <h2 id="legal-orbit" className="text-lg font-semibold tracking-[-0.01em]">Orbit</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Privacy Policy, Terms of Service and account deletion for the Orbit Android app.
            </p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              <li>
                <Link href="/orbit/privacy" className="flex items-center justify-between py-3.5 text-[0.9375rem] hover:text-brand-strong">
                  Privacy policy
                  <span aria-hidden="true" className="text-subtle">→</span>
                </Link>
              </li>
              <li>
                <Link href="/orbit/terms" className="flex items-center justify-between py-3.5 text-[0.9375rem] hover:text-brand-strong">
                  Terms of service
                  <span aria-hidden="true" className="text-subtle">→</span>
                </Link>
              </li>
              <li>
                <Link href="/orbit/privacy#account-deletion" className="flex items-center justify-between py-3.5 text-[0.9375rem] hover:text-brand-strong">
                  Delete your account
                  <span aria-hidden="true" className="text-subtle">→</span>
                </Link>
              </li>
            </ul>
          </section>
          <Link href="/image-use" className="card card-hover mt-5 flex items-center justify-between gap-6 p-6">
            <span>
              <span className="block text-lg font-semibold tracking-[-0.01em]">Copyright, brand assets and image use</span>
              <span className="mt-1 block text-sm text-muted">The MEBS logo and app icons may not be used without prior written permission. Ownership of screenshots, photos and guides.</span>
            </span>
            <span aria-hidden="true" className="text-subtle">→</span>
          </Link>
          <p className="mt-12 max-w-[66ch] leading-relaxed text-muted">
            Legal questions or requests: <a href={`mailto:${site.email}`} className="font-semibold text-brand-strong underline underline-offset-4">{site.email}</a>.
            Purchases made in the apps are processed by Google Play and are also subject to the Google Play Terms of Service.
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
