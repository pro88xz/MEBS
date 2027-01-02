import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const title = "Nalipo";
const description = "Short videos and lives.";
const picture = "/images/apps/nalipo/nalipo-icon.png";

/** What other apps show for a link that leads to nobody. A real host's page replaces all of it. */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, siteName: "Nalipo", type: "website", images: [picture] },
  twitter: { card: "summary", title, description, images: [picture] },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

export default function LiveLayout({ children }: { children: ReactNode }) {
  return children;
}
