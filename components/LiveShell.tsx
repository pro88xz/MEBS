import Link from "next/link";
import type { ReactNode } from "react";
import { orbit } from "@/lib/orbit";

/** Nalipo's own look around a shared live. Always dark, like every live in the app. */
export function LiveShell({ children }: { children: ReactNode }) {
  return (
    <div className="live-link">
      <header className="live-link-top">
        <img src="/images/apps/nalipo/nalipo-icon.png" alt="" width={512} height={512} className="live-link-logo" />
        <span>Nalipo</span>
      </header>
      <main className="live-link-main">{children}</main>
      <footer className="live-link-foot">
        <Link href={orbit.privacyPath}>Privacy</Link>
        <Link href={orbit.termsPath}>Terms</Link>
        <Link href={orbit.guidelinesPath}>Guidelines</Link>
        <Link href={`${orbit.guidelinesPath}#enforcement`}>Report</Link>
      </footer>
    </div>
  );
}
