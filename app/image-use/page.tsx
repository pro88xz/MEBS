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
  title: "Copyright, brand assets and image use",
  description:
    "The MEBS logo and app icons are protected brand assets: any use without prior written permission is prohibited. Ownership of screenshots, photos and guides, how to request permission and how to report misuse.",
  alternates: { canonical: `${site.url}/image-use` },
};

const sections: PolicySection[] = [
  {
    heading: "Ownership",
    paragraphs: [
      `The MEBS logo, the BeamPad, Morpho, Search and Via app icons, screenshots, store graphics, illustrations, written guides and other content on ${site.url.replace("https://", "")} are owned by ${site.legalName} (“MEBS”) and protected by copyright and trademark law. Photographs of ${founder.name} are owned by ${founder.name}. All rights are reserved.`,
      "Search engines are allowed to index these images so people can find MEBS and its apps. Being indexed, or appearing in image search results, does not place an image in the public domain and does not grant anyone a licence to copy, download, modify or reuse it.",
      "Each image file carries its copyright notice, creator, credit line and a link to this page in its embedded IPTC/XMP metadata. Removing or altering that rights information is prohibited.",
    ],
  },
  {
    heading: "Brand assets: use strictly prohibited without permission",
    paragraphs: [
      "The MEBS name and logo, the app names BeamPad, Morpho and Via, the app icons, and the distinctive design of the apps and their store listings are MEBS brand assets. Any use, reproduction, modification or display of a MEBS brand asset is strictly prohibited unless MEBS has given you prior written permission for that specific use.",
      "Permission, when given, is limited to the use described in writing, can be withdrawn at any time, and never makes you a partner of, or endorsed by, MEBS.",
    ],
    bullets: [
      { text: "Do not use a MEBS logo or app icon on any website, app, app listing, advertisement, product, video thumbnail or social media profile." },
      { text: "Do not alter, recolour, crop, animate, distort, combine or redraw a MEBS logo or app icon, or create anything confusingly similar to it." },
      { text: "Do not use MEBS brand assets, or anything similar, as part of your own trademark, company name, app name, domain name or social media handle." },
      { text: "Do not use MEBS brand assets in a way that suggests partnership, sponsorship, endorsement or official status." },
      { text: "Do not use MEBS brand assets in connection with copycat, modded, repackaged or fake versions of a MEBS app, or with content that is misleading, unlawful or disparaging." },
      { text: "Do not sell, distribute or include MEBS brand assets in icon packs, templates, mock-ups, stock-image or asset collections." },
    ],
  },
  {
    heading: "Screenshots, photos and guides",
    bullets: [
      { text: "Screenshots, store graphics and photographs may not be copied, downloaded for reuse, modified, re-hosted or republished without prior written permission." },
      { text: "Photographs of Mohamed Bangura may not be used for any purpose without prior written permission." },
      { text: "Guides may not be republished in whole or in substantial part, translated, or rewritten as your own content." },
      { text: "MEBS content, images and guides may not be used to train, fine-tune or evaluate artificial-intelligence or machine-learning models." },
    ],
  },
  {
    heading: "What you may do without asking",
    bullets: [
      { text: "Link to any page on this site, or to a MEBS app's official Google Play listing, and share those links in articles, forums, social media and messages." },
      { text: "Refer to a MEBS app by its name in plain text to identify it accurately — for example, “BeamPad on Google Play” — without logos, icons or stylised lettering." },
      { text: "Quote a sentence or two from a guide, with attribution to MEBS and a link to the guide." },
    ],
  },
  {
    heading: "Third-party trademarks",
    paragraphs: [
      "Google Play and the Google Play logo are trademarks of Google LLC. Android, Google TV and Chromecast are trademarks of Google LLC. Fire TV is a trademark of Amazon.com, Inc. or its affiliates. Samsung, LG, Sony, TCL, Hisense, Philips, NVIDIA, Apple TV and Roku are trademarks of their respective owners. They are mentioned on this site only to describe compatibility; MEBS is not affiliated with or endorsed by these companies.",
    ],
  },
  {
    heading: "Asking for permission",
    paragraphs: [
      `To request permission — for press coverage, an app directory listing, a partnership or any other use — email ${site.email} with exactly what you want to use, where it will appear, and for how long. Do not use any MEBS brand asset until you have received written approval. MEBS may decline any request.`,
    ],
  },
  {
    heading: "Reporting misuse",
    paragraphs: [
      `If you find a MEBS logo, app icon, screenshot, photo or guide used without permission — including copycat apps, fake listings or impersonating accounts — email ${site.email} with the address where it appears. MEBS enforces its rights, including through takedown and trademark complaints to hosting providers, search engines, social networks and app stores such as Google Play.`,
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "This page may be updated as the site and the apps change. The effective date above shows the current version. Written permission granted under an earlier version continues only for the use it described.",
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
          { name: "Brand and image use", href: "/image-use" },
        ]}
        eyebrow={`Legal · Effective ${EFFECTIVE}`}
        title="Copyright, brand assets and image use"
        lede="The logo, app icons, screenshots, photos and guides on this site belong to MEBS. Using them requires prior written permission."
      />
      <main className="bg-paper">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <article id="permission" className="min-w-0 max-w-[72ch] scroll-mt-24">
            <div role="note" className="mb-12 rounded-2xl border border-rose-200 bg-rose-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rose-700">Brand assets notice</p>
              <p className="mt-2 text-[1.0625rem] font-semibold leading-relaxed text-ink">
                The MEBS logo and the BeamPad, Morpho, Search and Via app icons are protected brand assets. Any use,
                reproduction or modification of them is strictly prohibited without prior written permission from MEBS.
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                Their appearance in search results does not grant permission. Requests:{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand-strong underline underline-offset-4">{site.email}</a>
              </p>
            </div>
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
