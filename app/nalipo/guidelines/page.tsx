import type { Metadata } from "next";
import { NalipoLegal } from "@/components/NalipoLegal";
import { nalipo } from "@/lib/nalipo";
import { nalipoGuidelines } from "@/lib/nalipo-guidelines";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: nalipoGuidelines.title,
  description: nalipoGuidelines.lede,
  alternates: { canonical: `${site.url}${nalipo.guidelinesPath}` },
  openGraph: {
    title: `${nalipoGuidelines.title} | MEBS`,
    description: nalipoGuidelines.lede,
    url: `${site.url}${nalipo.guidelinesPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function NalipoGuidelinesPage() {
  return <NalipoLegal doc={nalipoGuidelines} />;
}
