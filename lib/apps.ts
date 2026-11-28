export type AppStatus = "live" | "building";

/**
 * What an app actually does with data. Every flag here is load-bearing: the
 * privacy pages are generated from these, so a wrong value produces a wrong
 * legal document. Change them only against the shipped code.
 */
export type DataPractices = {
  /** Google AdMob, with the UMP consent flow for EEA/UK users. */
  ads: boolean;
  /** Google Play Billing. Purchase token only; card details never reach the app. */
  billing: boolean;
  /** Files leave the device for server-side processing. */
  cloudProcessing: boolean;
  /** Text is sent to an inference provider. */
  aiProcessing: boolean;
  /** Everything the app does with user content happens on the device. */
  onDeviceOnly: boolean;
  /**
   * Sign-in and a MEBS server that stores account data. The generated policy
   * cannot describe this, so an app with it has a hand-written one in
   * lib/onedevs-legal.ts (see lib/legal.ts).
   */
  accounts?: boolean;
};

export type App = {
  /** URL segment: /apps/<slug> and /privacy/<slug>. */
  slug: string;
  /** Name as it should read on the site. */
  name: string;
  /** Play Store listing title, when it differs from the name above. */
  storeTitle?: string;
  /** One line under the name on its own page. */
  tagline: string;
  /** One plain sentence or two for the list. What it does, not why it is great. */
  summary: string;
  /** Paragraphs for the app's own page. */
  body: string[];
  /** What it does, in short lines. */
  highlights: string[];
  /** Android permissions the app asks for, and why. */
  permissions: { name: string; reason: string }[];
  /** Android applicationId. Used to build the Play link. */
  packageId?: string;
  screenshots?: { src: string; alt: string }[];
  compatibility?: string;
  faqs?: { question: string; answer: string }[];
  platform: string;
  stack: string;
  status: AppStatus;
  data: DataPractices;
};

