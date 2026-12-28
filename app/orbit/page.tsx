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
  description: "Privacy Policy, Terms of Service, Community Guidelines, child safety standards and account deletion for the Orbit Android app.",
  alternates: { canonical: `${site.url}/orbit` },
};

const cards = [
  { href: orbit.privacyPath, title: "Privacy Policy", text: "What Orbit collects and why, who can see it, how long it is kept, and your rights." },
  { href: orbit.termsPath, title: "Terms of Service", text: "Your account, your videos, lives, copyright, decisions and appeals." },
  { href: orbit.guidelinesPath, title: "Community Guidelines", text: "What is welcome on Orbit, what is not, and what happens when a rule is broken." },
  { href: orbit.childSafetyPath, title: "Child safety standards", text: "Zero tolerance for child sexual abuse and exploitation, and how to report a concern." },
  { href: orbit.intimateImagesPath, title: "Intimate image removal", text: "Ask us to remove intimate images shared without consent. You do not need an account." },
  { href: orbit.deletionPath, title: "Delete your account", text: "How to delete your account and data in the app or by email, and what may remain." },
];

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
        lede="How Orbit handles your data, what we ask of everyone who uses it, and where to get help. Published by Mohameds Engineering and Build Studio."
      />
      <main className="bg-paper">
        <Container className="py-16 md:py-24">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <li key={card.href}>
                <Link href={card.href} className="card card-hover flex h-full flex-col p-6">
                  <span className="text-lg font-semibold tracking-[-0.01em]">{card.title}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{card.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[66ch] leading-relaxed text-muted">
            Questions, reports and legal notices:{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-strong underline underline-offset-4">{site.email}</a>.
            Version {orbit.version}, effective {orbit.effective}.
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
