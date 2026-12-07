// Renders the 1200×630 social/OG images in public/images/og/ with Playwright.
// Usage: node scripts/render-og.mjs   (then: python3 scripts/stamp-image-rights.py .)
import { createRequire } from "node:module";
// Playwright is not a project dependency; it resolves from the machine running the script.
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

const root = resolve(process.cwd());
const file = (p) => "file://" + resolve(root, p);
const out = resolve(root, "public/images/og");
mkdirSync(out, { recursive: true });

const apps = [
  { slug: "beampad", name: "BeamPad", title: "Use your phone as a TV keyboard and mouse", sub: "Bluetooth keyboard, trackpad and remote · No Wi-Fi needed", shot: "public/images/apps/beampad/beampad-tablet-keyboard-trackpad.webp", wide: true },
  { slug: "morpho", name: "Morpho", title: "PDF, image, audio and video tools that work offline", sub: "133 tools · 118 run on your phone · No account", shot: "public/images/apps/morpho/morpho-all-tools.webp" },
  { slug: "search", name: "Search", title: "A private Android browser with a built-in ad blocker", sub: "Lockable private tabs · Offline pages · No account", shot: "public/images/apps/search/search-ad-blocker.webp" },
  { slug: "via", name: "Via", title: "Play the music and video already on your phone", sub: "10-band EQ · Resume points · Sleep timer · Offline", shot: "public/images/apps/via/via-now-playing.webp" },
];

const guidesSrc = readFileSync(resolve(root, "lib/guides.ts"), "utf8");
const guides = [...guidesSrc.matchAll(/"?slug"?: "([^"]+)",\s*\n\s*"?title"?: "([^"]+)",[\s\S]*?"?app"?: "(\w+)"/g)].map((m) => ({ slug: m[1], title: m[2], app: m[3] }));

const base = `
@font-face { font-family: Inter; src: url(${file("app/fonts/inter-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, sans-serif; color: #fff; -webkit-font-smoothing: antialiased;
  background: #0a0e1a; background-image: repeating-linear-gradient(118deg, rgba(255,255,255,.022) 0 1px, transparent 1px 8px), radial-gradient(1100px 560px at 50% -20%, rgba(70,92,150,.30), transparent 70%); }
.brand { display: flex; align-items: center; gap: 14px; font-weight: 600; letter-spacing: .24em; font-size: 22px; }
.brand img { width: 40px; height: 40px; }
.foot { position: absolute; left: 72px; bottom: 56px; font-size: 20px; color: rgba(255,255,255,.55); }
.icon { width: 96px; height: 96px; border-radius: 22%; box-shadow: 0 16px 40px -16px rgba(0,0,0,.6); }
h1 { font-weight: 600; letter-spacing: -0.035em; line-height: 1.05; }
.sub { margin-top: 22px; font-size: 25px; line-height: 1.4; color: rgba(255,255,255,.72); }
`;

const appHtml = (a) => `<html><head><style>${base}
.left { position: absolute; left: 72px; top: 64px; width: ${a.wide ? 520 : 640}px; }
h1 { margin-top: 36px; font-size: ${a.wide ? 54 : 58}px; }
.shot { position: absolute; ${a.wide ? "right: -40px; top: 120px; width: 640px; border-radius: 22px;" : "right: 80px; top: 70px; width: 330px; border-radius: 26px;"} box-shadow: 0 30px 80px -30px rgba(0,0,0,.8); border: 1px solid rgba(255,255,255,.12); }
</style></head><body>
<div class="left">
  <div style="display:flex;align-items:center;gap:22px"><img class="icon" src="${file(`public/images/apps/${a.slug}/${a.slug}-app-icon.png`)}"><div><div style="font-size:34px;font-weight:700">${a.name}</div><div style="font-size:20px;color:rgba(255,255,255,.6);margin-top:4px">Free on Google Play</div></div></div>
  <h1>${a.title}</h1><p class="sub">${a.sub}</p>
</div>
<img class="shot" src="${file(a.shot)}">
<div class="foot">mebs.app · by MEBS Software</div>
</body></html>`;

const homeHtml = () => `<html><head><style>${base}
.wrap { position: absolute; left: 72px; top: 72px; width: 1056px; }
h1 { margin-top: 64px; font-size: 68px; max-width: 900px; }
.icons { position: absolute; left: 72px; bottom: 120px; display: flex; gap: 22px; }
.icons img { width: 88px; height: 88px; border-radius: 22%; }
</style></head><body>
<div class="wrap"><div class="brand"><img src="${file("public/mebs-mark.png")}">MEBS</div>
<h1>Focused Android apps, built and supported by one studio.</h1></div>
<div class="icons">${apps.map((a) => `<img src="${file(`public/images/apps/${a.slug}/${a.slug}-app-icon.png`)}">`).join("")}</div>
<div class="foot">mebs.app · Mohameds Engineering and Build Studio · Freetown</div>
</body></html>`;

const guideHtml = (g) => `<html><head><style>${base}
.wrap { position: absolute; left: 72px; top: 64px; width: 1000px; }
.kicker { display:flex; align-items:center; gap:16px; font-size: 21px; font-weight: 500; color: #d8c09b; letter-spacing: .1em; text-transform: uppercase; font-family: ui-monospace, "DejaVu Sans Mono", monospace; }
.kicker img { width: 56px; height: 56px; border-radius: 22%; }
h1 { margin-top: 40px; font-size: ${g.title.length > 70 ? 56 : 64}px; }
.author { position: absolute; left: 72px; bottom: 52px; display: flex; align-items: center; gap: 18px; font-size: 22px; }
.author img { width: 64px; height: 64px; border-radius: 50%; border: 2px solid rgba(255,255,255,.2); object-fit: cover; }
.url { position: absolute; right: 72px; bottom: 70px; font-size: 20px; color: rgba(255,255,255,.5); }
</style></head><body>
<div class="wrap"><div class="kicker"><img src="${file(`public/images/apps/${g.app}/${g.app}-app-icon.png`)}">${apps.find((a) => a.slug === g.app)?.name ?? ""} guide</div><h1>${g.title}</h1></div>
<div class="author"><img src="${file("public/images/team/mohamed-bangura.jpg")}"><div><div style="font-weight:600">Mohamed Bangura</div><div style="color:rgba(255,255,255,.6);font-size:19px;margin-top:2px">Developer of BeamPad, Morpho, Search and Via</div></div></div>
<div class="url">mebs.app/guides</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const shoot = async (html, name) => {
  // Rendered from a file so the page may load local images and the font.
  const tmp = resolve(tmpdir(), `mebs-og-${process.pid}.html`);
  writeFileSync(tmp, html);
  await page.goto("file://" + tmp, { waitUntil: "load" });
  rmSync(tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(out, name), type: "png" });
  console.log("rendered", name);
};
await shoot(homeHtml(), "mebs.png");
for (const a of apps) await shoot(appHtml(a), `${a.slug}.png`);
if (process.argv.includes("--guides")) for (const g of guides) await shoot(guideHtml(g), `guide-${g.slug}.png`);
console.log(`${guides.length} guides found`);
await browser.close();
