import type { Metadata } from "next";
import { LegalBody, LegalToc } from "@/components/LegalBody";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";
import type { PolicySection } from "@/lib/privacy";
import { founder, site } from "@/lib/site";

const EFFECTIVE = "28 November 2026";

export const metadata: Metadata = {
  title: "Copyright and image use",
  description:
    "Who owns the app icons, screenshots, photos and text on mebs.app, what you may and may not do with them, how to ask for permission and how to report misuse.",
  alternates: { canonical: `${site.url}/image-use` },
};

const sections: PolicySection[] = [
  {
    heading: "Ownership",
    paragraphs: [
      `The app icons, screenshots, store graphics, logos, illustrations, written guides and other content on ${site.url.replace("https://", "")} are owned by ${site.legalName} (“MEBS”) and protected by copyright. Photographs of ${founder.name} are owned by ${founder.name}. All rights are reserved.`,
      "Search engines are allowed to index these images so people can find MEBS and its apps. Being indexed or appearing in image search results does not place an image in the public domain and does not grant anyone a licence to copy, modify or reuse it.",
      "Each image file carries its copyright notice, creator, credit line and a link to this page in its embedded IPTC/XMP metadata. Removing or altering that rights information is itself prohibited.",
    ],
  },
  {
    heading: "Trademarks",
    paragraphs: [
      "MEBS, the MEBS logo, BeamPad, Morpho and Via, the app icons and the distinctive look of the apps' store listings are trademarks and trade dress of MEBS. You may not use them in a way that suggests an app, website, listing or service is made, endorsed or supported by MEBS when it is not.",
      "Google Play and the Google Play logo are trademarks of Google LLC. Android, Google TV and Chromecast are trademarks of Google LLC. Fire TV is a trademark of Amazon.com, Inc. or its affiliates. Samsung, LG, Sony, TCL, Hisense, Philips, NVIDIA, Apple TV and Roku are trademarks of their respective owners. They are mentioned on this site only to describe compatibility; MEBS is not affiliated with or endorsed by these companies.",
    ],
  },
  {
    heading: "What you may do without asking",
    bullets: [
      { text: "Link to any page on this site, and share its address on social media, in forums and in messages." },
      { term: "Editorial coverage and reviews", text: "Journalists, reviewers and bloggers writing about a MEBS app may show its icon and unmodified screenshots to identify and discuss that app, with the credit “© MEBS” and a link to the app's page on this site or its official Google Play listing." },
      { term: "App directories", text: "App directories may show a MEBS app's icon and unmodified screenshots on a listing for that app that links to its official Google Play listing." },
      { text: "Quote short passages from a guide, with attribution to MEBS and a link to the guide." },
    ],
  },
  {
    heading: "What you may not do",
    bullets: [
      { text: "Copy, modify, crop, recolour or re-host app icons, screenshots or store graphics for any other purpose." },
      { text: "Use MEBS images, names or icons in another app, app listing, website, advertisement or product, including “clone”, modded or repackaged versions of a MEBS app." },
      { text: "Use photographs of Mohamed Bangura for anything other than identifying Mohamed Bangura in genuine editorial coverage of MEBS." },
      { text: "Republish whole guides or substantial parts of them, or rewrite them as your own content." },
      { text: "Sell, sublicense or offer MEBS content in stock-image, template or asset collections." },
      { text: "Use MEBS content, images or guides to train, fine-tune or evaluate artificial-intelligence or machine-learning models without written permission." },
      { text: "Remove, obscure or alter copyright notices, credits or embedded rights metadata." },
    ],
  },
  {
    heading: "Asking for permission",
    paragraphs: [
      `For any use not covered above — including commercial use, partnerships or press kits in other sizes — email ${site.email} with what you want to use, where, and for how long. Permission is only valid in writing from MEBS and only for the use it describes.`,
    ],
  },
  {
    heading: "Reporting misuse",
    paragraphs: [
      `If you find MEBS content, app icons, screenshots or photos used without permission — including copycat apps or fake listings — email ${site.email} with the address where it appears. MEBS enforces its rights, including through takedown notices to hosting providers, search engines and app stores such as Google Play.`,
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "This page may be updated as the site and the apps change. The effective date above shows the current version. Permission granted in writing under an earlier version continues for the use it described.",
    ],
  },
];

export default function ImageUsePage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[
          { name: "Legal", href: "/legal" },
          { name: "Copyright and image use", href: "/image-use" },
        ]}
        eyebrow={`Legal · Effective ${EFFECTIVE}`}
        title="Copyright and image use"
        lede="The images and text on this site belong to MEBS. Here is what you may do with them, what you may not, and how to ask."
      />
      <main className="bg-paper">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <article id="permission" className="min-w-0 max-w-[72ch] scroll-mt-24">
            <LegalBody sections={sections} />
          </article>
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <LegalToc sections={sections} />
            </div>
          </aside>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
