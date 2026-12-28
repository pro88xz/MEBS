import type { Metadata } from "next";
import { OrbitLegal } from "@/components/OrbitLegal";
import { orbit } from "@/lib/orbit";
import { orbitTerms } from "@/lib/orbit-legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: orbitTerms.title,
  description: orbitTerms.lede,
  alternates: { canonical: `${site.url}${orbit.termsPath}` },
  openGraph: {
    title: `${orbitTerms.title} | MEBS`,
    description: orbitTerms.lede,
    url: `${site.url}${orbit.termsPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function OrbitTermsPage() {
  return <OrbitLegal doc={orbitTerms} />;
}
