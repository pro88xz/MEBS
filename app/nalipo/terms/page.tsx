import type { Metadata } from "next";
import { NalipoLegal } from "@/components/NalipoLegal";
import { nalipo } from "@/lib/nalipo";
import { nalipoTerms } from "@/lib/nalipo-legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: nalipoTerms.title,
  description: nalipoTerms.lede,
  alternates: { canonical: `${site.url}${nalipo.termsPath}` },
  openGraph: {
    title: `${nalipoTerms.title} | MEBS`,
    description: nalipoTerms.lede,
    url: `${site.url}${nalipo.termsPath}`,
    locale: "en_GB",
    type: "article",
  },
};

export default function NalipoTermsPage() {
  return <NalipoLegal doc={nalipoTerms} />;
}
