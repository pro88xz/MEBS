import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "./ui";
import { site } from "@/lib/site";

export type Crumb = { name: string; href: string };

/** Visible breadcrumb trail plus its BreadcrumbList structured data. */
export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] ${dark ? "text-white/50" : "text-muted"}`}>
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={`line-clamp-1 ${dark ? "text-white/75" : "text-ink"}`}>
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.href} className={dark ? "hover:text-paper" : "hover:text-ink"}>
                      {crumb.name}
                    </Link>
                    <span aria-hidden="true" className="opacity-50">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

/**
 * The band at the top of every inner page: breadcrumbs, a small label, the H1,
 * the lede, then whatever the page needs (actions, byline, an image). Light,
 * so long titles read like a publication rather than a landing page.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  children,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-paper text-ink">
      <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-7 sm:px-8 md:pb-16 md:pt-9">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14" : "mt-10"}>
          <div className="max-w-3xl">
            {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
            <h1 className="mt-4 text-[2.15rem] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[2.9rem] lg:text-[3.2rem]">
              {title}
            </h1>
            {lede ? <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted md:text-[1.1875rem] md:leading-relaxed">{lede}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
