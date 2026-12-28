import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";
import { orbit } from "@/lib/orbit";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Orbit legal centre",
  description: "Privacy Policy, Terms of Service and account deletion for the Orbit Android app.",
  alternates: { canonical: `${site.url}/orbit` },
};

export default function OrbitLegalIndex() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "Orbit", href: "/orbit" }]}
        eyebrow={
          <span className="orbit-index-brand">
            <img
              src="/images/apps/orbit/orbit-logo.png"
              alt="Orbit"
              width={468}
              height={248}
              decoding="async"
              className="orbit-index-logo"
            />
            {`Orbit · ${orbit.packageId}`}
          </span>
        }
        title="Orbit legal centre"
        lede="Privacy Policy, Terms of Service and account deletion for Orbit, operated by Mohameds Engineering and Build Studio."
      />
      <main className="bg-paper">
        <Container className="py-16 md:py-24">
          <ul className="grid gap-5 md:grid-cols-2">
            <li>
              <Link href={orbit.privacyPath} className="card card-hover flex h-full flex-col p-6">
                <span className="text-lg font-semibold tracking-[-0.01em]">Privacy Policy</span>
                <span className="mt-2 text-sm leading-relaxed text-muted">What Orbit collects, who processes it, and how to delete an account.</span>
              </Link>
            </li>
            <li>
              <Link href={orbit.termsPath} className="card card-hover flex h-full flex-col p-6">
                <span className="text-lg font-semibold tracking-[-0.01em]">Terms of Service</span>
                <span className="mt-2 text-sm leading-relaxed text-muted">The rules for accounts, original videos, live streaming and enforcement.</span>
              </Link>
            </li>
          </ul>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
