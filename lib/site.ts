/**
 * Canonical public identity for URLs and structured data.
 * Production must remain correct even if NEXT_PUBLIC_SITE_URL is unset.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const site = {
  name: "MEBS",
  legalName: "Mohameds Engineering and Build Studio",
  location: "Freetown, Sierra Leone",
  email: "mebssoftware9@gmail.com",
  playDeveloper: "MEBS Software",
  url: (configuredSiteUrl || "https://mebs.app").replace(/\/$/, ""),
} as const;
