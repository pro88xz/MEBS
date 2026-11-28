import type { ReactNode } from "react";
import type { PolicySection } from "@/lib/privacy";
import { sectionId } from "@/lib/guides";

/** Turns a bare URL or email address inside a sentence into a link. */
function withLink(text: string): ReactNode {
  const match = text.match(/https?:\/\/[^\s,)]+[^\s.,)]|[\w.+-]+@[\w-]+\.[\w.]+[A-Za-z]/);
  if (!match || match.index === undefined) return text;
  const value = match[0];
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + value.length);
  const href = value.includes("@") && !value.startsWith("http") ? `mailto:${value}` : value;
  return (
    <>
      {before}
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener" : undefined}>
        {value}
      </a>
      {withLink(after)}
    </>
  );
}

/** Table of contents for a long legal document. */
export function LegalToc({ sections }: { sections: PolicySection[] }) {
  return (
    <nav aria-label="Contents" className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">Contents</p>
      <ol className="mt-3 space-y-2 text-sm">
        {sections.map((section, index) => (
          <li key={section.heading} className="flex gap-2">
            <span className="w-5 shrink-0 tabular-nums text-subtle">{index + 1}.</span>
            <a href={`#${sectionId(section.heading)}`} className="leading-snug text-muted hover:text-brand-strong">
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The numbered sections of a policy or terms page. */
export function LegalBody({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="prose-mebs">
      {sections.map((section, index) => (
        <section key={section.heading} aria-labelledby={sectionId(section.heading)}>
          <h2 id={sectionId(section.heading)} className={index === 0 ? "!mt-0" : ""}>
            <span className="mr-3 tabular-nums text-subtle">{index + 1}.</span>
            {section.heading}
          </h2>

          {section.paragraphs?.map((para) => <p key={para.slice(0, 48)}>{withLink(para)}</p>)}

          {section.bullets ? (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={(bullet.term ?? "") + bullet.text.slice(0, 40)}>
                  {bullet.term ? <strong>{bullet.term}: </strong> : null}
                  {withLink(bullet.text)}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}
