import Link from "next/link";
import { MebsMark } from "./MebsMark";
import { beampadInstallUrl, liveApps } from "@/lib/apps";
import { site } from "@/lib/site";

const nav = [
  { href: "/apps/beampad", label: "BeamPad" },
  { href: "/#apps", label: "Apps" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

/** The same header on every page: logo, navigation and the BeamPad install. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-paper">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <MebsMark size={32} priority className="h-8 w-8" />
          <span className="text-[1.0625rem] font-bold tracking-[0.28em]">MEBS</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-paper">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={beampadInstallUrl("header")} target="_blank" rel="noopener" className="btn btn-primary btn-sm">
            Get BeamPad
          </a>

          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/15 text-paper"
              aria-label="Open menu"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="group-open:hidden" />
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="hidden group-open:block" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 w-64 rounded-2xl border border-white/10 bg-ink-2 p-2 shadow-2xl">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="block rounded-xl px-4 py-3 text-[0.9375rem] text-white/85 hover:bg-white/5">
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-white/10" />
              {liveApps.map((app) => (
                <Link key={app.slug} href={`/apps/${app.slug}`} className="block rounded-xl px-4 py-2.5 text-sm text-white/60 hover:bg-white/5">
                  {app.shortName}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
