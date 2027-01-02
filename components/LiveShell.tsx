import Link from "next/link";
import type { ReactNode } from "react";
import { nalipo } from "@/lib/nalipo";

/** Nalipo's own look around a shared live. Always dark, like every live in the app. */
export function LiveShell({ children }: { children: ReactNode }) {
  return (
    <div className="live-link">
      <header className="live-link-top">
        <Link href="/nalipo">
          <img src="/images/apps/nalipo/nalipo-icon.png" alt="" width={512} height={512} className="live-link-logo" />
          Nalipo
        </Link>
      </header>
      <main className="live-link-main">{children}</main>
      <footer className="live-link-foot">
        <Link href={nalipo.privacyPath}>Privacy policy</Link>
        <Link href={nalipo.termsPath}>Terms</Link>
        <Link href={nalipo.guidelinesPath}>Guidelines</Link>
        <Link href={`${nalipo.guidelinesPath}#enforcement`}>Report</Link>
      </footer>
    </div>
  );
}
