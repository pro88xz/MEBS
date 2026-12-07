import Link from "next/link";
import { AppIcon } from "./AppIcon";
import { PlayBadge } from "./PlayBadge";
import { ImageLicenses } from "./ui";
import { beampad, beampadInstallUrl } from "@/lib/apps";

/**
 * The BeamPad install band that closes every page above the footer, so every
 * route on the site leads to the flagship app on Google Play.
 */
export function BeamPadBand({ campaign }: { campaign: string }) {
  const hero = beampad.heroShot;
  return (
    <section aria-labelledby="beampad-band" className="hero-backdrop text-paper">
      {hero ? <ImageLicenses images={[{ src: hero.srcSmall ?? hero.src, caption: hero.alt }]} /> : null}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <AppIcon app={beampad} size={44} />
            <p className="text-sm text-white/60">
              <span className="font-semibold text-paper">BeamPad</span> · TV Keyboard &amp; Mouse
            </p>
          </div>
          <h2 id="beampad-band" className="mt-7 text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[2.6rem]">
            Stop hunting letters with a D-pad.
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/65">
            Type Wi-Fi passwords, searches and logins on your TV from your Android phone, over Bluetooth.
          </p>
          <p className="meta mt-6 !text-white/45">Nothing to install on the TV · Works before it is on Wi-Fi · Free</p>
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
            className="h-auto w-full rounded-xl ring-1 ring-white/10"
          />
        ) : null}
      </div>
    </section>
  );
}
