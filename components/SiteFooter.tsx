import Link from "next/link";
import { MebsMark } from "./MebsMark";
import { liveApps } from "@/lib/apps";
import { guides } from "@/lib/guides";
import { founder, site } from "@/lib/site";

const popularGuides = [
  "type-wifi-password-on-smart-tv",
  "use-phone-as-keyboard-fire-tv-stick",
  "use-phone-as-keyboard-mouse-android-tv",
  "control-smart-tv-from-phone-without-remote",
  "fix-tv-not-detecting-bluetooth-keyboard",
  "connect-bluetooth-keyboard-to-tv",
];

export function SiteFooter() {
  const featured = popularGuides
    .map((slug) => guides.find((guide) => guide.slug === slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));

  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-12 pt-16 sm:px-8 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${site.name} home`}>
            <MebsMark size={28} className="h-7 w-7" />
            <span className="text-[0.9375rem] font-semibold tracking-[0.24em]">MEBS</span>
          </Link>
          <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-white/60">
            {site.legalName}. An independent Android software studio in {site.location}, founded by{" "}
            <Link href="/about" className="text-white/85 underline decoration-white/25 underline-offset-4 hover:decoration-white">
              {founder.name}
            </Link>
            .
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-block text-sm text-white/85 underline decoration-white/25 underline-offset-4 hover:decoration-white"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Apps" className="md:col-span-2">
          <p className="meta uppercase !text-white/45">Apps</p>
          <ul className="mt-4 space-y-3 text-sm">
            {liveApps.map((app) => (
              <li key={app.slug}>
                <Link href={`/apps/${app.slug}`} className="text-white/75 hover:text-paper">
                  {app.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Popular guides" className="md:col-span-4">
          <p className="meta uppercase !text-white/45">Popular guides</p>
          <ul className="mt-4 space-y-3 text-sm">
            {featured.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} className="text-white/75 hover:text-paper">
                  {guide.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/guides" className="font-semibold text-paper hover:text-white/80">
                All guides →
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="meta uppercase !text-white/45">Company</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/about" className="text-white/75 hover:text-paper">About</Link></li>
            <li><a href={`mailto:${site.email}`} className="text-white/75 hover:text-paper">Contact</a></li>
            <li><Link href="/privacy" className="text-white/75 hover:text-paper">Privacy policies</Link></li>
            <li><Link href="/legal" className="text-white/75 hover:text-paper">Terms and legal</Link></li>
            <li><Link href="/nalipo/privacy" className="text-white/75 hover:text-paper">Nalipo privacy policy</Link></li>
            <li><Link href="/nalipo/terms" className="text-white/75 hover:text-paper">Nalipo terms</Link></li>
            <li><Link href="/nalipo/guidelines" className="text-white/75 hover:text-paper">Nalipo guidelines</Link></li>
            <li><Link href="/image-use" className="text-white/75 hover:text-paper">Brand and image use</Link></li>
            <li>
              <a href={site.playDeveloperUrl} target="_blank" rel="noopener" className="text-white/75 hover:text-paper">
                Google Play
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 border-t border-white/10 py-8 text-xs leading-relaxed text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved. The MEBS logo and app icons are protected brand
            assets; any use without prior written permission is strictly prohibited.{" "}
            <Link href="/image-use" className="underline decoration-white/25 underline-offset-4 hover:text-white/80">
              Brand and image use
            </Link>
            .
          </p>
          <p className="md:text-right">Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
