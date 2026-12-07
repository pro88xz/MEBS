// Renders the explanatory figures used in guides to public/images/guides/*.webp.
// Usage: node scripts/render-figures.mjs   (then stamp rights on the new files)
import { createRequire } from "node:module";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

// Playwright is not a project dependency; it resolves from the machine running the script.
const { chromium } = createRequire(import.meta.url)("playwright");

const root = resolve(process.cwd());
const file = (p) => "file://" + resolve(root, p);
const out = resolve(root, "public/images/guides");
mkdirSync(out, { recursive: true });

const css = `
@font-face { font-family: Inter; src: url(${file("app/fonts/inter-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1600px; height: var(--h); overflow: hidden; font-family: Inter, sans-serif; color: #0c0f17; background: #f5f4f0; -webkit-font-smoothing: antialiased; padding: 80px 96px; position: relative; }
.eyebrow { font-size: 21px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: #a4552c; font-family: ui-monospace, "DejaVu Sans Mono", monospace; }
h1 { margin-top: 14px; font-size: 56px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.08; max-width: 1300px; }
.lede { margin-top: 16px; font-size: 26px; color: #5c606b; max-width: 1250px; line-height: 1.4; }
.foot { position: absolute; left: 96px; bottom: 56px; right: 96px; display: flex; justify-content: space-between; font-size: 20px; color: #8a8d96; }
.card { background: #fff; border: 2px solid #e4e2db; border-radius: 28px; }
.chip { display: inline-flex; align-items: center; padding: 18px 26px; border-radius: 999px; background: #fff; border: 2px solid #e4e2db; font-size: 27px; font-weight: 600; white-space: nowrap; }
.chip.last { background: #0c0f17; border-color: #0c0f17; color: #fff; }
.sep { font-size: 34px; color: #b9b5aa; padding: 0 6px; }
.path { margin-top: 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 10px; }
.ok { color: #0f8a5f; } .warn { color: #9a6200; } .no { color: #c0264a; }
`;

const footer = (note = "") => `<div class="foot"><span>${note}</span><span>mebs.app · MEBS guides</span></div>`;

const path = ({ eyebrow, title, lede, steps, note, rows }) => `
<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}
${(rows ?? [{ steps }]).map((row) => `
  ${row.label ? `<div style="margin-top:48px;font-size:26px;font-weight:600;color:#5c606b">${row.label}</div>` : ""}
  <div class="path" style="${row.label ? "margin-top:18px" : ""}">${row.steps.map((s, i) => `<span class="chip ${i === row.steps.length - 1 ? "last" : ""}">${s}</span>${i < row.steps.length - 1 ? '<span class="sep">›</span>' : ""}`).join("")}</div>`).join("")}
${footer(note)}`;

const steps = ({ eyebrow, title, lede, items, note }) => `
<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}
<div style="margin-top:56px;display:grid;grid-template-columns:repeat(${items.length},1fr);gap:28px">
${items.map((it, i) => `<div class="card" style="padding:36px 34px;min-height:330px">
  <div style="width:64px;height:64px;border-radius:999px;background:#f1f0eb;color:#0c0f17;font-size:30px;font-weight:600;display:flex;align-items:center;justify-content:center">${i + 1}</div>
  <div style="margin-top:28px;font-size:32px;font-weight:600;letter-spacing:-0.015em;line-height:1.2">${it.t}</div>
  <div style="margin-top:14px;font-size:23px;line-height:1.45;color:#5c606b">${it.d}</div></div>`).join("")}
</div>${footer(note)}`;

const compare = ({ eyebrow, title, cols, note }) => `
<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>
<div style="margin-top:52px;display:grid;grid-template-columns:repeat(${cols.length},1fr);gap:32px">
${cols.map((c) => `<div class="card" style="padding:40px 42px;${c.accent ? "border-color:#0c0f17;box-shadow:0 0 0 4px #f1f0eb" : ""}">
  <div style="font-size:24px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:${c.accent ? "#0c0f17" : "#8a8d96"}">${c.kicker}</div>
  <div style="margin-top:12px;font-size:38px;font-weight:600;letter-spacing:-0.02em">${c.title}</div>
  <ul style="margin-top:26px;padding:0;list-style:none;font-size:26px;line-height:1.5;color:#30343f">${c.items.map((x) => `<li style="margin-top:12px">• ${x}</li>`).join("")}</ul>
  <div style="margin-top:26px;font-size:25px;font-weight:600" class="${c.verdictClass}">${c.verdict}</div></div>`).join("")}
</div>${footer(note)}`;

const checklist = ({ eyebrow, title, items, note }) => `
<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>
<div style="margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:20px 26px">
${items.map((it, i) => `<div class="card" style="padding:24px 30px;display:flex;gap:22px;align-items:flex-start">
  <div style="flex:none;width:54px;height:54px;border-radius:999px;background:#0c0f17;color:#fff;font-size:26px;font-weight:600;display:flex;align-items:center;justify-content:center">${i + 1}</div>
  <div><div style="font-size:28px;font-weight:600;letter-spacing:-0.01em;line-height:1.25">${it.q}</div>
  <div style="margin-top:8px;font-size:22px;line-height:1.45;color:#5c606b">${it.a}</div></div></div>`).join("")}
</div>${footer(note)}`;

