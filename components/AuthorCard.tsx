import Link from "next/link";
import { ImageLicenses } from "./ui";
import { founder, site } from "@/lib/site";

/** Photo, name and role on one line — used under guide titles. */
export function AuthorByline({ dark = true, children }: { dark?: boolean; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3.5">
      <ImageLicenses images={[{ src: founder.photoSmall, caption: founder.photoAlt, owner: "founder" }]} />
      <img
        src={founder.photoSmall}
        alt={founder.photoAlt}
        width={44}
        height={44}
        className={`h-11 w-11 rounded-full object-cover ${dark ? "ring-2 ring-white/15" : "ring-1 ring-black/10"}`}
      />
      <div className="text-sm leading-snug">
        <p className={dark ? "text-paper" : "text-ink"}>
          By{" "}
          <Link href="/about" rel="author" className="font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current">
            {founder.name}
          </Link>
        </p>
        <p className={dark ? "text-white/55" : "text-muted"}>{children ?? founder.role}</p>
      </div>
    </div>
  );
}

/** The full author box at the end of a guide. */
export function AuthorCard({ heading = "About the author" }: { heading?: string }) {
  return (
    <aside aria-label={heading} className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-start md:p-8">
      <ImageLicenses images={[{ src: founder.photo, caption: founder.photoAlt, owner: "founder" }]} />
      <img
        src={founder.photo}
        alt={founder.photoAlt}
        width={112}
        height={112}
        loading="lazy"
        className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28"
      />
      <div>
        <p className="eyebrow">{heading}</p>
        <p className="mt-2 text-xl font-bold tracking-[-0.015em] text-ink">{founder.name}</p>
        <p className="text-sm text-muted">{founder.role}, {site.name}</p>
        <p className="mt-3 leading-relaxed text-[#2b2b3a]">{founder.shortBio}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/about" className="text-brand-strong underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            More about Mohamed
          </Link>
          <a href={`mailto:${site.email}`} className="text-brand-strong underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            Send a correction or question
          </a>
        </div>
      </div>
    </aside>
  );
}
