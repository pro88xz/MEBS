import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage, LegalShell, legalMetadata } from "@/components/LegalPage";
import { appBySlug, liveApps } from "@/lib/apps";
import { legalDoc, legalSlugs } from "@/lib/legal";
import { EFFECTIVE_DATE, buildPolicy } from "@/lib/privacy";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set([...liveApps.map((app) => app.slug), ...legalSlugs("privacy")]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  if (legalDoc("privacy", slug)) return legalMetadata("privacy", slug);
  const app = appBySlug(slug);
  if (!app) return {};
  return {
    title: `${app.shortName} privacy policy`,
    description: `What ${app.shortName} for Android does with your data, what it does not, which third parties are involved and how to exercise your rights.`,
    alternates: { canonical: `${site.url}/privacy/${app.slug}` },
  };
}

export default async function AppPrivacyPage({ params }: Params) {
  const { slug } = await params;
  if (legalDoc("privacy", slug)) return <LegalPage kind="privacy" slug={slug} />;

  const app = appBySlug(slug);
  if (!app || app.status !== "live") notFound();

  return (
    <LegalShell
      kind="privacy"
      slug={slug}
      title={`${app.shortName} privacy policy`}
      lede={`What ${app.shortName} does with your data, and what it does not.`}
      effective={EFFECTIVE_DATE}
      sections={buildPolicy(app)}
    />
  );
}
