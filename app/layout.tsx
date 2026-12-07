import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/ui";
import { organizationSchema, personSchema, site } from "@/lib/site";
import "./globals.css";

// Inter is self-hosted (OFL, see app/fonts/LICENSE-Inter.txt): no third-party
// request at runtime, nothing to block rendering, and no layout shift.
const inter = localFont({
  src: [{ path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "MEBS is an independent Android studio in Freetown, Sierra Leone, making BeamPad, Morpho, Search and Via — focused apps published on Google Play as MEBS Software.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MEBS — Android apps by Mohameds Engineering and Build Studio",
    template: "%s | MEBS",
  },
  description,
  applicationName: site.name,
  authors: [{ name: "Mohamed Bangura", url: `${site.url}/about` }],
  creator: "Mohamed Bangura",
  publisher: site.legalName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "MEBS — Android apps by Mohameds Engineering and Build Studio",
    description,
    url: site.url,
    siteName: site.name,
    images: [{ url: "/images/og/mebs.png", width: 1200, height: 630, alt: "MEBS — focused Android apps: BeamPad, Morpho, Search and Via" }],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEBS — Android apps by Mohameds Engineering and Build Studio",
    description,
    images: ["/images/og/mebs.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    personSchema,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: [site.legalName, site.playDeveloper, "mebs.app"],
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