const connect = () => `
<div class="eyebrow">How BeamPad works</div><h1>Your phone becomes a Bluetooth keyboard and mouse</h1>
<p class="lede">The TV sees an ordinary Bluetooth keyboard. Nothing is installed on the TV, and no Wi-Fi network is involved.</p>
<div style="margin-top:48px;display:flex;align-items:center;gap:40px">
  <div class="card" style="width:330px;padding:34px;text-align:center">
    <img src="${file("public/images/apps/beampad/beampad-app-icon.png")}" style="width:110px;height:110px;border-radius:22%">
    <div style="margin-top:20px;font-size:32px;font-weight:600">Android phone</div>
    <div style="margin-top:8px;font-size:23px;color:#5c606b">BeamPad: keyboard, trackpad, remote</div></div>
  <div style="flex:1;text-align:center">
    <div style="font-size:26px;font-weight:600;color:#0c0f17">Bluetooth HID</div>
    <div style="margin:16px 0;height:6px;border-radius:6px;background:linear-gradient(90deg,#0c0f17,#a4552c)"></div>
    <div style="font-size:23px;color:#5c606b">keystrokes · pointer · media keys</div></div>
  <div class="card" style="width:400px;padding:34px;text-align:center">
    <div style="margin:0 auto;width:200px;height:118px;border-radius:14px;background:#0c0f17;border:8px solid #1b2132"></div>
    <div style="margin:0 auto;width:70px;height:10px;border-radius:6px;background:#cdcac0;margin-top:8px"></div>
    <div style="margin-top:18px;font-size:32px;font-weight:600">TV, box or computer</div>
    <div style="margin-top:8px;font-size:23px;color:#5c606b">Must accept Bluetooth keyboards</div></div>
</div>
<div style="margin-top:34px;display:flex;gap:18px"><span class="chip">No Wi-Fi needed</span><span class="chip">No TV app</span><span class="chip">No account</span></div>
${footer("Roku and some Samsung and LG models do not accept Bluetooth keyboards.")}`;

