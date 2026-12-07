import Link from "next/link";
import { BeamPadBand } from "@/components/BeamPadBand";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="bg-paper">
        <Container className="py-24 md:py-32">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">That page is not here.</h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">
            It may have moved, or the app it described is not public. Everything that is live is one click away.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Go to the homepage</Link>
            <Link href="/guides" className="btn btn-light">Browse the guides</Link>
          </div>
        </Container>
      </main>
      <BeamPadBand campaign="not_found" />
      <SiteFooter />
    </>
  );
}
