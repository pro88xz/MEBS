/**
 * Canonical public identity for URLs and structured data.
 * Production must remain correct even if NEXT_PUBLIC_SITE_URL is unset.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

const url = (configuredSiteUrl || "https://mebs.app").replace(/\/$/, "");

/**
 * Last substantive update to the site's static pages (home, about, legal).
 * Full ISO 8601 date-time with a time zone: Google rejects a bare date in
 * ProfilePage dateModified ("Invalid datetime value"). Bump it when those pages change.
 */
export const SITE_UPDATED = "2026-12-07T00:00:00+00:00";

export const site = {
  name: "MEBS",
  legalName: "Mohameds Engineering and Build Studio",
  location: "Freetown, Sierra Leone",
  email: "mebssoftware9@gmail.com",
  playDeveloper: "MEBS Software",
  playDeveloperUrl: "https://play.google.com/store/apps/dev?id=9192162969384151033",
  url,
  logo: `${url}/icon-512.png`,
} as const;

/** The person behind the studio. Used for bylines, the About page and schema. */
export const founder = {
  name: "Mohamed Bangura",
  role: "Founder and Android developer",
  photo: "/images/team/mohamed-bangura.jpg",
  photoSmall: "/images/team/mohamed-bangura-320.webp",
  photoAlt: "Mohamed Bangura, founder of MEBS, at the MEBS studio desk in Freetown",
  profileUrl: `${url}/about`,
  shortBio:
    "Mohamed Bangura is the founder of MEBS and the developer of BeamPad, Morpho, Search and Via. Mohamed designs, builds, publishes and supports every MEBS app from Freetown, Sierra Leone.",
  knowsAbout: [
    "Android app development",
    "Kotlin",
    "Jetpack Compose",
    "Bluetooth HID",
    "Smart TV input",
    "PDF and file conversion",
    "Android media playback",
    "Mobile web browsers",
  ],
} as const;

/**
 * Rights metadata for every image the site publishes. Google Images reads these
 * fields (license, acquireLicensePage, creditText, copyrightNotice, creator)
 * and shows them beside the image; the same notice is embedded in each file's
 * IPTC/XMP metadata. Indexing an image does not license it to anyone.
 */
export const IMAGE_USE_URL = `${url}/image-use`;

export function imageObject(src: string, caption: string, owner: "studio" | "founder" = "studio") {
  const absolute = src.startsWith("http") ? src : `${url}${src}`;
  return {
    "@type": "ImageObject",
    contentUrl: absolute,
    url: absolute,
    caption,
    license: IMAGE_USE_URL,
    acquireLicensePage: `${IMAGE_USE_URL}#permission`,
    creditText: owner === "founder" ? "Mohamed Bangura / MEBS" : "MEBS",
    copyrightNotice:
      owner === "founder" ? "© 2026 Mohamed Bangura. All rights reserved." : "© 2026 Mohameds Engineering and Build Studio. All rights reserved.",
    copyrightHolder: { "@id": owner === "founder" ? `${url}/about#mohamed-bangura` : `${url}/#organization` },
    creator: { "@id": owner === "founder" ? `${url}/about#mohamed-bangura` : `${url}/#organization` },
  };
}

export const personSchema = {
  "@type": "Person",
  "@id": `${url}/about#mohamed-bangura`,
  name: founder.name,
  jobTitle: founder.role,
  image: imageObject(founder.photo, founder.photoAlt, "founder"),
  url: founder.profileUrl,
  email: `mailto:${site.email}`,
  worksFor: { "@id": `${url}/#organization` },
  homeLocation: {
    "@type": "Place",
    name: site.location,
  },
  knowsAbout: founder.knowsAbout,
} as const;

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${url}/#organization`,
  name: site.legalName,
  alternateName: [site.name, site.playDeveloper],
  url,
  logo: { ...imageObject("/icon-512.png", "MEBS logo"), width: 512, height: 512 },
  email: site.email,
  founder: { "@id": `${url}/about#mohamed-bangura` },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Freetown",
    addressCountry: "SL",
  },
  sameAs: [site.playDeveloperUrl],
} as const;