const figures = [
  ["how-beampad-connects-phone-to-tv", connect(), 860],
  ["bluetooth-audio-vs-keyboard-profiles", compare({
    eyebrow: "Why pairing fails", title: "Bluetooth audio and Bluetooth keyboards are different profiles",
    cols: [
      { kicker: "Audio profiles", title: "Headphones, speakers, soundbars", items: ["Carry sound out of the TV", "Listed under audio or sound output", "A TV can support these and nothing else"], verdict: "Not proof that keyboards work", verdictClass: "warn" },
      { kicker: "HID profile", accent: true, title: "Keyboards, mice, gamepads, BeamPad", items: ["Carry keystrokes and pointer movement in", "Listed under input devices or accessories", "The profile BeamPad uses"], verdict: "What your TV must support", verdictClass: "ok" },
    ],
    note: "If the TV's Bluetooth menu only offers audio devices, it is not looking for keyboards.",
  }), 760],
  ["google-tv-bluetooth-pairing-path", path({
    eyebrow: "Google TV and Android TV", title: "Where to pair a Bluetooth keyboard",
    rows: [
      { label: "Google TV (Chromecast with Google TV, Sony, TCL, Hisense, Philips)", steps: ["Profile picture", "Settings", "Remote & Accessories", "Pair remote or accessory"] },
      { label: "Older Android TV (NVIDIA Shield and others) — labels vary by maker", steps: ["Settings", "Remotes & Accessories", "Add accessory"] },
    ],
    note: "Select BeamPad when it appears, then confirm Pair on the TV.",
  }), 640],
  ["fire-tv-bluetooth-keyboard-pairing-path", path({
    eyebrow: "Amazon Fire TV and Fire TV Stick", title: "Where to pair a Bluetooth keyboard",
    lede: "Keyboards are added under Other Bluetooth Devices — not the Alexa remote or game-controller menus.",
    steps: ["Settings", "Controllers & Bluetooth Devices", "Other Bluetooth Devices", "Add Bluetooth Devices"],
    note: "Support varies by Fire TV generation. Find your model under Settings › My Fire TV (or Device &amp; Software) › About.",
  }), 600],
  ["samsung-tv-input-device-manager-path", path({
    eyebrow: "Samsung Smart TV (Tizen)", title: "Where Samsung keeps Bluetooth keyboards",
    lede: "Look for Input Device Manager. The first step is General on some model years and Connection on others.",
    steps: ["Settings", "General / Connection", "External Device Manager", "Input Device Manager", "Bluetooth Device List"],
    note: "If there is no Bluetooth Device List, the model may not accept Bluetooth keyboards.",
  }), 640],
  ["lg-tv-keyboard-bluetooth-or-usb", compare({
    eyebrow: "LG webOS TVs", title: "Check the e-Manual first: Bluetooth or USB?",
    cols: [
      { kicker: "Manual lists Bluetooth keyboards", accent: true, title: "Pair BeamPad over Bluetooth", items: ["Open the input-device menu the e-Manual names", "Search for devices, then select BeamPad", "Keep the LG remote for the first pairing"], verdict: "BeamPad can work", verdictClass: "ok" },
      { kicker: "Manual lists USB keyboards only", title: "Bluetooth keyboards will not pair", items: ["Plug in a USB keyboard instead", "Or use LG's own phone app on the same Wi-Fi", "A Bluetooth audio menu is not the right place"], verdict: "BeamPad cannot connect", verdictClass: "no" },
    ],
    note: "Menu names change between webOS versions — follow the manual for your exact model.",
  }), 760],
  ["type-wifi-password-from-phone-steps", steps({
    eyebrow: "Wi-Fi password on a smart TV", title: "Type it from your phone in three steps",
    items: [
      { t: "Pair once", d: "Open the TV's Bluetooth or input-device menu with its remote and select BeamPad." },
      { t: "Highlight the field", d: "Go to the TV's Wi-Fi settings and select the password box." },
      { t: "Type or send", d: "Type on your phone, or send a saved snippet. Check capitals and symbols, then confirm." },
    ],
    note: "Bluetooth pairing works before the TV is online. The TV must accept Bluetooth keyboards.",
  }), 720],
  ["tv-not-detecting-keyboard-checklist", checklist({
    eyebrow: "Troubleshooting", title: "Keyboard not detected? Check in this order",
    items: [
      { q: "Does the TV accept Bluetooth keyboards?", a: "Check the manual. Audio support alone does not count; Roku never accepts them." },
      { q: "Are you in the input-device menu?", a: "Not the audio, sound output or remote menu." },
      { q: "Is BeamPad in pairing mode, near the TV?", a: "Keep the phone within a few metres with Bluetooth on." },
      { q: "Clear old pairings and retry", a: "Forget the device on both the TV and phone, restart Bluetooth, pair again." },
      { q: "Paired but nothing types?", a: "Try another text field. Some apps ignore keyboards or the pointer." },
      { q: "Still stuck?", a: "Update the TV software, restart it, or check the maker's support page." },
    ],
  }), 900],
  ["lost-tv-remote-options", checklist({
    eyebrow: "Remote lost or dead", title: "Your options, depending on what still works",
    items: [
      { q: "TV is on Wi-Fi", a: "Use the TV maker's phone app: Google TV, Fire TV, SmartThings, LG ThinQ or Roku." },
      { q: "BeamPad was paired before", a: "Use BeamPad's D-pad, Back, Home and volume over Bluetooth." },
      { q: "Neither", a: "Use the TV's own buttons to reach settings, or plug in a USB keyboard if supported." },
      { q: "Remote batteries", a: "Many remotes are simply out of power — replace them before anything else." },
    ],
    note: "Pairing a new Bluetooth device usually needs a working remote or the TV's buttons once.",
  }), 720],
  ["present-slides-pair-phone-with-laptop", path({
    eyebrow: "Presentations", title: "Pair your phone with the laptop running the slides",
    rows: [
      { label: "Windows 11", steps: ["Settings", "Bluetooth & devices", "Add device", "Bluetooth"] },
      { label: "Mac", steps: ["System Settings", "Bluetooth"] },
    ],
    note: "Then use BeamPad's arrow keys or Pro presentation remote to change slides.",
  }), 640],
  ["morpho-offline-vs-online-tools", compare({
    eyebrow: "Morpho", title: "Which tools stay on your phone, and which go online",
    cols: [
      { kicker: "118 offline tools", accent: true, title: "Run on the device", items: ["Compress, merge, split and sign PDFs", "Resize, convert and strip photo metadata", "Scan documents and extract text (OCR)"], verdict: "Nothing is uploaded", verdictClass: "ok" },
      { kicker: "15 online tools (Plus)", title: "Need a server", items: ["PDF ↔ Word, Excel and PowerPoint", "Video compression and MP3 conversion", "Audio transcription and AI writing"], verdict: "The file is sent to Morpho's converter", verdictClass: "warn" },
    ],
    note: "Every tool shows which kind it is before you pick a file.",
  }), 760],
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
for (const [name, body, height = 900] of figures) {
  const tmp = resolve(tmpdir(), `mebs-fig-${process.pid}.html`);
  writeFileSync(tmp, `<html><head><style>${css}</style></head><body style="--h:${height}px">${body}</body></html>`);
  await page.setViewportSize({ width: 1600, height: 1400 });
  await page.goto("file://" + tmp, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // Size the figure to its content: the lowest element plus room for the footer.
  const fit = await page.evaluate(() => {
    const bottoms = [...document.body.children].filter((el) => !el.classList.contains("foot")).map((el) => el.getBoundingClientRect().bottom);
    return Math.ceil(Math.max(...bottoms) + 120);
  });
  const finalHeight = Math.max(560, Math.min(fit, height + 200));
  await page.evaluate((h) => document.body.style.setProperty("--h", h + "px"), finalHeight);
  await page.setViewportSize({ width: 1600, height: finalHeight });
  const png = resolve(out, `${name}.png`);
  await page.screenshot({ path: png, type: "png" });
  rmSync(tmp);
  console.log(png);
}
await browser.close();
