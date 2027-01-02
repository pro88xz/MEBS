# MEBS

The site for Mohameds Engineering and Build Studio. Next.js 16 (App Router),
React 19, Tailwind v4, TypeScript. Every page prerenders, except
`/nalipo/live/<name>`, which is made on request and kept for a minute.

## Running it

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to change things

| What | File |
| --- | --- |
| Studio name, email, founder bio and photo, structured data | `lib/site.ts` |
| The apps: Play titles, copy, features, screenshots, FAQs, data practices | `lib/apps.ts` |
| Guides | `lib/guides.ts` |
| Privacy policy wording | `lib/privacy.ts` |
| Terms of service | `lib/app-terms.ts` |
| OneDevs privacy, terms, refund and account deletion | `lib/onedevs-legal.ts` |
| Orbit privacy policy and terms of service | `lib/orbit-legal.ts` (`/orbit/privacy`, `/orbit/terms`) |
| Orbit community guidelines and child safety standards | `lib/orbit-guidelines.ts` (`/orbit/guidelines`) |
| Orbit legal dates, version and addresses | `lib/orbit.ts` |
| The page behind a shared Nalipo live (the app was called Orbit) | `app/nalipo/live/[handle]`, `lib/live-card.ts` |
| Which app may open mebs.app links by itself | `public/.well-known/assetlinks.json` |
| Colours, fonts, buttons, cards, article typography | `app/globals.css` |
| Copyright and image use terms | `app/image-use/page.tsx` |

Only apps with `status: "live"` and a `packageId` are public: they get
`/apps/<slug>`, `/privacy/<slug>`, a card on the homepage and entries in the
sitemap. Nothing unreleased is shown on the site.

## Design system

Quiet on purpose, so it does not read as a template. Graphite ink, warm stone
and paper, and one copper accent (from BeamPad's Obsidian finish) used only for
small labels, Pro and the odd rule. No gradients on buttons, no glows, no
coloured headings. Inter (self-hosted) for reading; the system monospace for
labels, numbers and metadata (`eyebrow`, `meta`).

Shapes: `rounded-[10px]` buttons, `rounded-xl` panels and image frames, round
chips and avatars. Lists of apps and guides are numbered index rows with
hairlines (`row-link`), not card grids. Status uses a coloured dot
(`status status-ok|warn|no`), not a coloured pill.

Pages use `SiteHeader` (light), a light `PageHero`, a white body and
`SiteFooter`; most end with `BeamPadBand`, the BeamPad install band on
BeamPad's navy (`hero-backdrop`). Use the classes in `app/globals.css` (`btn`,
`btn-primary`, `btn-light`, `btn-white`, `btn-dark`, `card`, `eyebrow`, `meta`,
`chip-pro`, `prose-mebs`) and the components in `components/` (`PageHero`,
`SectionHeading`, `PlayBadge`, `AppIcon`, `Shot`, `ShotRail`, `VideoPlayer`,
`BeamPadBand`, `AuthorCard`) rather than one-off styles.

`scripts/render-og.mjs` (share images) and `scripts/render-figures.mjs` (guide
figures) use the same palette. Re-run them after changing it, convert the PNGs
(figures to WebP, guide share images to JPEG) and stamp the rights.

## Video

`VideoPlayer` shows an app's `video` (in `lib/apps.ts`) as a local poster until
the visitor presses play, then loads the YouTube player from
youtube-nocookie.com. Nothing is requested from YouTube before that. VideoObject
structured data is emitted only when `uploadDate` is set, because Google
requires it. Keep the site's video and the Play listing's video the same.

## Images and image rights

App icons, screenshots and the video poster are the Google Play listing assets, served from
`public/images/apps/<slug>/` as WebP with descriptive file names and alt text,
so they are indexed under mebs.app. The founder photo is in
`public/images/team/`.

Every image carries its copyright notice, creator, credit line and a link to
`/image-use` in embedded IPTC/XMP metadata, and every page declares the same
rights in structured data (`ImageLicenses` / `imageObject`). After adding or
replacing images, run:

```
python3 scripts/stamp-image-rights.py .
```

## Privacy policies

The policies are generated from each app's `data` block in `lib/apps.ts` —
`ads`, `billing`, `cloudProcessing`, `aiProcessing`, `onDeviceOnly`. A section
only appears when the app actually does the thing, so an app cannot claim a
practice it does not have, and cannot silently omit one it does.

**These flags are a legal document's source of truth.** Change them only
against the shipped app code. If an app gains an SDK, gains an account system,
or starts retaining something, update the flag and `EFFECTIVE_DATE` in
`lib/privacy.ts` in the same commit.

Current declared position across all four: no user accounts, no analytics SDK,
no crash reporting, nothing sold or shared beyond the advertising ID, and no
MEBS-operated server that stores anything.

## Deploying to Vercel

1. Push to GitHub, import the repo in Vercel. Framework detection handles the
   build — no settings to change.
2. Add an environment variable `NEXT_PUBLIC_SITE_URL` set to the live origin
   (for example `https://mebs.dev`), for all environments. Metadata, the
   OpenGraph URL, `robots.txt` and `sitemap.xml` all read it; without it they
   fall back to `http://localhost:3000`.
3. Redeploy after adding it so the metadata picks it up.

## Brand assets

- `public/mebs-mark.png` — the header and footer logo. The same artwork as the
  icon, rebuilt as white with the luminance in the alpha channel, so it blends
  into the translucent header instead of stamping a black box. On black it
  composites back to the original exactly.
- `public/mebs-icon.png` — the opaque original. Favicon and apple-touch icon,
  which render transparency unpredictably, so this one keeps its background.
- `public/mebs-og.png` — the social preview, 1200×630, built from the brand
  banner. The source was 512×288, so it is upscaled; re-export the banner at
  1200×630 or larger and replace this file to sharpen it.

## Fonts

Inter is self-hosted from `app/fonts/` rather than fetched from Google Fonts:
no third-party request at runtime, nothing to block, and no layout shift. It is
OFL — the licence sits beside the file.

## Apps with accounts

OneDevs has sign-in and a server, which the generated policies cannot
describe, so its documents are written by hand in `lib/onedevs-legal.ts` and
registered in `lib/legal.ts`. A registered document is served at
`/<kind>/<slug>` — `/privacy/onedevs`, `/terms/onedevs`, `/refund/onedevs`,
`/delete/onedevs` — and replaces the generated privacy policy for that app.
The app's own page links to each one that exists.

Orbit is not listed as a live MEBS app on this site. Its Google Play documents
are published at `/orbit/privacy` (including `#account-deletion`) and
`/orbit/terms`. Company name, email and location come from `lib/site.ts`.
