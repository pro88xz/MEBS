import type { ReactNode } from "react";
import { imageObject } from "@/lib/site";

/** The one page width used everywhere. `narrow` is the reading column. */
export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}>
      {children}
    </div>
  );
}

/** Eyebrow, heading and optional lede, in one consistent rhythm. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  dark = false,
  as: Tag = "h2",
  className = "",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p> : null}
      <Tag
        id={id}
        className={`mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] md:text-[2.5rem] ${dark ? "text-paper" : "text-ink"}`}
      >
        {title}
      </Tag>
      {lede ? (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{lede}</p>
      ) : null}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is static data built on the server; escape "<" so a value can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** A check-mark list item used for feature bullets. */
export function Check({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className={`mt-[3px] h-5 w-5 shrink-0 ${dark ? "text-mint" : "text-brand"}`}
      >
        <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.14" />
        <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

/**
 * Declares the rights for the images on a page (Google's image license
 * structured data), so search results credit MEBS and link to the image-use
 * terms instead of presenting the images as free to reuse.
 */
export function ImageLicenses({ images }: { images: { src: string; caption: string; owner?: "studio" | "founder" }[] }) {
  const unique = images.filter((image, index) => images.findIndex((other) => other.src === image.src) === index);
  if (!unique.length) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": unique.map((image) => imageObject(image.src, image.caption, image.owner)),
      }}
    />
  );
}
