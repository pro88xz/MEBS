"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import type { NalipoBlock, NalipoDoc } from "@/lib/nalipo-legal";
import { nalipo } from "@/lib/nalipo";
import { site } from "@/lib/site";

function withLinks(text: string): ReactNode {
  const match = text.match(/https?:\/\/[^\s,)]+[^\s.,)]|[\w.+-]+@[\w-]+\.[\w.]+[A-Za-z]/);
  if (!match || match.index === undefined) return text;
  const value = match[0];
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + value.length);
  const href = value.includes("@") && !value.startsWith("http") ? `mailto:${value}` : value;
  return (
    <>
      {before}
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {value}
      </a>
      {withLinks(after)}
    </>
  );
}

/** The three documents, in the order they are always shown. */
const documents = [
  { kind: "privacy", href: nalipo.privacyPath, label: "Privacy Policy" },
  { kind: "terms", href: nalipo.termsPath, label: "Terms of Service" },
  { kind: "guidelines", href: nalipo.guidelinesPath, label: "Community Guidelines" },
] as const;

function Block({ block }: { block: NalipoBlock }) {
  if (block.type === "p") return <p>{withLinks(block.text)}</p>;
  if (block.type === "h3") return <h3>{block.text}</h3>;
  if (block.type === "ul") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={(item.term ?? "") + item.text.slice(0, 48)}>
            {item.term ? <strong>{item.term}: </strong> : null}
            {withLinks(item.text)}
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "ol") {
    return (
      <ol>
        {block.items.map((item) => (
          <li key={item.slice(0, 64)}>{withLinks(item)}</li>
        ))}
      </ol>
    );
  }
  if (block.type === "callout") {
    return (
      <aside className={`nalipo-callout nalipo-callout-${block.tone ?? "neutral"}`}>
        <p className="nalipo-callout-title">{block.title}</p>
        <p>{withLinks(block.text)}</p>
      </aside>
    );
  }
  return (
    <div className="nalipo-table-wrap">
      {block.caption ? <p className="nalipo-table-caption">{block.caption}</p> : null}
      <table>
        <thead>
          <tr>
            {block.headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.join("|").slice(0, 80)}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={cell} scope="row">
                    {withLinks(cell)}
                  </th>
                ) : (
                  <td key={`${cell}-${index}`} data-label={block.headers.length > 2 ? block.headers[index] : undefined}>
                    {withLinks(cell)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Toc({ doc, active }: { doc: NalipoDoc; active: string }) {
  return (
    <nav aria-label="Contents" className="nalipo-toc">
      <p className="nalipo-toc-label">Contents</p>
      <ol>
        {doc.sections.map((section, index) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className={active === section.id ? "is-active" : undefined}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function NalipoLegal({ doc }: { doc: NalipoDoc }) {
  const ids = useMemo(() => doc.sections.map((section) => section.id), [doc.sections]);
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids]);

  const related = [
    ...documents.filter((item) => item.kind !== doc.kind),
    { href: nalipo.childSafetyPath, label: "Child safety" },
    { href: nalipo.intimateImagesPath, label: "Intimate image removal" },
    { href: nalipo.deletionPath, label: "Account deletion" },
  ];

  return (
    <div className="nalipo-legal">
      <div className="nalipo-print-hide">
        <SiteHeader />
      </div>

      <header className="nalipo-banner">
        <div className="nalipo-banner-inner">
          <div className="nalipo-banner-top">
            <p className="nalipo-badge">
              <img
                src="/images/apps/nalipo/nalipo-icon.png"
                alt=""
                width={512}
                height={512}
                decoding="async"
                className="nalipo-logo"
              />
              Nalipo
            </p>
            <nav className="nalipo-switch nalipo-print-hide" aria-label="Nalipo legal documents">
              {documents.map((item) => (
                <Link key={item.kind} href={item.href} className={item.kind === doc.kind ? "is-current" : undefined} aria-current={item.kind === doc.kind ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <button type="button" className="nalipo-print nalipo-print-hide" onClick={() => window.print()}>
              Print / Save PDF
            </button>
          </div>
          <p className="nalipo-kicker">
            Legal centre · {nalipo.packageId} · {site.legalName}
          </p>
          <h1>{doc.title}</h1>
          <p className="nalipo-lede">{doc.lede}</p>
          <dl className="nalipo-meta">
            <div>
              <dt>Effective</dt>
              <dd>{nalipo.effective}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{nalipo.updated}</dd>
            </div>
            <div>
              <dt>Version</dt>
              <dd>{nalipo.version}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>English (UK)</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="nalipo-summary">
        <div className="nalipo-summary-inner">
          <p className="nalipo-summary-label">At a glance</p>
          <ul>
            {doc.summary.map((card) => (
              <li key={card.title}>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nalipo-print-hide nalipo-mobile-toc">
        <details>
          <summary>Jump to a section</summary>
          <Toc doc={doc} active={active} />
        </details>
      </div>

      <div className="nalipo-body">
        <article className="nalipo-article">
          {doc.sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
              <h2 id={`${section.id}-heading`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.heading}
              </h2>
              {section.blocks.map((block, blockIndex) => (
                <Block key={`${section.id}-${blockIndex}`} block={block} />
              ))}
            </section>
          ))}

          <footer className="nalipo-doc-foot">
            <p>
              {site.legalName}, {site.location}. Questions about this document:{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <p>
              Also for Nalipo:{" "}
              {related.map((item, index) => (
                <span key={item.href}>
                  {index > 0 ? " · " : null}
                  <Link href={item.href}>{item.label}</Link>
                </span>
              ))}
            </p>
          </footer>
        </article>

        <aside className="nalipo-desktop-toc nalipo-print-hide">
          <div className="nalipo-desktop-toc-stick">
            <Toc doc={doc} active={active} />
          </div>
        </aside>
      </div>

      <div className="nalipo-print-hide">
        <SiteFooter />
      </div>
    </div>
  );
}
