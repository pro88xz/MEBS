export type AppStatus = "live" | "building";

/**
 * What an app actually does with data. Every flag here is load-bearing: the
 * privacy pages are generated from these, so a wrong value produces a wrong
 * legal document. Change them only against the shipped code and the app's
 * Google Play Data safety form.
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

/** A screenshot served from /public, so it is indexed under mebs.app. */
export type Shot = {
  src: string;
  /** A narrower rendition for small screens (landscape shots only). */
  srcSmall?: string;
  width: number;
  height: number;
  /** What the image shows, for screen readers and image search. */
  alt: string;
  /** One short line shown under the image. */
  caption: string;
};

/** A video hosted on YouTube, shown as a still until the visitor presses play. */
export type Video = {
  youtubeId: string;
  title: string;
  description: string;
  /** Local poster image, so nothing loads from YouTube until play is pressed. */
  poster: string;
  /** ISO 8601 duration, e.g. PT1M18S. */
  duration: string;
  /**
   * The YouTube upload date (YYYY-MM-DD). VideoObject structured data is only
   * emitted when this is set, because Google requires it.
   */
  uploadDate?: string;
};

export type FeatureGroup = { title: string; items: string[]; pro?: boolean };

export type CompatibilityRow = {
  platform: string;
  examples: string;
  status: "works" | "limited" | "no";
  /** Where pairing starts on the device. */
  path?: string;
  note: string;
  guide?: string;
};

export type UseCase = { title: string; text: string; guide?: string };

export type Comparison = {
  columns: string[];
  rows: { label: string; values: string[] }[];
};

export type Plan = { name: string; price: string; items: string[]; highlight?: boolean };

export type App = {
  /** URL segment: /apps/<slug> and /privacy/<slug>. */
  slug: string;
  /** The exact Google Play listing title. */
  name: string;
  /** The product name on its own: BeamPad, Morpho, Search, Via. */
  shortName: string;
  /** Google Play category. */
  category: string;
  /** The Google Play short description, word for word. */
  playShortDescription: string;
  /** The line under the H1 on the app page. */
  tagline: string;
  /** One or two plain sentences for cards and meta descriptions. */
  summary: string;
  /** Paragraphs for the app's own page. */
  body: string[];
  /** What it does, in short lines. */
  highlights: string[];
  featureGroups?: FeatureGroup[];
  /** Android permissions the app asks for, and why. */
  permissions: { name: string; reason: string }[];
  /** Android applicationId. Used to build the Play link. */
  packageId?: string;
  icon?: string;
  /** The wide marketing image from the Play listing. */
  heroShot?: Shot;
  shots?: Shot[];
  /** Landscape screens (tablet layouts), shown in their own row. */
  wideShots?: Shot[];
  video?: Video;
  compatibility?: string;
  pricing?: string;
  languages?: string;
  faqs?: { question: string; answer: string }[];
  compatibilityTable?: CompatibilityRow[];
  useCases?: UseCase[];
  comparison?: Comparison;
  plans?: Plan[];
  /** A developer's explanation of how the app works and where its limits come from. */
  explainer?: { heading: string; paragraphs: string[] };
  platform: string;
  stack: string;
  status: AppStatus;
  data: DataPractices;
};

const landscape = (slug: string, file: string, alt: string, caption: string): Shot => ({
  src: `/images/apps/${slug}/${slug}-${file}.webp`,
  srcSmall: `/images/apps/${slug}/${slug}-${file}-960.webp`,
  width: 1600,
  height: 900,
  alt,
  caption,
});

const portrait = (slug: string, file: string, alt: string, caption: string, height = 1280): Shot => ({
  src: `/images/apps/${slug}/${slug}-${file}.webp`,
  width: 720,
  height,
  alt,
  caption,
});

