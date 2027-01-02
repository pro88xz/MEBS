import type { Metadata } from "next";
import { NalipoLegal } from "@/components/NalipoLegal";
import { nalipo } from "@/lib/nalipo";
import { nalipoPrivacy } from "@/lib/nalipo-legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: nalipoPrivacy.title,
  description: nalipoPrivacy.lede,
  alternates: { canonical: `${site.url}${nalipo.privacyPath}` },
  openGraph: {
    title: `${nalipoPrivacy.title} | MEBS`,
    description: nalipoPrivacy.lede,
    url: `${site.url}${nalipo.privacyPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function NalipoPrivacyPage() {
  return <NalipoLegal doc={nalipoPrivacy} />;
}
