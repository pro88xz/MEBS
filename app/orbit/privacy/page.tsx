import type { Metadata } from "next";
import { OrbitLegal } from "@/components/OrbitLegal";
import { orbit } from "@/lib/orbit";
import { orbitPrivacy } from "@/lib/orbit-legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: orbitPrivacy.title,
  description: orbitPrivacy.lede,
  alternates: { canonical: `${site.url}${orbit.privacyPath}` },
  openGraph: {
    title: `${orbitPrivacy.title} | MEBS`,
    description: orbitPrivacy.lede,
    url: `${site.url}${orbit.privacyPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function OrbitPrivacyPage() {
  return <OrbitLegal doc={orbitPrivacy} />;
}
