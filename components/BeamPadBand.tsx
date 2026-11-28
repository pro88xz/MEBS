import Link from "next/link";
import { AppIcon } from "./AppIcon";
import { PlayBadge } from "./PlayBadge";
import { Check, ImageLicenses } from "./ui";
import { beampad, beampadInstallUrl } from "@/lib/apps";

/**
 * The BeamPad install band that closes every page above the footer, so every
 * route on the site leads to the flagship app on Google Play.
 */
export function BeamPadBand({ campaign }: { campaign: string }) {
  const hero = beampad.heroShot;
  return (
    <section aria-labelledby="beampad-band" className="bg-paper py-16 md:py-20">
      {hero ? <ImageLicenses images={[{ src: hero.srcSmall ?? hero.src, caption: hero.alt }]} /> : null}
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="hero-backdrop grid items-center gap-10 overflow-hidden rounded-2xl px-6 py-10 text-paper sm:px-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:px-14">
          <div>
            <div className="flex items-center gap-3">
              <AppIcon app={beampad} size={48} />
              <div>
                <p className="text-sm font-semibold">BeamPad</p>
                <p className="text-xs text-white/55">TV Keyboard &amp; Mouse · Free on Google Play</p>
              </div>
            </div>
            <h2 id="beampad-band" className="mt-6 text-3xl font-bold leading-[1.12] tracking-[-0.025em] md:text-[2.5rem]">
              Stop hunting letters with a D-pad.
            </h2>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-white/70">
              Type on your TV from your Android phone — Wi-Fi passwords, searches and logins — over Bluetooth.
            </p>
            <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-white/85">
              <Check dark>Nothing to install on the TV</Check>
              <Check dark>Works before the TV is on Wi-Fi</Check>
              <Check dark>Keyboard, trackpad and remote in one app</Check>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlayBadge href={beampadInstallUrl(campaign, "cta_band")} appName="BeamPad" />
              <Link href="/apps/beampad" className="text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-paper">
                How BeamPad works
              </Link>
            </div>
          </div>
          {hero ? (
            <img
              src={hero.srcSmall ?? hero.src}
              alt={hero.alt}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl ring-1 ring-white/10"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