export const apps: App[] = [
  {
    slug: "beampad",
    name: "BeamPad: TV Keyboard & Mouse",
    shortName: "BeamPad",
    category: "Tools",
    playShortDescription: "Bluetooth keyboard and mouse for TV. Type and navigate without Wi-Fi.",
    tagline: "Use your Android phone as a Bluetooth keyboard, mouse and remote for your TV.",
    summary:
      "Turn your Android phone into a Bluetooth keyboard, trackpad and TV remote. Type searches and Wi-Fi passwords on compatible TVs with nothing to install on the TV and no shared Wi-Fi.",
    icon: "/images/apps/beampad/beampad-app-icon.png",
    heroShot: {
      src: "/images/apps/beampad/beampad-tablet-keyboard-trackpad.webp",
      srcSmall: "/images/apps/beampad/beampad-tablet-keyboard-trackpad-960.webp",
      width: 1600,
      height: 900,
      alt: "BeamPad on an Android tablet: “cooking shows” typed in the keyboard box above Ctrl, Alt, Esc, Tab and arrow keys, with a trackpad beside it",
      caption: "Type the search on your phone or tablet keyboard; the trackpad sits beside it for anything that needs a pointer.",
    },
    shots: [
      portrait("beampad", "tv-remote", "BeamPad remote in the Obsidian finish: power, search and mute keys, a copper-ringed D-pad with OK, volume and channel rockers, and Back, Home, Menu and playback keys", "Remote: D-pad, volume, channels, Home and Back."),
      portrait("beampad", "keyboard", "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys", "Keyboard: searches, logins and Wi-Fi codes from your phone's keyboard, voice included."),
      portrait("beampad", "media-controls", "BeamPad media screen with TV & apps, YouTube, Netflix and VLC tabs, a Turn to seek jog dial around the play button, a volume slider, and Subtitles, Audio, PiP and Guide keys", "Media: a jog dial for scrubbing, with the right keys for TV, YouTube, Netflix and VLC."),
      portrait("beampad", "trackpad", "BeamPad trackpad screen: a dotted touch area with a Precision switch, and Left click and Right click buttons", "Trackpad: tap to click, two fingers to scroll, Precision when you need it."),
      portrait("beampad", "snippets", "BeamPad snippets list with a saved home Wi-Fi password, Netflix email, streaming login, photo link and address, each with a Send button", "Snippets: Wi-Fi codes and passwords, encrypted on your phone, sent in one tap."),
      portrait("beampad", "pc-keyboard", "BeamPad Pro full PC keyboard with Copy, Paste, Cut and Undo, F1 to F6, a number row, QWERTY keys, Ctrl, Win, Alt, Esc, Home, End, Del, PgUp and PgDn", "Full keyboard (Pro): F-keys, Ctrl, Alt, Win and shortcuts for computers and TVs."),
      portrait("beampad", "presentation-remote", "BeamPad Pro presentation remote in the Champagne finish: a timer, large Previous slide and Next slide buttons, Start, Black screen, Laser and End, and a pointer pad", "Present (Pro): next slide, a laser pointer, a black screen and a timer."),
      portrait("beampad", "finishes", "The six BeamPad Pro finishes shown as D-pads: Titanium, Champagne, Carbon, Obsidian, Midnight and Ceramic", "Finishes (Pro): every key, dial and D-pad follows the material you choose."),
    ],
    wideShots: [
      landscape("beampad", "tablet-remote-trackpad", "BeamPad on an Android tablet in the Obsidian finish: the remote's D-pad, volume, channel and playback keys beside a full trackpad", "Remote and trackpad on one screen."),
      landscape("beampad", "tablet-media-jog-dial", "BeamPad media controls on an Android tablet: TV & apps, YouTube, Netflix and VLC tabs, the Turn to seek jog dial, volume and a trackpad", "The jog dial scrubs through a film; the trackpad stays one thumb away."),
      landscape("beampad", "tablet-presentation-remote", "BeamPad Pro presentation remote on an Android tablet in the Champagne finish: Previous slide and Next slide, a timer, Start, Black screen, Laser and End", "Presenting from a tablet: big slide buttons, a timer and a laser pointer (Pro)."),
      landscape("beampad", "tablet-media-titanium", "BeamPad media controls on an Android tablet in the Titanium finish, with a brushed-metal jog dial and a deep navy play button", "The Titanium finish (Pro): brushed metal and deep navy."),
    ],
    video: {
      youtubeId: "Dsv0vtMOgdc",
      title: "BeamPad in 78 seconds: type, point and control your TV from your phone",
      description:
        "A tour of BeamPad's current interface: typing on the TV from the phone keyboard, the remote, the trackpad, the jog dial for scrubbing through a film, and the Pro presentation remote, full keyboard and finishes.",
      poster: "/images/apps/beampad/beampad-video-poster.webp",
      duration: "PT1M18S",
      uploadDate: "2026-12-02",
    },
    body: [
      "Typing on a TV with a remote means steering a cursor across an on-screen letter grid, one character at a time. A sixteen-character Wi-Fi password can take minutes and several attempts. BeamPad fixes that by turning your Android phone into a Bluetooth keyboard and trackpad, so the TV receives ordinary keystrokes and pointer movement the same way it would from a wireless keyboard.",
      "Because BeamPad connects over Bluetooth, the phone and TV do not need to share a Wi-Fi network, and nothing is installed on the TV. That is what makes it useful in the moment you need it most: entering the Wi-Fi password on a TV that is not online yet.",
      "Beyond typing, BeamPad works as a full TV remote — D-pad, OK, Back, Home, volume and media keys — with a trackpad for browsers and apps that use a cursor. Saved snippets send a Wi-Fi password, email address or login with one tap; they are encrypted with a key held in your phone's secure hardware and excluded from cloud backups.",
      "The media screen has a jog dial: turn it to scrub through a film, with the right keys for TV apps, YouTube, Netflix and VLC. On a tablet, the controls and the trackpad sit side by side on one screen.",
      "BeamPad Pro adds a Bluetooth gamepad for Android TV and PC, a full PC keyboard with F-keys and shortcuts, a presentation remote, macros, custom panels and six finishes — Titanium, Champagne, Carbon, Obsidian, Midnight and Ceramic — and removes ads.",
    ],
    highlights: [
      "Phone becomes a Bluetooth keyboard, trackpad and TV remote",
      "No Wi-Fi needed and nothing to install on the TV",
      "Type with your own phone keyboard — autocorrect, swipe and voice",
      "Encrypted snippets for Wi-Fi passwords and logins",
      "Works with Android TV, Google TV, Fire TV, PCs and more",
      "Free with ads; Pro unlocks gamepad, PC keys and presentations",
    ],
    featureGroups: [
      {
        title: "Bluetooth keyboard and mouse",
        items: [
          "Type on the TV with your phone's keyboard, including autocorrect, swipe typing or voice input",
          "Touchpad for moving and clicking the cursor, with two-finger scrolling where supported",
          "Control the cursor in compatible browsers, settings and apps",
          "No Wi-Fi network and no TV app required",
        ],
      },
      {
        title: "TV remote",
        items: [
          "Directional pad, OK, Back and Home",
          "Volume, mute and channel controls where supported",
          "Play, pause, skip, search and number pad",
          "Jog dial for scrubbing, with keys for TV apps, YouTube, Netflix and VLC",
          "Media controls from a widget, notification and Quick Settings tile where available",
        ],
      },
      {
        title: "Saved text snippets",
        items: [
          "Save a Wi-Fi password, login or address and send it with one tap",
          "Encrypted with a key stored in your phone's secure hardware",
          "Excluded from cloud backups; protected snippets need biometrics or your PIN",
        ],
      },
      {
        title: "BeamPad Pro",
        pro: true,
        items: [
          "Bluetooth gamepad with two sticks, D-pad, A/B/X/Y, bumpers and analog triggers",
          "PC keyboard with F1–F12, Ctrl, Alt and Windows shortcuts",
          "Presentation remote with next, back, pointer and black-screen controls",
          "Macros, custom panels, app launcher, air mouse and precision trackpad",
          "Live and voice typing, paste, gestures, device profiles and unlimited snippets",
          "Six finishes: Titanium, Champagne, Carbon, Obsidian, Midnight and Ceramic",
          "No ads",
        ],
      },
    ],
    permissions: [
      { name: "Nearby devices (Bluetooth)", reason: "to register your phone as a Bluetooth keyboard, mouse and gamepad and connect to the device you choose" },
      { name: "Notifications", reason: "optional, for the media-control notification" },
      { name: "Biometrics or screen lock", reason: "only to unlock snippets you have marked as protected" },
      { name: "Internet", reason: "to show ads on the free tier and verify Google Play purchases; typing itself goes over Bluetooth" },
    ],
    packageId: "com.devbangs.beampad",
    compatibility:
      "Works with devices that accept a standard Bluetooth keyboard, including Chromecast with Google TV, NVIDIA Shield, Amazon Fire TV and Fire TV Stick, and supported Sony, TCL, Hisense and Philips TVs, as well as Windows, macOS and ChromeOS computers. Support on Samsung and LG TVs can be limited, and some LG models accept keyboards only over USB. Apple TV accepts keyboard input but not BeamPad's gamepad. Roku does not support Bluetooth keyboards.",
    pricing: "Free with ads. BeamPad Pro is available as a monthly, yearly or lifetime purchase through Google Play, and you can watch an ad for 24 hours of Pro access.",
    languages: "English, French, Spanish and Portuguese",
    faqs: [
      { question: "Does BeamPad need Wi-Fi?", answer: "No. BeamPad connects to the TV over Bluetooth, so the phone and TV do not need to share a Wi-Fi network. That is why it can be used to type the Wi-Fi password on a TV that is not online yet." },
      { question: "Do I need to install anything on my TV?", answer: "No. BeamPad runs on your Android phone and presents itself to the TV as a standard Bluetooth keyboard and mouse. The TV only needs to accept Bluetooth keyboard input." },
      { question: "Which TVs does BeamPad work with?", answer: "Android TV and Google TV devices such as Chromecast with Google TV and NVIDIA Shield, Amazon Fire TV and Fire TV Stick, and supported Sony, TCL, Hisense and Philips TVs. Samsung and LG support can be limited by model, and Roku does not accept Bluetooth keyboards at all." },
      { question: "Do I still need the TV remote?", answer: "Usually once. Most TVs only accept a new Bluetooth device from their own pairing or accessories menu, so you need the remote (or the TV's buttons) to open that menu the first time. After pairing, BeamPad can take over." },
      { question: "Can BeamPad see or store what I type?", answer: "Keystrokes go from your phone to the paired device over Bluetooth and are not uploaded anywhere. Ads in the free version do not access saved snippets or the text you type. Snippets are encrypted on your phone and excluded from cloud backups." },
      { question: "Is BeamPad free?", answer: "Yes. The keyboard, mouse and TV remote are free with ads. BeamPad Pro — monthly, yearly or lifetime — adds the gamepad, PC keyboard, presentation remote and more, and removes ads. You can also watch an ad for 24 hours of Pro." },
      { question: "Does BeamPad work with a computer or projector?", answer: "Yes, with computers and projectors that accept a Bluetooth keyboard and mouse. Pro adds F-keys, Ctrl and Alt shortcuts and a presentation remote for slides." },
    ],
    compatibilityTable: [
      {
        platform: "Google TV",
        examples: "Chromecast with Google TV, Google TV models from Sony, TCL, Hisense and Philips",
        status: "works",
        path: "Profile picture → Settings → Remote & Accessories → Pair remote or accessory",
        note: "Keyboard and pointer both work. A few streaming apps are built for the D-pad only and ignore the pointer.",
        guide: "use-phone-as-keyboard-mouse-android-tv",
      },
      {
        platform: "Android TV",
        examples: "NVIDIA Shield, Android TV boxes and TVs",
        status: "works",
        path: "Settings → Remotes & Accessories → Add accessory (labels vary by maker)",
        note: "Same Bluetooth input support as Google TV; manufacturers rename the menu.",
        guide: "use-phone-as-keyboard-mouse-android-tv",
      },
      {
        platform: "Amazon Fire TV",
        examples: "Fire TV Stick, Fire TV Cube and Fire TV smart TVs",
        status: "works",
        path: "Settings → Controllers & Bluetooth Devices → Other Bluetooth Devices",
        note: "Keyboard support depends on the Fire TV generation; check your model before relying on it.",
        guide: "use-phone-as-keyboard-fire-tv-stick",
      },
      {
        platform: "Samsung Tizen TVs",
        examples: "Samsung Smart TVs",
        status: "limited",
        path: "Settings → General or Connection → External Device Manager → Input Device Manager → Bluetooth Device List",
        note: "Varies by model and year. Some models show no Bluetooth keyboard list at all.",
        guide: "pair-bluetooth-keyboard-samsung-smart-tv",
      },
      {
        platform: "LG webOS TVs",
        examples: "LG Smart TVs",
        status: "limited",
        path: "Varies by webOS version — follow the model's e-Manual",
        note: "Some LG models accept keyboards only over USB, not Bluetooth.",
        guide: "pair-bluetooth-keyboard-lg-webos-tv",
      },
      {
        platform: "Apple TV",
        examples: "Apple TV HD and 4K",
        status: "limited",
        path: "Settings → Remotes and Devices → Bluetooth",
        note: "Accepts keyboard typing and arrow-key navigation. BeamPad's gamepad is not supported.",
      },
      {
        platform: "Roku",
        examples: "Roku players and Roku TVs",
        status: "no",
        note: "Roku does not accept Bluetooth keyboards, so BeamPad cannot connect. Roku's own mobile app types over Wi-Fi instead.",
      },
      {
        platform: "Windows PCs",
        examples: "Windows 11 and 10 laptops and desktops",
        status: "works",
        path: "Settings → Bluetooth & devices → Add device → Bluetooth (Windows 11)",
        note: "Keyboard, trackpad and media keys. Pro adds F-keys, shortcuts and the presentation remote.",
        guide: "use-phone-as-presentation-clicker-and-mouse",
      },
      {
        platform: "Mac and Chromebook",
        examples: "macOS and ChromeOS computers",
        status: "works",
        path: "System Settings → Bluetooth (Mac) · Settings → Bluetooth → Pair new device (Chromebook)",
        note: "Works as a standard Bluetooth keyboard and mouse.",
        guide: "use-phone-as-presentation-clicker-and-mouse",
      },
    ],
    useCases: [
      { title: "Enter the Wi-Fi password on a new TV", text: "Type a long, case-sensitive password from your phone instead of hunting for each character. Bluetooth works before the TV is online.", guide: "type-wifi-password-on-smart-tv" },
      { title: "Sign in to streaming apps", text: "Send your email address and password with a saved snippet rather than typing them twice on a letter grid." },
      { title: "Search without the letter grid", text: "Type searches in YouTube, Netflix or the TV's own search with your phone keyboard — autocorrect, swipe and voice included.", guide: "use-android-phone-as-tv-keyboard" },
      { title: "When the remote is lost or dead", text: "Once paired, BeamPad's D-pad, Back, Home and volume keys stand in for the remote.", guide: "control-smart-tv-from-phone-without-remote" },
      { title: "Present slides from your pocket", text: "Next slide, laser pointer, black screen and a timer for presentations on a laptop or projector (Pro).", guide: "use-phone-as-presentation-clicker-and-mouse" },
      { title: "Play games with a phone gamepad", text: "Two sticks, a D-pad, face buttons and analog triggers for Android TV and PC games and emulators (Pro).", guide: "use-phone-as-game-controller-android-tv-pc" },
    ],
    comparison: {
      columns: ["BeamPad", "TV's on-screen keyboard", "TV maker's remote app", "Physical Bluetooth keyboard"],
      rows: [
        { label: "Works before the TV is on Wi-Fi", values: ["Yes", "Yes", "No — needs the same Wi-Fi network", "Yes"] },
        { label: "Type with your phone keyboard (autocorrect, swipe, voice)", values: ["Yes", "No", "Usually", "No"] },
        { label: "Mouse pointer and trackpad", values: ["Yes", "No", "Sometimes", "Only with a combo keyboard"] },
        { label: "Saved passwords and logins", values: ["Yes, encrypted on the phone", "No", "No", "No"] },
        { label: "Works across TV brands", values: ["Any device that accepts a Bluetooth keyboard", "Built into each TV", "One brand per app", "Any device that accepts a Bluetooth keyboard"] },
        { label: "Extra hardware to buy", values: ["None", "None", "None", "A keyboard"] },
      ],
    },
    plans: [
      {
        name: "BeamPad Free",
        price: "Free, with ads",
        items: ["Bluetooth keyboard with your phone's own keyboard", "Trackpad with two-finger scrolling", "TV remote: D-pad, OK, Back, Home, volume and channels", "Media controls, widget and Quick Settings tile", "Saved, encrypted text snippets"],
      },
      {
        name: "BeamPad Pro",
        price: "Monthly, yearly or lifetime on Google Play",
        highlight: true,
        items: ["Everything in Free, with no ads", "Bluetooth gamepad for Android TV and PC", "PC keyboard: F1–F12, Ctrl, Alt and shortcuts", "Presentation remote with pointer and timer", "Macros, custom panels, app launcher and command palette", "Live and voice typing, paste, air mouse and precision trackpad", "Device profiles, gestures and unlimited snippets", "Six finishes for every key, dial and D-pad"],
      },
    ],
    explainer: {
      heading: "Why some TVs accept BeamPad and others do not",
      paragraphs: [
        "Bluetooth is not one feature but a family of profiles. Headphones and speakers use audio profiles; keyboards, mice and gamepads use the Human Interface Device (HID) profile. A TV can support one family without the other — which is why a TV that pairs happily with headphones may never show a keyboard in its list.",
        "BeamPad uses Android's built-in Bluetooth HID device profile to present your phone as a standard keyboard, mouse and gamepad. The TV is the host, exactly as it would be for a wireless keyboard from a shop, so there is no app to install on the TV and no network involved.",
        "That design also sets the limits. If the TV's software does not accept Bluetooth keyboards — Roku, and some Samsung and LG models — no phone app can change that. And because most TVs only accept a new input device from their own pairing menu, you usually need the TV remote once, to open that menu the first time.",
        "Your keystrokes travel only over the Bluetooth link between your phone and the paired device. They are not sent to a server, and ads in the free version have no access to what you type or to your saved snippets.",
      ],
    },
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Bluetooth HID",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    slug: "morpho",
    name: "Morpho: PDF Scan & Compress",
    shortName: "Morpho",
    category: "Productivity",
    playShortDescription: "PDF converter, scanner & compressor for images, audio and video — works offline.",
    tagline: "133 PDF, image, audio and video tools — 118 of them work offline, on your phone.",
    summary:
      "An all-in-one PDF, image, audio and video toolkit for Android. Merge, compress, sign and scan PDFs, convert files and extract text — most tools run offline with no upload and no account.",
    icon: "/images/apps/morpho/morpho-app-icon.png",
    heroShot: {
      src: "/images/apps/morpho/morpho-file-tools-home.webp",
      srcSmall: "/images/apps/morpho/morpho-file-tools-home-960.webp",
      width: 1400,
      height: 1075,
      alt: "Morpho home screen on an Android phone showing an invoice generator, PDF metadata remover and other file tools",
      caption: "Morpho keeps everyday file tools in one place on your phone.",
    },
    shots: [
      portrait("morpho", "convert-any-format", "Morpho converting PDF, Word, Excel, image, audio and video files between formats", "Convert documents, images, audio and video.", 1080),
      portrait("morpho", "all-tools", "Morpho tool grid with PDF, image, video, audio, convert, compress, merge, split, rotate, unlock, protect, OCR, watermark and eSign", "Every tool, one tap away.", 1080),
      portrait("morpho", "tool-categories", "Morpho All tools screen grouped into PDF, image, convert, video, audio and text categories", "Tools grouped by the job you need done.", 1082),
      portrait("morpho", "popular-offline-tools", "Morpho popular tools list including PDF to Word, PDF compressor, merge PDF, image compressor and background remover", "Most tools work offline, on the device.", 1082),
      portrait("morpho", "merge-pdf-offline", "Morpho Merge PDF tool marked Works offline, with Choose, Adjust and Save steps", "Merge PDFs offline in three steps.", 1080),
      portrait("morpho", "merge-pdf-save", "Morpho Merge PDF with files selected, Save PDF and Share buttons and suggestions to compress or watermark next", "Smart next steps: merge, then compress, then protect.", 960),
    ],
    body: [
      "Most file jobs on a phone end with an upload to a website you have never heard of. Morpho keeps them on the device instead. Of its 133 tools, 118 run entirely offline: merging and compressing PDFs, signing, scanning documents with the camera, resizing and converting images, removing image metadata and pulling text out of screenshots with on-device OCR.",
      "The 15 tools that genuinely need a server — Office conversions such as PDF to Word, Excel and PowerPoint, video compression, MP3 conversion, audio transcription and the AI writing tools — say so before you pick a file, so you always know where your file is going. There is no sign-in and no account.",
      "Describe the job — “this PDF is too big”, “photos into one PDF” — and Morpho finds the tool. Finish one task and it suggests the natural next step, passing your file straight through: merge, then compress, then protect.",
    ],
    highlights: [
      "133 tools; 118 work offline on the device",
      "Merge, split, compress, sign and protect PDFs",
      "Scan documents and extract text with on-device OCR",
      "Convert images, audio, video and Office files",
      "No account and no sign-in",
      "Morpho Plus unlocks the 15 online tools and removes ads",
    ],
    featureGroups: [
      { title: "PDF tools", items: ["Merge, split, crop and reorder pages", "Compress a PDF to a smaller size", "Sign, draw and highlight", "Watermarks, page numbers, headers and footers", "Password-protect or unlock a PDF you own", "Convert PDF to and from Word, Excel and PowerPoint", "Scan a document with your camera"] },
      { title: "Image tools", items: ["Compress and resize to exact dimensions", "Remove a photo's background", "Crop, rotate, blur and sharpen", "Convert between JPG, PNG, WebP and HEIC", "Read and strip image metadata"] },
      { title: "Audio and video", items: ["Speech to text", "Trim video and audio", "Convert video to audio", "Boost quiet audio", "Make GIFs", "Record voice notes"] },
      { title: "Text and builders", items: ["OCR text extraction from images and screenshots", "Invoice generator and resume builder", "Word counter, JSON formatter, Base64 and hash tools", "Password and QR code generators"] },
    ],
    permissions: [
      { name: "Files you choose", reason: "Morpho opens only the files you pick in Android's file or photo picker, and saves results where you choose" },
      { name: "Camera", reason: "only when you scan a document" },
      { name: "Microphone", reason: "only when you record a voice note" },
      { name: "Internet", reason: "for the 15 online tools, ads on the free tier and verifying Morpho Plus" },
    ],
    packageId: "cc.devbangs.morpho",
    compatibility: "Android phones and tablets. 118 tools work with no connection; the 15 online tools need the internet and Morpho Plus.",
    pricing: "Free with ads. Morpho Plus removes ads and unlocks the 15 internet-powered tools.",
    faqs: [
      { question: "Does Morpho upload my files?", answer: "Not for the 118 offline tools: the file is read, processed and saved on your phone. The 15 online tools send the selected file to Morpho's converter to do the work, and every tool tells you which kind it is before you pick a file." },
      { question: "Can Morpho compress a PDF offline?", answer: "Yes. PDF compression, merging, splitting, signing and page tools all run on the device with no connection." },
      { question: "Do I need an account?", answer: "No. There is no sign-in and no account." },
      { question: "What does Morpho Plus add?", answer: "Plus removes ads and unlocks the internet-powered tools: Office conversions, video compression, audio transcription and AI writing help. Everything else stays free and offline." },
    ],
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Cloudflare Workers",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: true, aiProcessing: true, onDeviceOnly: false },
  },
  {
    slug: "search",
    name: "Search: Private Web Browser",
    shortName: "Search",
    category: "Communication",
    playShortDescription: "Private web browser with ad blocker, search, tabs, bookmarks and downloads.",
    tagline: "A fast, private Android browser with a built-in ad blocker and a lockable incognito mode.",
    summary:
      "A fast, private web browser for Android with a built-in ad blocker, lockable Night Owl incognito tabs, offline pages, read aloud, a video downloader and home screen widgets. No account, no sign-up.",
    icon: "/images/apps/search/search-app-icon.png",
    shots: [
      portrait("search", "ad-blocker", "Search browser showing a recipe website with ads and trackers blocked", "Built-in ad blocker: fewer ads and trackers."),
      portrait("search", "night-owl-private-browsing", "Search's Night Owl private browsing screen, which saves no history, cookies or form data", "Night Owl: private tabs you can lock."),
      portrait("search", "search-suggestions", "Search address bar showing suggestions as you type, with voice search and a QR scanner", "Suggestions as you type, voice search and QR."),
      portrait("search", "top-stories", "Search home page news feed with top stories from named publishers", "Top stories on your home page."),
      portrait("search", "home-page-styles", "Search browsing experience options: Explore, Focus and Zen home pages", "Three home pages: Explore, Focus or Zen."),
      portrait("search", "tab-switcher", "Search visual tab switcher with open pages shown as thumbnails", "Switch tabs at a glance."),
      portrait("search", "menu-tools", "Search menu with tabs, Night Owl, page tools, history and downloads", "Every tool in one short menu."),
      portrait("search", "home-screen-widget", "Search widget on an Android home screen with a search box, voice search and QR scan", "Home screen widget with voice and QR."),
    ],
    body: [
      "Search is a lightweight Android browser built on Android's own web engine, so it stays small and pages load quickly with ads blocked. The built-in ad and pop-up blocker needs no extension, and a weekly count shows how many ads and trackers it stopped and how much data it saved.",
      "Night Owl is the private mode: no history, cookies or form data are saved, private tabs can be locked with your fingerprint, face or PIN, and they are hidden from screenshots and the recent-apps screen. Tracking tags are removed from links you open, copy and share.",
      "Around that sit the things you use every day: suggestions from your bookmarks, history and open tabs; voice search and a QR scanner; offline pages that keep their pictures; read aloud; a download manager; and three home page styles. Your history, bookmarks, tabs and settings stay on your phone, and there is no account.",
    ],
    highlights: [
      "Built-in ad, tracker and pop-up blocker",
      "Night Owl private tabs, lockable with fingerprint or PIN",
      "Offline pages, reader mode and read aloud",
      "Voice search, QR scanner and home screen widgets",
      "Download manager and video downloader",
      "History and bookmarks stay on the device",
    ],
    featureGroups: [
      { title: "Privacy and security", items: ["Night Owl private browsing with lockable tabs", "Private tabs hidden from screenshots and recent apps", "Tracking tags removed from links", "Safe Browsing, HTTPS-only mode and third-party cookie blocking", "Per-site camera, microphone, location and pop-up permissions"] },
      { title: "Ad blocker", items: ["Blocks ads, trackers, pop-ups and video autoplay", "Weekly count of blocked ads and data saved", "Allow ads on the sites you choose"] },
      { title: "Reading and offline", items: ["Save pages with their pictures for offline reading", "Read aloud, reader mode and page translator", "Data saver for mobile data"] },
      { title: "Search and shortcuts", items: ["Google, Bing, DuckDuckGo, Brave, Ecosia, Startpage, Yahoo or Yandex", "Voice search, QR and barcode scanner", "Home screen widget, Quick Settings tile and app shortcuts"] },
    ],
    permissions: [
      { name: "Internet", reason: "to load the pages you visit and show ads on the free tier (never in private browsing)" },
      { name: "Camera", reason: "only when you scan a QR code or barcode, or a website you allow asks to use it" },
      { name: "Microphone and location", reason: "only when a website asks and you allow it for that site" },
      { name: "Storage", reason: "to save the files you choose to download" },
    ],
    packageId: "com.devbangs.search",
    compatibility: "Android phones. Browsing needs an internet connection; saved offline pages open without one.",
    pricing: "Free with ads, never shown in private browsing. Supporters can turn ads off with an in-app purchase.",
    faqs: [
      { question: "Does Search have an ad blocker?", answer: "Yes. It blocks ads, trackers, pop-ups and video autoplay without an extension, and you can allow ads on sites you want to support." },
      { question: "Is private browsing really private?", answer: "In Night Owl, no history, cookies or form data are saved, and private tabs can be locked and hidden from screenshots. Websites and your network provider can still see your visits, as with any browser." },
      { question: "Do I need an account?", answer: "No. History, bookmarks, tabs, offline pages and settings stay on your phone." },
    ],
    platform: "Android",
    stack: "Kotlin, Android WebView",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    slug: "via",
    name: "Via: Offline Music Player",
    shortName: "Via",
    category: "Music & Audio",
    playShortDescription: "Play music, videos, podcasts & audiobooks offline. Resume where you stopped.",
    tagline: "One offline player for the music, videos, podcasts and audiobooks already on your phone.",
    summary:
      "An offline music and video player for files already on your phone, with a 10-band equalizer, synced lyrics, resume position for audiobooks and podcasts, a sleep timer and DLNA casting. No account.",
    icon: "/images/apps/via/via-app-icon.png",
    heroShot: {
      src: "/images/apps/via/via-music-and-video-player.webp",
      srcSmall: "/images/apps/via/via-music-and-video-player-960.webp",
      width: 1600,
      height: 800,
      alt: "Via Music and Video, an offline media player for Android",
      caption: "Via plays the media you already own, with no streaming catalogue and no account.",
    },
    shots: [
      portrait("via", "music-library", "Via music library listing local tracks with favourites and shuffle", "Your local music library.", 1080),
      portrait("via", "equalizer", "Via 10-band equalizer with Flat, Bass, Warm, Vocal and Bright presets and a loudness control", "10-band equalizer with presets.", 1080),
      portrait("via", "now-playing", "Via now playing screen with album art, seek bar, shuffle, repeat, playback speed and sleep timer", "Now playing, with speed and sleep timer.", 1080),
      portrait("via", "playlists", "Via playlists screen with My playlists and Smart playlists tabs", "Playlists and smart playlists.", 1080),
      portrait("via", "library-search", "Via library search finding tracks as you type", "Find anything in your library.", 1080),
      portrait("via", "settings", "Via settings for display quality, reactive artwork and rescanning the device library", "Settings that stay out of the way.", 1080),
    ],
    body: [
      "Via is an offline music and video player for the files already on your phone. Music, videos, podcasts and audiobooks live in one library, with no account, no sign-up and no streaming subscription. Playback never needs a connection.",
      "It remembers the exact position in every file, so a long audiobook, podcast episode or film picks up where you stopped. Playback speed goes up to 2×, the sleep timer can fade out or stop at the end of a track, and your preferred speed is kept for spoken-word content.",
      "For music there is a 10-band equalizer with presets, ReplayGain levelling, a limiter, synced lyrics from your files or .lrc files, and high-resolution format details. Via Share sends local music and video to DLNA TVs, receivers and speakers on the same Wi-Fi. The free version shows one small banner in Settings — never during playback — and a one-time purchase removes it.",
    ],
    highlights: [
      "Music, video, podcasts and audiobooks in one offline player",
      "Resume position and playback speed remembered per file",
      "10-band equalizer, ReplayGain and limiter",
      "Synced lyrics from tags and .lrc files",
      "Sleep timer and picture-in-picture video",
      "Cast to DLNA TVs and speakers with Via Share",
    ],
    featureGroups: [
      { title: "Music", items: ["MP3, FLAC, AAC/M4A, Ogg, Opus and WAV", "Background playback with lock-screen controls", "Playlists, favourites, shuffle and repeat", "Format, bit depth and sample rate details"] },
      { title: "Sound", items: ["10-band equalizer with presets", "Preamp, bass and spatial sound for headphones", "ReplayGain volume levelling and a limiter"] },
      { title: "Podcasts and audiobooks", items: ["Exact position remembered for each file", "Speed up to 2×, kept per content type", "Sleep timer that fades out or stops at track end"] },
      { title: "Video", items: ["MP4, MKV, WebM and other formats your phone decodes", "Fit or fill, 10-second skip, picture-in-picture", "Continue watching from where you stopped"] },
    ],
    permissions: [
      { name: "Music, audio, photos and videos", reason: "to find and play the media stored on your device" },
      { name: "Notifications", reason: "for playback controls in the notification shade and on the lock screen" },
      { name: "Wi-Fi network", reason: "for Via Share casting to DLNA devices on your network" },
      { name: "Internet", reason: "for the Settings banner on the free version, optional artwork and lyric lookups (off until you turn them on) and verifying the ad-free purchase" },
    ],
    packageId: "app.devbangs.media",
    compatibility: "Android phones and tablets. Plays audio and video stored on the device; playback does not need a network connection.",
    pricing: "Free, with one small banner in Settings. A one-time purchase removes it.",
    languages: "English, Spanish, Portuguese, French, German, Russian, Turkish, Indonesian, Hindi, Vietnamese and Japanese",
    faqs: [
      { question: "Does Via stream music?", answer: "No. Via plays music, video, podcast and audiobook files already on your phone. It has no streaming catalogue and does not download podcast episodes." },
      { question: "Does Via remember where I stopped?", answer: "Yes. It remembers the exact playback position for each file and your preferred speed for podcasts and audiobooks." },
      { question: "Does Via need the internet?", answer: "Playback does not. The internet is used only for optional artwork and lyric lookups, which stay off until you enable them, and for the free version's banner and the purchase that removes it." },
    ],
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Media3",
    status: "live",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false },
  },
  {
    // Not public. Kept only so its hand-written legal documents (required by
    // Google Play for an app with accounts) stay served at /privacy/onedevs,
    // /terms/onedevs, /refund/onedevs and /delete/onedevs.
    slug: "onedevs",
    name: "OneDevs",
    shortName: "OneDevs",
    category: "Tools",
    playShortDescription: "",
    tagline: "",
    summary: "",
    body: [],
    highlights: [],
    permissions: [],
    packageId: "com.devbangs.onedevs",
    platform: "Android",
    stack: "Kotlin, Jetpack Compose, Supabase",
    status: "building",
    data: { ads: true, billing: true, cloudProcessing: false, aiProcessing: false, onDeviceOnly: false, accounts: true },
  },
];

