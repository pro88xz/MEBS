import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";
import { nalipo } from "@/lib/nalipo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nalipo legal centre",
  description: "Privacy Policy, Terms of Service, Community Guidelines, child safety standards and account deletion for the Nalipo Android app.",
  alternates: { canonical: `${site.url}/nalipo` },
};

const cards = [
  { href: nalipo.privacyPath, title: "Privacy Policy", text: "What Nalipo collects and why, who can see it, how long it is kept, and your rights." },
  { href: nalipo.termsPath, title: "Terms of Service", text: "Your account, your videos, lives, copyright, decisions and appeals." },
  { href: nalipo.guidelinesPath, title: "Community Guidelines", text: "What is welcome on Nalipo, what is not, and what happens when a rule is broken." },
  { href: nalipo.childSafetyPath, title: "Child safety standards", text: "Zero tolerance for child sexual abuse and exploitation, and how to report a concern." },
  { href: nalipo.intimateImagesPath, title: "Intimate image removal", text: "Ask us to remove intimate images shared without consent. You do not need an account." },
  { href: nalipo.deletionPath, title: "Delete your account", text: "How to delete your account and data in the app or by email, and what may remain." },
];

export default function NalipoLegalIndex() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ name: "Nalipo", href: "/nalipo" }]}
        eyebrow={
          <span className="nalipo-index-brand">
            <img
              src="/images/apps/nalipo/nalipo-icon.png"
              alt="Nalipo"
              width={512}
              height={512}
              decoding="async"
              className="nalipo-index-logo"
            />
            {`Nalipo, formerly ${nalipo.formerName} · ${nalipo.packageId}`}
          </span>
        }
        title="Nalipo legal centre"
        lede="How Nalipo handles your data, what we ask of everyone who uses it, and where to get help. Published by Mohameds Engineering and Build Studio."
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
            Version {nalipo.version}, effective {nalipo.effective}.
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
