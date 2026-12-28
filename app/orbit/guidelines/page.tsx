import type { Metadata } from "next";
import { OrbitLegal } from "@/components/OrbitLegal";
import { orbit } from "@/lib/orbit";
import { orbitGuidelines } from "@/lib/orbit-guidelines";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: orbitGuidelines.title,
  description: orbitGuidelines.lede,
  alternates: { canonical: `${site.url}${orbit.guidelinesPath}` },
  openGraph: {
    title: `${orbitGuidelines.title} | MEBS`,
    description: orbitGuidelines.lede,
    url: `${site.url}${orbit.guidelinesPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function OrbitGuidelinesPage() {
  return <OrbitLegal doc={orbitGuidelines} />;
}