/**
 * Apps whose links go through WASSCE Tutor's tracking link instead of straight
 * to Google Play. It counts each click in WASSCE Tutor's Admin -> App clicks
 * (source "MEBS website", page = where the link is on this site, button = the
 * kind of link), then opens the Play listing with the same tags in its install
 * referrer: utm_source mebs_site, utm_campaign the placement, utm_content the
 * kind of link. So Play Console keeps reporting this site as mebs_site.
 */
const TRACKED: Record<string, string> = {
  "com.devbangs.beampad": "https://wasscetutor.com/go/beampad",
};

/** A tag the tracking link accepts: lowercase letters, digits, "-" and "_", at most `max` long. */
const trackingTag = (value: string, max: number) =>
  value.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").slice(0, max) || "unknown";

/**
 * Google Play link with an install referrer, so installs from the site show up
 * separately in Play Console (Acquisition → Third-party referrals). For an app
 * in TRACKED, the link goes through its tracking link first (see above).
 */
export const playUrl = (packageId: string, campaign = "app_page", medium = "website") => {
  const tracked = TRACKED[packageId];
  if (tracked) {
    const query = new URLSearchParams({ s: "mebs_site", pg: trackingTag(campaign, 60), p: trackingTag(medium, 40) });
    return `${tracked}?${query.toString()}`;
  }
  const referrer = new URLSearchParams({
    utm_source: "mebs_site",
    utm_medium: medium,
    utm_campaign: campaign,
  });
  return `https://play.google.com/store/apps/details?id=${packageId}&referrer=${encodeURIComponent(referrer.toString())}`;
};

/** Plain listing URL, for structured data (schema.org installUrl and sameAs name the real listing). */
export const listingUrl = (packageId: string) => `https://play.google.com/store/apps/details?id=${packageId}`;

/** Apps that are public: live on Google Play, with a page on this site. */
export const liveApps = apps.filter((app) => app.status === "live");

/** Kept for existing imports: every app with a page is a live app. */
export const detailedApps = liveApps;

export const appBySlug = (slug: string) => apps.find((app) => app.slug === slug);

export const liveAppBySlug = (slug: string) => liveApps.find((app) => app.slug === slug);

export const hasDetailPage = (app: App) => app.status === "live" && app.body.length > 0;

export const beampad = apps.find((app) => app.slug === "beampad") as App & { packageId: string };

/** Tracked Play link for BeamPad from a given placement on the site. */
export const beampadInstallUrl = (campaign: string, medium = "website") => playUrl(beampad.packageId, campaign, medium);