export const apps: App[] = [
  {
    slug: "morpho",
    screenshots: [
      { src: "https://play-lh.googleusercontent.com/QRhklSQGRQPGaXz66tO4A1hsRfobXrxv3k5eitMetO2IzL4-XMBOsQo3xK6HbmUfXLGz7Sgw3NSO93UIus3Sgw=w526-h296-rw", alt: "Morpho app screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/Qq_-3tzds6aKT4MZV3yk9wb0rmFk2gHLONJw0siDzSw2qA5zziCuJPNVDGmpR7K-z_yQTDry0zmcorjdzMyYHJw=w526-h296-rw", alt: "Morpho app screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/FnhwTrh1KFM1enDcgeMaHYh_j_-Mj8h-YCPqRMnI5tCZjYyR9sY7wsvpWXi6QT-r8z9bOMF_EhNaSo1LpQ9crg=w526-h296-rw", alt: "Morpho app screenshot from its Google Play listing" },
    ],
    compatibility: "Android phones and tablets. Local tools run on-device; cloud conversions and AI tools require an internet connection.",
    faqs: [{"question":"Can Morpho work offline?","answer":"Yes. On-device tools work without an internet connection. Cloud conversions and AI features require connectivity."},{"question":"Does Morpho upload every file?","answer":"No. On-device tools process files locally. Only tasks that use cloud conversion or AI features send the selected file for processing."}],
    name: "Morpho: PDF & File Converter",
    storeTitle: "Morpho: PDF Scan & Compress",
    tagline: "File tools for the work you need to get done.",
    summary:
      "File tools for converting, compressing, merging, splitting, signing and extracting documents and media. The offline tools are free; cloud conversions and the AI tools come with Plus.",
    body: [
      "Most file tasks on a phone end with a web upload to a site you have never heard of. Morpho keeps the common ones on the device: compressing a PDF, merging pages, pulling text out of an image, signing a document, resizing a batch of photos. Those run locally, work with no signal, and nothing leaves your phone.",
      "The formats that genuinely need a server — the long tail of office and media conversions — go through Morpho Plus. Your file is passed straight through to the conversion service and comes back; nothing is kept in between.",
      "The available tools cover common document, image, audio and video tasks. Local tools run on the device; server-based conversions and AI features require an internet connection.",
    ],
    highlights: [
      "Convert, compress, merge, split and sign documents",
      "Image, audio and video conversion",
      "Text extraction from images and PDFs",
      "An invoice generator, with a full suite in progress",
      "Offline tools run with no connection at all",
    ],
    permissions: [
      { name: "Photos and media access", reason: "to open the files you pick and save the results back" },
      { name: "Internet", reason: "for cloud conversions, the AI tools, and ads on the free tier" },
    ],
    packageId: "cc.devbangs.morpho",
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Cloudflare Workers",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: true, aiProcessing: true, onDeviceOnly: false },
  },
  {
    slug: "search",
    screenshots: [
      { src: "https://play-lh.googleusercontent.com/Gu1GlDO08txXNGDatv3Asj_pytBbUkIYsFDQYg3mi6oNyGjhB-nB7mcEr6A0dDbNlV0Udrz47RAIKJaVjwoUKA=w526-h296-rw", alt: "Search browser screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/wUU6bqeqNiFi_k60SBc4LQsLypv3FZOAKfDrq2Qlw86VNxuyYrB_i_R8V7fkez1iHQv0fc6VnIcqpRacZnONPw=w526-h296-rw", alt: "Search browser screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/9xoREL02ho_gJE65u9Goihnpnv7jq1eA1p1HhHFNYXj5fPsSJ5-WqdLQNLldc0yjvKk_-JmxUC0EuV__E-UuIQ=w526-h296-rw", alt: "Search browser screenshot from its Google Play listing" },
    ],
    compatibility: "Android phones. Browsing requires an internet connection; saved offline pages can be read without one.",
    faqs: [{"question":"Can I read pages offline?","answer":"Yes. Search includes readable offline pages for content you have saved."},{"question":"Does Search require an account?","answer":"No. Your history, bookmarks and settings are stored on the device; there is no MEBS account or sync service."}],
    name: "Search: Private Web Browser",
    storeTitle: "Search: Private Web Browser",
    tagline: "A browser that stays out of the way.",
    summary:
      "A light Android browser built around a collapsing home feed, fast suggestions and readable offline pages. Pick an accent and the whole app follows it.",
    body: [
      "Search is a small browser. The home bar collapses as you scroll, suggestions appear as you type with the completion in bold so you can see what pressing enter will do, and pages you cannot reach fall back to something readable rather than a dinosaur.",
      "Pick an accent colour and it carries through the whole app — menu icons, dialogs, the offline pages, even the illustrations.",
      "Your history, bookmarks and settings are stored on the device. There is no account, no sync, and no server of ours between you and the web.",
    ],
    highlights: [
      "Collapsing home bar with a crossfade",
      "Suggestions with bold completion and history",
      "Readable offline pages",
      "Accent colour applied across the whole app",
      "History and bookmarks stay on the device",
    ],
    permissions: [
      { name: "Internet", reason: "to load the pages you visit and show ads on the home feed" },
      { name: "Storage", reason: "only when you download a file from a page" },
    ],
    packageId: "com.devbangs.search",
    platform: "Android",
    stack: "Kotlin, WebView",
    status: "live",
    data: { ads: true, billing: false, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    slug: "via",
    screenshots: [
      { src: "https://play-lh.googleusercontent.com/8GLK9WDg-ZrORv2D_6eTE47HkQcftVDqnH9mbbwwhg6xFUNlKABgQuveRHH0tWM9cdXUsvfO6za7rb69gKpzbbE=w526-h296-rw", alt: "Via media player screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/EpoHXvUeg5PEsWvyUcr7IcYnpB6W5RnfCJM_VwnyF7QgeJkYklyoXtmamg0fPLP-V8mbl5rQefibvGG8iOML8Q=w526-h296-rw", alt: "Via media player screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/YgyECVtmLxUO7oi_AOScho_cW1-cqraXBEG92yaSQrk33NplmsOoPmxAN6g76NCSD0_AVV2xL8aPAyJ3TZCHSQ=w526-h296-rw", alt: "Via media player screenshot from its Google Play listing" },
    ],
    compatibility: "Android phones and tablets. Plays audio and video files available on the device; playback does not require a network connection.",
    faqs: [{"question":"Does Via stream music?","answer":"Via is a local media player for audio and video already on your device, rather than a streaming catalogue."},{"question":"Can Via remember where I stopped?","answer":"Yes. It remembers playback position and playback speed for long listening sessions."}],
    name: "Via: Music & Video Player",
    storeTitle: "Via: Offline Music Player",
    tagline: "For what is already on your phone.",
    summary:
      "A player for the video and audio already on your phone. Sleep timer, resume position for long listens, remembered playback speed and a mini player you can swipe away.",
    body: [
      "Via plays the media on your device. No library to sign into, no catalogue to browse, no recommendations — it opens what you already have.",
      "The details are the point: it remembers where you stopped in a long audiobook or podcast, remembers the speed you listen at, has a sleep timer for playing yourself to sleep, and puts a mini player pill at the bottom with a progress ring you can swipe away.",
      "Everything about your media stays on the device — no account, no sync, nothing uploaded, and playback needs no connection. The free tier loads ads over the network; a one-time purchase removes them.",
    ],
    highlights: [
      "Plays local video and audio",
      "Resume position for audiobooks and podcasts",
      "Remembered playback speed",
      "Sleep timer",
      "Mini player with progress ring and swipe gestures",
      "One-time purchase removes ads",
    ],
    permissions: [
      { name: "Photos and media access", reason: "to find and play the media on your device" },
      { name: "Internet", reason: "to show ads on the free tier and confirm the ad-free purchase" },
    ],
    packageId: "app.devbangs.media",
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Media3",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    slug: "beampad",
    packageId: "com.devbangs.beampad",
    screenshots: [
      { src: "https://play-lh.googleusercontent.com/1nf4jORsQFJnO7yapVnCiA0cS_BwgDOOrDk-0WZy7RTDzlyQvizwhCTErEXPHw4ihLbqyuEFqs4NGNbRxBa16Q=w526-h296-rw", alt: "BeamPad app screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/hSVMHqs_AyjjF5NyhsoDgjGspDif1FLAT0EZjBjjXnCLaBVrzJUZt9uGzaJgp12cFtcVPjSqoh1sTj9X9kLtYw=w526-h296-rw", alt: "BeamPad app screenshot from its Google Play listing" },
      { src: "https://play-lh.googleusercontent.com/Odi3hYOk1kSEbMIowdOnn4Dmgmck8R8f9Ge2HqBl-82giEFn2S9HOA19jbTUWEAbAwFS0Yty6zTwpYoWPCRe=w526-h296-rw", alt: "BeamPad app screenshot from its Google Play listing" },
    ],
    compatibility: "An Android phone with Bluetooth HID support and a TV or streaming device that accepts a standard Bluetooth keyboard. Compatibility varies by TV model.",
    faqs: [{"question":"Does BeamPad need Wi-Fi?","answer":"No. BeamPad connects to the TV over Bluetooth and does not need the phone and TV to share a Wi-Fi network."},{"question":"Do I need to install BeamPad on my TV?","answer":"No. BeamPad runs on the Android phone and presents itself to a compatible TV as a Bluetooth keyboard and trackpad."},{"question":"Will BeamPad work with every smart TV?","answer":"No. The TV must support Bluetooth keyboard input. Check your TV model's Bluetooth input support before relying on it."}],
    name: "BeamPad: TV Keyboard & Mouse",
    storeTitle: "BeamPad: TV Keyboard & Mouse",
    tagline: "Your phone, as the TV's keyboard.",
    summary:
      "Turns the phone into a Bluetooth keyboard and trackpad for a TV. Nothing to install on the TV, no wifi, no account.",
    body: [
      "Typing a password on a TV with a remote is miserable. BeamPad registers your phone as a Bluetooth keyboard and trackpad, so the TV treats it as an ordinary input device.",
      "That means nothing to install on the TV, no shared wifi network, no pairing app, no account. If the TV can accept a Bluetooth keyboard, it can accept BeamPad.",
      "Free with ads, with a one-time purchase to remove them.",
    ],
    highlights: [
      "Phone acts as a Bluetooth keyboard and trackpad",
      "Nothing to install on the TV",
      "No wifi and no account needed",
      "One-time purchase removes ads",
    ],
    permissions: [
      { name: "Bluetooth", reason: "to register as a keyboard and connect to your TV" },
      { name: "Internet", reason: "to show ads on the free tier" },
    ],
    platform: "Android",
    stack: "Kotlin, Bluetooth HID",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    slug: "onedevs",
    name: "OneDevs",
    storeTitle: "OneDevs",
    tagline: "Developers testing each other's apps.",
    summary:
      "A community where Android developers test each other's apps, earn DevCoins for every test, and reach the twelve testers Google Play asks for before production.",
    body: [
      "Google Play asks a new developer account for twelve testers over fourteen days before an app can go to production. OneDevs is where developers find them: list your app on the Board, and other developers install it, use it and earn DevCoins for doing so. You earn yours the same way, by testing theirs.",
      "Missions put a small group on each other's apps every day for the full fourteen days, with the fee returned — and a share of what others forfeited — to everyone who did their part. Testers can send bug reports and suggestions straight to the developer.",
      "The Lab reads an APK on the phone and checks it the way a Play review would: manifest, permissions, target SDK, signing, size and store listing.",
    ],
    highlights: [
      "A Testing Board and a Live Apps board",
      "DevCoins for every genuine test, measured on the device",
      "Fourteen-day missions toward Google's twelve testers",
      "Bug reports and suggestions from testers",
      "The Lab: release, store-listing and device checks on an APK",
      "Premium and Pro plans with no ads",
    ],
    permissions: [
      { name: "Internet", reason: "to sign in, load the boards and missions, and show ads on the free plan" },
      { name: "Usage access", reason: "to measure how long you used the app you are testing; only that number of seconds is sent" },
      { name: "Notifications", reason: "for daily mission reminders and testing updates" },
    ],
    packageId: "com.devbangs.onedevs",
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Supabase",
    status: "building",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false, accounts: true },
  },
  {
    slug: "void-drifter",
    name: "Void Drifter",
    tagline: "",
    summary:
      "An endless runner written natively for Android rather than wrapped from the web. Ships are modelled in Blender and rendered on device.",
    body: [],
    highlights: [],
    permissions: [],
    platform: "Android",
    stack: "Kotlin, Blender",
    status: "building",
    data: { ads: false, billing: false, cloudProcessing: false, aiProcessing: false, onDeviceOnly: true },
  },
  {
    slug: "relic",
    name: "RELIC",
    tagline: "",
    summary:
      "A match-3 archaeology adventure. Clear the board to open a dig site, recover the artefact, move to the next one.",
    body: [],
    highlights: [],
    permissions: [],
    platform: "Android",
    stack: "Godot 4",
    status: "building",
    data: { ads: false, billing: false, cloudProcessing: false, aiProcessing: false, onDeviceOnly: true },
  },
  {
    slug: "siraj",
    name: "SIRAJ",
    tagline: "",
    summary:
      "An Islamic companion app: prayer times and adhan, Quran, adhkar and Qibla in one place. Working name.",
    body: [],
    highlights: [],
    permissions: [],
    platform: "Android",
    stack: "Kotlin, Jetpack Compose",
    status: "building",
    data: { ads: false, billing: false, cloudProcessing: false, aiProcessing: false, onDeviceOnly: true },
  },
];

export const playUrl = (packageId: string, campaign = "app_page") => {
  const referrer = new URLSearchParams({
    utm_source: "mebs_site",
    utm_medium: "website",
    utm_campaign: campaign,
  });
  return `https://play.google.com/store/apps/details?id=${packageId}&referrer=${encodeURIComponent(referrer.toString())}`;
};

export const liveApps = apps.filter((app) => app.status === "live");
export const buildingApps = apps.filter((app) => app.status === "building");

/** Apps with a page of their own — everything with real copy written for it. */
export const detailedApps = apps.filter((app) => app.body.length > 0);

export const appBySlug = (slug: string) => apps.find((app) => app.slug === slug);

export const hasDetailPage = (app: App) => app.body.length > 0;
