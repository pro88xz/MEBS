import { appBySlug } from "./apps";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  /** A highlighted caution or tip shown after the section body. */
  note?: string;
};

export type GuideFigure = {
  /** Index of the section the figure follows. */
  after: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Guide = {
  slug: string;
  title: string;
  /** Title tag when it should differ from the H1 (keep under ~60 characters). */
  seoTitle?: string;
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  app: "beampad" | "morpho" | "via" | "search";
  /** The direct answer, shown first, before any background. */
  keyPoints?: string[];
  figures?: GuideFigure[];
  /**
   * Real test results only — devices you have personally tested. Renders a
   * "Tested devices" table on the guide when present. Never fill with guesses.
   */
  testedOn?: { device: string; software?: string; date: string; result: "Works" | "Partly" | "Fails"; notes?: string }[];
  sections: GuideSection[];
  references?: { label: string; url: string }[];
  /** Guides to show first under "Related guides" (slugs). */
  related?: string[];
};

/** Stable anchor for a section heading. */
export const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const guides: Guide[] = [
  {
    slug: "type-wifi-password-on-smart-tv",
    title: "How to Type a Wi-Fi Password on a Smart TV From Your Phone",
    seoTitle: "Enter a Wi-Fi Password on a Smart TV From Your Phone",
    description: "Enter a long Wi-Fi password on a compatible smart TV using your Android phone as a Bluetooth keyboard. Learn what you need, how pairing works and when a TV remote is still required.",
    excerpt: "Skip the TV's on-screen letter-by-letter keyboard. On a TV that accepts Bluetooth keyboard input, BeamPad lets you type the Wi-Fi password from your Android phone without a shared Wi-Fi connection.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "Pair BeamPad with the TV over Bluetooth, highlight the TV's Wi-Fi password box, and type the password on your phone.",
      "It works before the TV is online: Bluetooth pairing does not use Wi-Fi, and nothing is installed on the TV.",
      "The TV must accept Bluetooth keyboards — Google TV, Android TV and Fire TV devices generally do; Roku does not. You need the TV remote once to open the pairing menu.",
      "Save the password as an encrypted BeamPad snippet and you can send it again in one tap."
    ],
    figures: [
      {
            "after": 1,
            "src": "/images/guides/type-wifi-password-from-phone-steps.webp",
            "width": 1600,
            "height": 685,
            "alt": "Three steps to type a Wi-Fi password on a smart TV from a phone: pair once with the TV remote, highlight the password field, type or send a saved snippet",
            "caption": "The whole method in three steps. The TV remote is needed only for the first pairing step."
      },
      {
            "after": 3,
            "src": "/images/apps/beampad/beampad-snippets.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad snippets list with a saved home Wi-Fi password, Netflix email, streaming login, photo link and address, each with a Send button",
            "caption": "Snippets keep a Wi-Fi password or login on the phone, encrypted, and send it to the TV in one tap."
      }
    ],
    sections: [
      { heading: "Why this works before the TV is online", paragraphs: [
        "A smart TV normally asks for its Wi-Fi password before it can connect to your home network. That creates an awkward first step: you need to enter the password on the TV, often by moving a remote across an on-screen keyboard.",
        "BeamPad uses Bluetooth Human Interface Device (HID) input. Your Android phone presents itself as a Bluetooth keyboard and trackpad, so a compatible TV receives ordinary keyboard input directly. Bluetooth pairing does not depend on the TV already having an internet connection or sharing your Wi-Fi network.",
        "The important condition is TV support for Bluetooth keyboards. Bluetooth audio support by itself is not enough, and compatibility varies by model."
      ]},
      { heading: "What you need", bullets: [
        "An Android phone with Bluetooth enabled and BeamPad installed.",
        "A smart TV or streaming device that accepts Bluetooth keyboard input, not just Bluetooth headphones or speakers.",
        "Access to the TV's Bluetooth pairing or external-device settings.",
        "The TV remote may be needed once to open those settings and start pairing. BeamPad does not remove that initial menu-navigation requirement."
      ]},
      { heading: "Connect BeamPad and enter the password", steps: [
        "Install and open BeamPad on your Android phone. Keep the phone close to the TV while pairing.",
        "Using the TV's own remote, open its settings and find the Bluetooth, accessories, external devices or input-device pairing screen. The exact menu name and location depend on the TV.",
        "Start the TV's search for a new Bluetooth device. On the phone, put BeamPad into its Bluetooth connection or pairing flow.",
        "When BeamPad appears in the TV's available-device list, select it. Complete any pairing confirmation or PIN prompt shown on either screen. Follow the TV's displayed instructions if it asks you to type a code and confirm it.",
        "Return to the TV's network or Wi-Fi setup and highlight the password field. Use BeamPad's keyboard on the phone to enter the password, checking upper-case letters, symbols and numbers carefully.",
        "Submit the password using the keyboard's appropriate Enter action or the TV's on-screen confirmation control. Wait for the TV to report whether it connected, then disconnect or close BeamPad when you are finished."
      ]},
      { heading: "Save time with a carefully checked password", paragraphs: [
        "Wi-Fi passwords are case-sensitive. Before submitting, check that you have not confused similar characters such as zero and the letter O, or upper-case I and lower-case l. If the TV offers a show-password control, use it to verify the entry before connecting.",
        "If you use BeamPad's snippet feature, you can prepare frequently entered text on the phone and send it as keyboard input. Treat a saved Wi-Fi password as a credential: only store it on a phone you control, protect that phone with its screen lock, and remove the snippet when it is no longer needed."
      ]},
      { heading: "Which TVs can use this method?", paragraphs: [
        "This method is for TVs and streaming devices that accept a standard Bluetooth keyboard as an input device. The presence of Bluetooth in a product specification does not prove keyboard support; some devices support Bluetooth audio accessories only, while others restrict which input devices can pair.",
        "Check the manual or the manufacturer's support information for your exact model and software version. Look specifically for Bluetooth keyboard or HID input support. Do not assume that every model from a brand supports it, and do not rely on this method if the device only offers Bluetooth audio pairing.",
        "If your TV does not support Bluetooth keyboard input, BeamPad cannot make it accept keyboard input. Use the manufacturer's supported remote or input method instead."
      ]},
      { heading: "If pairing or typing does not work", bullets: [
        "Confirm that the TV is searching for input devices and not only audio devices.",
        "Keep the phone near the TV and make sure BeamPad remains in its active pairing or connected state.",
        "If the TV shows a pairing code, follow the exact on-screen confirmation sequence.",
        "Remove an obsolete BeamPad pairing from the TV and try pairing again if the connection appears stuck.",
        "Check the TV manual for restrictions on Bluetooth keyboards, supported layouts or external input devices.",
        "If pairing succeeds but text does not appear, test in another TV text field and check whether the TV accepts external keyboard input in that screen."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Does the TV need Wi-Fi first? No. Bluetooth pairing works independently of the TV's internet connection.",
        "Do the phone and TV need to be on the same Wi-Fi network? No. BeamPad communicates with the TV over Bluetooth.",
        "Do I need to install an app on the TV? No. BeamPad runs on the Android phone; the TV must already support Bluetooth keyboard input.",
        "Can I pair without the TV remote? Usually you need the TV's own remote or another existing control method to open Bluetooth settings and start pairing. The exact process depends on the TV.",
        "Will it work with every smart TV? No. Support for Bluetooth keyboard input varies by model. Confirm that exact capability before relying on BeamPad."
      ]}
    ]
  },
  {
    "slug": "use-android-phone-as-tv-keyboard",
    "title": "How to Use Your Android Phone as a Keyboard for Your TV",
    "seoTitle": "Use Your Android Phone as a TV Keyboard (Bluetooth)",
    "description": "Turn your Android phone into a Bluetooth keyboard and trackpad for your TV. Which TVs accept it, where each brand's pairing menu is, and how to type with your phone's own keyboard.",
    "excerpt": "Your phone can become a real Bluetooth keyboard for your TV — no Wi-Fi, no TV app. Here is which TVs accept it, where to pair it on each brand, and how to type comfortably once it is connected.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 7,
    "app": "beampad",
    "keyPoints": [
      "Install BeamPad on your Android phone, open the TV's Bluetooth or accessories menu, and pair the phone like a wireless keyboard.",
      "The TV sees a standard Bluetooth keyboard and mouse, so nothing is installed on the TV and no Wi-Fi network is involved.",
      "Google TV, Android TV and Fire TV devices generally accept it; Samsung and LG depend on the model; Roku does not support Bluetooth keyboards.",
      "Type with your phone's own keyboard — autocorrect, swipe and voice typing all work — and use the trackpad to point and click."
    ],
    "figures": [
      {
        "after": 0,
        "src": "/images/guides/how-beampad-connects-phone-to-tv.webp",
        "width": 1600,
        "height": 932,
        "alt": "Diagram: an Android phone running BeamPad sends keystrokes, pointer movement and media keys over Bluetooth HID to a TV, box or computer, with no Wi-Fi, TV app or account",
        "caption": "How BeamPad works: the phone presents itself as a Bluetooth keyboard and mouse, so the TV needs no app and no Wi-Fi."
      },
      {
        "after": 1,
        "src": "/images/guides/bluetooth-audio-vs-keyboard-profiles.webp",
        "width": 1600,
        "height": 851,
        "alt": "Diagram comparing Bluetooth audio profiles for headphones and speakers with the HID profile used by keyboards, mice, gamepads and BeamPad",
        "caption": "A TV that pairs with headphones has audio support. Keyboards need the separate HID (input) profile."
      },
      {
        "after": 3,
        "src": "/images/apps/beampad/beampad-keyboard.webp",
        "width": 720,
        "height": 1280,
        "alt": "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys",
        "caption": "BeamPad's keyboard screen: type in the box with your usual phone keyboard, with Ctrl, Alt, Esc, Tab and arrows below."
      }
    ],
    "references": [
      {
        "label": "Google TV Help: Connect Bluetooth devices to Google TV",
        "url": "https://support.google.com/googletv/answer/10049908?hl=en"
      },
      {
        "label": "Amazon: Which Fire TV Device Do I Have? (Bluetooth compatibility by model)",
        "url": "https://www.amazon.com/gp/help/customer/display.html?nodeId=201640900"
      },
      {
        "label": "Samsung Support: model-specific manuals",
        "url": "https://www.samsung.com/us/support/"
      },
      {
        "label": "LG Support: model-specific manuals",
        "url": "https://www.lg.com/support/"
      }
    ],
    "sections": [
      {
        "heading": "How a phone becomes a TV keyboard",
        "paragraphs": [
          "Wireless keyboards and mice talk to a TV using Bluetooth's Human Interface Device (HID) profile. Android lets an app use the same profile in reverse, so the phone presents itself to the TV as a keyboard and mouse. That is what BeamPad does.",
          "Because the TV sees an ordinary Bluetooth keyboard, there is nothing to install on the TV, no account to create and no Wi-Fi network to share. The keystrokes travel directly from the phone to the TV over the Bluetooth link.",
          "The same pairing also works with computers and TV boxes that accept Bluetooth keyboards, which is why BeamPad doubles as a keyboard and trackpad for a laptop or a projector setup."
        ]
      },
      {
        "heading": "Check that your TV accepts Bluetooth keyboards",
        "paragraphs": [
          "This is the one requirement that decides everything. Bluetooth audio (headphones, soundbars) and Bluetooth input (keyboards, mice) are different profiles, and a TV can support one without the other. If the TV's Bluetooth menu only ever offers speakers and headphones, it is not looking for keyboards."
        ],
        "bullets": [
          "Google TV and Android TV — including Chromecast with Google TV, NVIDIA Shield, and Google TV models from Sony, TCL, Hisense and Philips: generally accept Bluetooth keyboards.",
          "Amazon Fire TV and Fire TV Stick: accepted under Other Bluetooth Devices; support varies by generation.",
          "Samsung Tizen TVs: depends on the model and year; look for Input Device Manager in the settings.",
          "LG webOS TVs: depends on the model; some accept keyboards over USB only.",
          "Apple TV: accepts keyboard typing and arrow keys.",
          "Roku: does not accept Bluetooth keyboards."
        ]
      },
      {
        "heading": "Pair your phone with the TV",
        "steps": [
          "Install BeamPad from Google Play, open it and turn on Bluetooth on the phone.",
          "With the TV's own remote, open the Bluetooth, accessories or input-device menu. On Google TV it is profile picture › Settings › Remote & Accessories › Pair remote or accessory; on Fire TV, Settings › Controllers & Bluetooth Devices › Other Bluetooth Devices; on Samsung, Settings › General or Connection › External Device Manager › Input Device Manager.",
          "Start BeamPad's pairing flow and keep the phone near the TV.",
          "When your phone appears in the TV's list, select it and confirm any pairing prompt on both screens.",
          "Open a search box on the TV and type a test word in BeamPad to confirm it works."
        ],
        "note": "You usually need the TV remote once, for this first pairing. Most TVs only accept a new input device from their own menu."
      },
      {
        "heading": "Type, point and navigate",
        "paragraphs": [
          "BeamPad's keyboard screen has a text box at the top. Tap it and your normal phone keyboard opens — so autocorrect, swipe typing, voice typing and your own language layout all work. What you type is sent to whichever text field is focused on the TV.",
          "Below the text box are Ctrl, Alt, Esc, Tab, Enter and arrow keys for moving between fields and confirming. The trackpad screen moves a pointer in TV browsers and apps that support one: drag to move, tap to click and use two fingers to scroll. Some streaming apps are designed purely for the D-pad and ignore the pointer, which is why BeamPad also has a remote screen with D-pad, OK, Back and Home."
        ]
      },
      {
        "heading": "Phone keyboard vs the TV maker's remote app",
        "paragraphs": [
          "Google, Amazon, Samsung and LG all publish remote apps that can type on their own TVs. They work over the home Wi-Fi network, so the phone and the TV must be connected to the same network first — which rules them out for the moment you most need a keyboard: entering the Wi-Fi password on a TV that is not online yet.",
          "A Bluetooth keyboard app works regardless of Wi-Fi and across brands, as long as the TV accepts Bluetooth keyboards. If your TV is already on Wi-Fi and you only need basic navigation, the maker's app is a fine choice; for typing, setup screens and offline TVs, Bluetooth is the more reliable route."
        ]
      },
      {
        "heading": "If the TV does not find the phone",
        "bullets": [
          "Make sure BeamPad is in its active pairing state, not just open in the background.",
          "Check you are in the TV's input-device or accessories menu, not the audio output menu.",
          "Remove any old pairing of your phone on both the TV and the phone, restart Bluetooth, and try again.",
          "Confirm the TV model accepts Bluetooth keyboards in its manual. If it does not, no phone app can add that support."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Do I need to install an app on the TV? No. BeamPad runs on the phone and the TV treats it as a standard Bluetooth keyboard.",
          "Do the phone and TV need the same Wi-Fi? No. The connection is Bluetooth, so it works even if the TV has never been online.",
          "Will it work with an iPhone? BeamPad is an Android app; it needs an Android phone.",
          "Can I use voice typing? Yes. BeamPad's text box uses your phone keyboard, so its voice typing works too.",
          "Does it work with Roku? No. Roku players and Roku TVs do not accept Bluetooth keyboards."
        ]
      }
    ]
  },
  {
    slug: "use-the-keyboard-on-your-mobile-device-android-tv",
    title: "What “Use the Keyboard on Your Mobile Device” Means on Android TV and Google TV",
    seoTitle: "“Use the Keyboard on Your Mobile Device” on Android TV",
    description: "Seeing “Use the keyboard on your mobile device” on Android TV, Google TV or Chromecast? Why it appears, how to type from your phone, and how to get the TV keyboard back.",
    excerpt: "The message appears when the TV's current keyboard is one that waits for text from a phone instead of drawing letters on screen. Answer it from your phone — over Wi-Fi with Google's app, or over Bluetooth with no network at all — or switch the TV back to its own keyboard.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "The TV's current keyboard is set to a remote keyboard that expects text from a phone, so the on-screen letter grid does not appear. Sony documents exactly this cause on its Android TVs.",
      "To get the TV's own keyboard back: Settings › System or Device Preferences › Keyboard › Current keyboard, then choose Gboard — or Leanback Keyboard on older Android TV models.",
      "To type from your phone over Wi-Fi: pair the Google TV app with the TV. Google requires the phone and TV to be on the same Wi-Fi network.",
      "To type from your phone without Wi-Fi: pair BeamPad over Bluetooth, on TVs that accept Bluetooth keyboards. It also works on the TV's Wi-Fi password screen."
    ],
    figures: [
      {
        after: 3,
        src: "/images/apps/beampad/beampad-keyboard.webp",
        width: 720,
        height: 1280,
        alt: "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys",
        caption: "Over Bluetooth, BeamPad's text box uses your phone's own keyboard and the TV receives ordinary keystrokes."
      }
    ],
    references: [
      { label: "Sony Support: the keyboard does not appear, or “Use the keyboard on the mobile device” is shown (Android TV)", url: "https://www.sony.ca/en/electronics/support/televisions-projectors-home-cinema-projectors/articles/00229037" },
      { label: "Android Developers: the on-screen keyboard on Android TV (Gboard)", url: "https://developer.android.com/training/tv/get-started/onscreen-keyboard" },
      { label: "Google Chromecast Help: Use your phone as the remote for your Chromecast or Google TV Streamer", url: "https://support.google.com/chromecast/answer/11221499?hl=en" },
      { label: "Google TV Help: Fix problems with the Google TV virtual remote", url: "https://support.google.com/googletv/answer/15766805" },
      { label: "Google TV Help: Connect Bluetooth devices to Google TV", url: "https://support.google.com/googletv/answer/10049908?hl=en" }
    ],
    sections: [
      { heading: "What the message means", paragraphs: [
        "Android TV and Google TV open an on-screen keyboard whenever you select a text box. Normally that is Gboard, the keyboard Google ships for Android TV. A TV can have other keyboards installed too, including ones that draw nothing on screen and instead wait for text sent from an app on a phone.",
        "When one of those remote keyboards is the TV's current keyboard, selecting a search box shows a message such as “Use the keyboard on your mobile device” instead of the letter grid. Sony documents this on its Android TVs: the keyboard does not appear, or the message is shown, when Virtual Remote Keyboard is set as the main keyboard. The fix Sony gives is to change the current keyboard. The exact wording and the name of the remote keyboard can differ between manufacturers and software versions.",
        "Nothing is broken. You can either answer the message by typing from a phone, or switch the TV back to its own on-screen keyboard. The three options below cover both."
      ]},
      { heading: "Option 1: switch back to the TV's on-screen keyboard", steps: [
        "Open Settings from the TV's home screen with the remote.",
        "Open System, then Keyboard. On some TVs Keyboard is under Device Preferences instead; on Sony's Android 6.0 TVs it is under System Preferences.",
        "Select Current keyboard.",
        "Choose Gboard. On older Android TV models that do not list Gboard, choose Leanback Keyboard.",
        "Go back to the search box and select it again. The on-screen keyboard should now open."
      ], note: "If Gboard is missing from the list, look for Manage keyboards in the same menu and turn it on first. Menu labels vary by manufacturer and software version. Sony also advises updating the TV's software, which makes the standard keyboard the default on its models." },
      { heading: "Option 2: type from your phone with the Google TV app (needs Wi-Fi)", steps: [
        "Install the Google TV app on your phone, or open the Google Home app if you already use it with this TV.",
        "Connect the phone to the same Wi-Fi network as the TV. Google requires this for its phone remote.",
        "In the Google TV app, tap Connect TV near the bottom right and select your TV.",
        "Enter the code shown on the TV screen and tap Pair.",
        "Select the text box on the TV and use the remote's keyboard to type with your phone's own keyboard."
      ], paragraphs: [
        "Google's phone remote, in the Google TV app or the Google Home app, includes typing on the TV with your phone's keyboard. Its limit is the network: if the TV is not on Wi-Fi yet — for example, the text box in front of you is the Wi-Fi password field — or the phone is on a different network, the app cannot find the TV. Google's own troubleshooting starts by checking that both are on the same Wi-Fi."
      ]},
      { heading: "Option 3: type from your phone over Bluetooth (no Wi-Fi)", paragraphs: [
        "BeamPad turns an Android phone into a Bluetooth keyboard and trackpad. The TV sees an ordinary Bluetooth keyboard, so no Wi-Fi network, account or TV app is involved. That makes it the option that still works when the TV is offline, including on the TV's own Wi-Fi password screen.",
        "Pair it once from the TV's accessories menu — on Google TV, Settings › Remote & Accessories › Pair remote or accessory — and select your phone when it appears. Then select the text box on the TV and type in BeamPad's text box with your usual phone keyboard: autocorrect, swipe and voice typing all work.",
        "This needs a TV that accepts Bluetooth keyboards. Google TV and Android TV devices generally do; check your model's manual if you are not sure. If the TV pairs but your typing does not appear in the text box, switch the current keyboard back to Gboard with option 1 and try again."
      ]},
      { heading: "Which option to use", bullets: [
        "You only want the TV's letter grid back: option 1.",
        "The TV is already on Wi-Fi and you want to type with your phone: option 2 or option 3.",
        "The TV is not online yet, or the phone and TV are on different networks: option 3.",
        "You use an iPhone: option 1 or option 2. BeamPad is an Android app."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Why did my TV stop showing its keyboard? Usually because a remote keyboard was selected as the TV's current keyboard, for example while setting up a phone keyboard app. On its Android TVs, Sony says updating to the latest software makes the standard keyboard the default again.",
        "Does this apply to Chromecast with Google TV? Yes. It runs Google TV, so the keyboard setting and both phone options apply to it.",
        "Do the phone and TV need the same Wi-Fi to type from the phone? For the Google TV app, yes. For a Bluetooth keyboard such as BeamPad, no.",
        "Can I use an iPhone? Yes, with the Google TV app. Google lists iOS 14.0 or later. BeamPad needs an Android phone.",
        "Is it safe to switch the keyboard back to Gboard? Yes. Gboard is the keyboard Google provides for Android TV, and you can change the current keyboard again from the same menu at any time."
      ]}
    ]
  },
  {
    slug: "use-phone-as-keyboard-fire-tv-stick",
    title: "Can You Use Your Android Phone as a Keyboard for a Fire TV Stick?",
    seoTitle: "Use Your Phone as a Keyboard for a Fire TV Stick",
    description: "Find out whether a Fire TV Stick accepts Bluetooth keyboard input, how to check your exact model, and when BeamPad or Amazon's Fire TV mobile app is the right option.",
    excerpt: "A Fire TV Stick's Bluetooth capability does not automatically mean it accepts Bluetooth keyboards. Check the exact model before relying on a phone-based keyboard.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "On Fire TV devices that accept Bluetooth keyboards, pair BeamPad under Settings › Controllers & Bluetooth Devices › Other Bluetooth Devices.",
      "Keyboard support varies by Fire TV generation, so check your exact model under Settings › My Fire TV › About before you start.",
      "BeamPad connects over Bluetooth, so the Fire TV does not need to be on Wi-Fi. Amazon's own Fire TV app does need the same Wi-Fi network.",
      "You need the Fire TV remote once, to open the pairing menu."
    ],
    figures: [
      {
            "after": 2,
            "src": "/images/guides/fire-tv-bluetooth-keyboard-pairing-path.webp",
            "width": 1600,
            "height": 612,
            "alt": "Fire TV menu path for pairing a Bluetooth keyboard: Settings, Controllers & Bluetooth Devices, Other Bluetooth Devices, Add Bluetooth Devices",
            "caption": "On Fire TV, keyboards are added under Other Bluetooth Devices — not the Alexa remote or game-controller menus."
      },
      {
            "after": 2,
            "src": "/images/apps/beampad/beampad-keyboard.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys",
            "caption": "Once paired, type in BeamPad's text box with your phone's own keyboard; the Fire TV receives ordinary keystrokes."
      }
    ],
    references: [
      { label: "Amazon: Which Fire TV Device Do I Have? (Bluetooth compatibility by model)", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=201640900" },
      { label: "Amazon: Use Your Mobile Device like a Fire TV Remote", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GGKS6F6YNYGHK6YG" }
    ],
    sections: [
      { heading: "The short answer: check your exact Fire TV model first", paragraphs: [
        "Some Fire TV products accept Bluetooth keyboards, but you should not assume that every Fire TV Stick does. Amazon publishes Bluetooth compatibility information by device model and generation. In that table, some Fire TV Cube and older Fire TV models explicitly list keyboards and computer mice, while many Fire TV Stick entries describe speakers, headphones and game controllers without explicitly confirming keyboard support.",
        "That distinction matters. Bluetooth audio support is not the same as Bluetooth Human Interface Device (HID) keyboard support. Before installing a phone keyboard app, identify your Fire TV Stick model and check that Amazon explicitly documents keyboard input for it. If keyboard support is not listed, treat compatibility as unconfirmed rather than assuming it will work."
      ]},
      { heading: "Find your Fire TV Stick model", steps: [
        "On Fire TV, open Settings from the home screen.",
        "Go to My Fire TV or Device & Software, then open About. The exact labels can vary by software version and device.",
        "Record the device name and model information shown on the screen.",
        "Compare that exact model and generation with Amazon's official Fire TV device compatibility table linked in the sources below.",
        "Look specifically for the words keyboards or computer mouse under compatible Bluetooth devices. A generic Bluetooth version number or a mention of headphones is not proof of keyboard support."
      ]},
      { heading: "If your model explicitly supports Bluetooth keyboards", paragraphs: [
        "If Amazon's documentation or the device manufacturer confirms Bluetooth keyboard input for your exact model, a phone app that presents a standard Bluetooth HID keyboard may be usable. BeamPad is designed to present keyboard and pointer input from an Android phone over Bluetooth.",
        "The pairing menus and labels vary by Fire TV model and software version. Use the device's documented Bluetooth accessory or input-device pairing process. Put BeamPad into its connection flow, select it only if it appears as an available input device, and complete the on-screen pairing confirmation.",
        "After pairing, open a search box or another text field and test typing. Do not infer support from successful pairing of Bluetooth headphones or a game controller."
      ]},
      { heading: "If keyboard support is not confirmed", paragraphs: [
        "Do not spend time repeatedly pairing BeamPad if your Fire TV Stick model does not document Bluetooth keyboard support. BeamPad cannot add a Bluetooth HID capability that the streaming device does not expose.",
        "Amazon provides an official Fire TV mobile app with an on-screen navigation interface and keyboard. Amazon's setup instructions require the phone and Fire TV device to be connected to the same Wi-Fi network, and the app requires its own setup and account sign-in. This is a network-based remote, not a Bluetooth keyboard, so it is not a substitute when the Fire TV has not yet joined the network."
      ]},
      { heading: "How to use the official Fire TV phone app", steps: [
        "Install the Amazon Fire TV app from Google Play on your Android phone.",
        "Connect the phone to the same Wi-Fi network as the Fire TV device.",
        "Open the app and sign in to the Amazon account requested by the app.",
        "Select the remote icon and choose the Fire TV device. If it is not already configured, follow the app's Set Up New Fire TV prompts.",
        "Use the app's on-screen navigation and keyboard to control the selected device."
      ]},
      { heading: "Why the two methods are different", bullets: [
        "BeamPad: presents Bluetooth keyboard and pointer input from the Android phone. The Fire TV device itself must support Bluetooth keyboard input.",
        "Amazon Fire TV app: controls a configured Fire TV over the local Wi-Fi network. Amazon requires the phone and Fire TV to be on the same Wi-Fi network.",
        "Neither method should be described as universal across every Fire TV Stick model or setup state."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Does every Fire TV Stick support Bluetooth keyboards? No. Check Amazon's compatibility information for the exact model and generation; Bluetooth audio support alone is not enough.",
        "Can BeamPad make an unsupported Fire TV Stick accept a keyboard? No. The Fire TV device must already support Bluetooth HID keyboard input.",
        "Can I use Amazon's Fire TV app without Wi-Fi? Amazon's setup instructions require the phone and Fire TV to be on the same Wi-Fi network.",
        "Will the Amazon app work before the Fire TV is connected to my network? The documented setup requires the same Wi-Fi network, so it is not a solution for entering the initial network password before the Fire TV joins that network.",
        "What should I do if the model information is unclear? Check the device's exact model number with Amazon support before relying on Bluetooth keyboard compatibility."
      ]}
    ]
  },
  {
    "slug": "compress-pdf-on-android",
    "title": "How to Compress a PDF on Android Without Uploading It",
    "description": "Shrink a PDF on your Android phone with Morpho's offline PDF compressor — no upload and no account — and check the result before you email or upload it.",
    "excerpt": "Most free PDF compressors upload your document to a website. Morpho compresses PDFs on the phone itself, offline, and saves a new copy so the original stays untouched.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 5,
    "app": "morpho",
    "keyPoints": [
      "Open Morpho, choose Compress PDF — or tap the middle button and type “this PDF is too big” — pick the file and save the smaller copy.",
      "Compression runs on your phone: the PDF is not uploaded, it works offline and there is no account.",
      "Scanned pages and photos shrink the most; a text-only PDF is often already small.",
      "Open the result and zoom in on small print and signatures before you send it."
    ],
    "figures": [
      {
        "after": 1,
        "src": "/images/apps/morpho/morpho-popular-offline-tools.webp",
        "width": 720,
        "height": 1082,
        "alt": "Morpho popular tools list including PDF to Word, PDF compressor, merge PDF, image compressor and background remover",
        "caption": "Compress PDF sits among Morpho's offline tools."
      },
      {
        "after": 4,
        "src": "/images/guides/morpho-offline-vs-online-tools.webp",
        "width": 1600,
        "height": 805,
        "alt": "Diagram of Morpho's 118 offline tools, which run on the device, and 15 online tools, which send the file to Morpho's converter",
        "caption": "PDF compression is one of the 118 tools that never leave your phone."
      }
    ],
    "sections": [
      {
        "heading": "Why PDFs get too big",
        "paragraphs": [
          "Almost all of a large PDF's size comes from images: scanned pages, photos taken at full camera resolution and screenshots. Text and vector graphics take very little space. Compression works mainly by re-encoding those images at a sensible resolution, so a twenty-page scan can shrink dramatically while a text-only contract barely changes.",
          "That matters when you hit an attachment limit — Gmail caps attachments at 25 MB, and many upload portals for job, visa and bank applications set far lower limits."
        ]
      },
      {
        "heading": "Compress a PDF with Morpho",
        "steps": [
          "Install Morpho from Google Play and open it. There is no sign-in.",
          "Tap the button in the middle of the bottom bar and type what you need — “this PDF is too big” — or open the PDF tools and choose Compress PDF.",
          "Pick the PDF from your phone's file picker. Morpho opens the tool with the file already loaded.",
          "Run the compression. It happens on the phone, so it works in airplane mode too.",
          "Save the compressed copy. Keep the original until you have checked the result."
        ]
      },
      {
        "heading": "Check the result before you send it",
        "bullets": [
          "Compare the original and compressed file sizes.",
          "Zoom in on the smallest text, signatures, stamps and tables.",
          "Check the page count, page order and orientation.",
          "If a scan has become hard to read, use the original or compress fewer pages."
        ]
      },
      {
        "heading": "Merge, then compress, then protect",
        "paragraphs": [
          "When one task finishes, Morpho suggests the natural next step and passes the file straight through without re-selecting it. A common sequence for applications is to merge several scans into one PDF, compress it under the upload limit, then add a password or page numbers."
        ]
      },
      {
        "heading": "On the phone or online?",
        "paragraphs": [
          "Morpho has 133 tools. 118 run entirely on the device, including PDF compression, merging, splitting, signing and scanning: the file is read, processed and saved on your phone and is never uploaded.",
          "The other 15 — Office conversions such as PDF to Word, video compression, MP3 conversion, audio transcription and the AI writing tools — need a server and are part of Morpho Plus. Every tool tells you which kind it is before you pick a file."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Can I compress a PDF offline? Yes. Morpho's PDF compressor runs on the phone with no connection.",
          "Is my PDF uploaded? No. Compression is an on-device tool; the file stays on your phone.",
          "Is it free? Yes. The offline tools, including PDF compression, are free; Morpho shows ads unless you have Plus.",
          "Will compression reduce quality? It reduces image resolution, so check scans and photos. Text stays sharp."
        ]
      }
    ]
  },
  {
    "slug": "play-audio-video-files-offline-android",
    "title": "How to Play Music and Videos Offline on Android",
    "description": "Play the music, videos, podcasts and audiobooks already on your Android phone with no connection and no account, using Via — supported formats, resume points and casting.",
    "excerpt": "Streaming apps' downloads only play inside those apps. To play files you own — MP3, FLAC, MP4, MKV — offline, you need a local player. Here is how to set one up properly.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 6,
    "app": "via",
    "keyPoints": [
      "Copy the files to your phone, open Via, allow access to your music and videos, and play — no connection or account needed.",
      "Via plays MP3, FLAC, AAC/M4A, Ogg, Opus and WAV audio, and MP4, MKV, WebM and other video your phone can decode.",
      "It remembers where you stopped in every file, so long videos and audiobooks resume exactly.",
      "Via Share can send local music and video to DLNA TVs and speakers on the same Wi-Fi, with no internet needed."
    ],
    "figures": [
      {
        "after": 2,
        "src": "/images/apps/via/via-music-library.webp",
        "width": 720,
        "height": 1080,
        "alt": "Via music library listing local tracks with favourites and shuffle",
        "caption": "Via lists the music already stored on your phone, with favourites and shuffle."
      },
      {
        "after": 3,
        "src": "/images/apps/via/via-now-playing.webp",
        "width": 720,
        "height": 1080,
        "alt": "Via now playing screen with album art, seek bar, shuffle, repeat, playback speed and sleep timer",
        "caption": "The player keeps your position, speed and sleep timer per file."
      }
    ],
    "sections": [
      {
        "heading": "Offline files vs streaming downloads",
        "paragraphs": [
          "Spotify, YouTube and Netflix let you download for offline viewing, but those downloads are locked to their apps and expire if your subscription lapses. A local media player is different: it plays files you own outright — music you bought or ripped, recordings, podcasts and audiobooks you downloaded, home videos — straight from your phone's storage."
        ]
      },
      {
        "heading": "Get the files onto your phone",
        "bullets": [
          "From a computer: connect the phone by USB and copy files into the Music, Movies or Download folder.",
          "From a memory card: Via can play from storage your phone can read.",
          "From downloads: save files you own from a browser or cloud drive to the phone's storage, not just a cloud placeholder."
        ]
      },
      {
        "heading": "Play local music and video with Via",
        "steps": [
          "Install Via from Google Play and open it. There is no sign-in.",
          "Allow access to music and audio, and to videos, when Android asks. Via uses this only to find and play your media.",
          "Use the Music and Video tabs to browse your library, or search by title or artist.",
          "Tap a track or video to play. Music keeps playing in the background with lock-screen controls; videos can go picture-in-picture."
        ]
      },
      {
        "heading": "Formats Via plays",
        "bullets": [
          "Audio: MP3, FLAC, AAC/M4A, Ogg, Opus and WAV, with format, bit depth and sample rate shown where available.",
          "Video: MP4, MKV, WebM and other formats your phone's hardware can decode.",
          "Lyrics: synced lyrics stored in the file or in a separate .lrc file."
        ]
      },
      {
        "heading": "When a file does not appear",
        "bullets": [
          "Check the file is really on the phone, not only in a cloud folder.",
          "Make sure Via has permission to read music and videos in Android's app settings.",
          "Use Rescan device in Via's settings after copying new files.",
          "Folders containing a .nomedia file are hidden from media apps by Android."
        ]
      },
      {
        "heading": "Watch on the TV without the internet",
        "paragraphs": [
          "Via Share sends compatible local music and video to DLNA smart TVs, AV receivers and network speakers on the same Wi-Fi network, and your phone becomes the remote. It uses your local network, so it works even when the internet connection is down."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Does Via need the internet? No for playback. Optional artwork and lyric lookups use it only if you turn them on.",
          "Does Via have a music catalogue? No. It plays files you already have.",
          "Can it remember where I stopped? Yes, for every file."
        ]
      }
    ]
  }
  ,
  {
    "slug": "merge-pdf-files-on-android",
    "title": "How to Merge PDF Files on Android Offline",
    "description": "Combine several PDFs into one on your Android phone with Morpho — choose, arrange and save, entirely offline with no upload — then compress or watermark the result.",
    "excerpt": "Merging PDFs on a phone usually means an upload to a website. Morpho merges them on the device in three steps — Choose, Adjust, Save — and works with no connection.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 5,
    "app": "morpho",
    "keyPoints": [
      "In Morpho, open Merge PDF, choose your files, put them in order and save — three steps: Choose, Adjust, Save.",
      "Merging runs offline on your phone; the PDFs are never uploaded and there is no account.",
      "After saving, Morpho offers to compress or watermark the merged file without re-selecting it."
    ],
    "figures": [
      {
        "after": 1,
        "src": "/images/apps/morpho/morpho-merge-pdf-offline.webp",
        "width": 720,
        "height": 1080,
        "alt": "Morpho Merge PDF tool marked Works offline, with Choose, Adjust and Save steps",
        "caption": "Merge PDF is marked “Works offline” and walks you through Choose, Adjust and Save."
      },
      {
        "after": 3,
        "src": "/images/apps/morpho/morpho-merge-pdf-save.webp",
        "width": 720,
        "height": 960,
        "alt": "Morpho Merge PDF with files selected, Save PDF and Share buttons and suggestions to compress or watermark next",
        "caption": "After merging: save or share, then compress or watermark in one tap."
      }
    ],
    "sections": [
      {
        "heading": "When merging PDFs makes sense",
        "paragraphs": [
          "Applications often ask for one file: a scanned ID, payslips and a cover letter as a single PDF. Merging also keeps related documents together — a contract and its annexes, or a month of receipts — so nothing gets lost when you share them."
        ]
      },
      {
        "heading": "Merge PDFs with Morpho",
        "steps": [
          "Open Morpho and choose Merge PDF, or tap the middle button and type “combine PDFs”.",
          "Choose: tap to select the PDF files you want to combine.",
          "Adjust: put the files in the order they should appear in the merged document.",
          "Save: tap Save PDF to store the merged file on your phone, or Share to send it straight away."
        ],
        "note": "Merge PDF is an on-device tool, so it works in airplane mode and your documents never leave the phone."
      },
      {
        "heading": "Check the merged PDF",
        "bullets": [
          "Scroll through every page and confirm the order is right.",
          "Check that the page count equals the total of the original files.",
          "Look for pages with the wrong orientation; Morpho's page tools can rotate or reorder them.",
          "Keep the original files until you have checked the merged one."
        ]
      },
      {
        "heading": "Next: compress, watermark or protect",
        "paragraphs": [
          "Merged scans can be large. Morpho's “What's next” suggestions after saving include Compress PDF and Add Watermark, and pass the merged file straight through. You can also add page numbers, headers and footers, or password-protect the PDF — all offline."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Can I merge PDFs without the internet? Yes. Merging runs entirely on the phone.",
          "Are my files uploaded? No. Merge PDF is one of Morpho's offline tools.",
          "Can I change the page order after merging? Yes, with Morpho's reorder pages tool.",
          "Is there a sign-up? No. Morpho has no account."
        ]
      }
    ]
  },
  {
    "slug": "resize-multiple-photos-on-android",
    "title": "How to Resize Multiple Photos on Android at Once",
    "description": "Resize a batch of photos to exact dimensions on your Android phone with Morpho, offline, and learn the difference between resizing and compressing before you upload or email them.",
    "excerpt": "Upload forms and email limits often reject phone photos. Resize a whole batch to exact dimensions on the phone — offline, with no upload — and strip location data before you share.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 5,
    "app": "morpho",
    "keyPoints": [
      "Use Morpho's image resize tool, select all the photos, set the dimensions you need and save the resized copies.",
      "Resizing changes pixel dimensions; compressing changes file size. For uploads with a size limit, do both.",
      "Morpho's image tools run offline on the phone; nothing is uploaded.",
      "Remove location and camera metadata before posting photos publicly."
    ],
    "figures": [
      {
        "after": 2,
        "src": "/images/apps/morpho/morpho-tool-categories.webp",
        "width": 720,
        "height": 1082,
        "alt": "Morpho All tools screen grouped into PDF, image, convert, video, audio and text categories",
        "caption": "Image tools sit in their own group: compress, resize, crop, convert and metadata."
      }
    ],
    "sections": [
      {
        "heading": "Resizing and compressing are different",
        "paragraphs": [
          "A modern phone photo is often 4000 pixels wide or more. Resizing reduces those pixel dimensions — for example to 1920 pixels on the long edge — which also makes the file much smaller. Compressing keeps the dimensions but stores the image more efficiently.",
          "Forms usually ask for one or the other: “maximum 1200 × 1200 pixels” is a resize; “maximum 2 MB” is a file-size limit, which resizing and compression together meet most easily."
        ]
      },
      {
        "heading": "Choose the right size",
        "bullets": [
          "Email and messaging: about 1600–2000 pixels on the long edge keeps photos sharp on any screen.",
          "Web forms and portals: use the exact dimensions the form asks for.",
          "Printing: keep the original; resizing removes detail you need for print.",
          "Keep the aspect ratio locked unless the form needs an exact shape, so photos are not stretched."
        ]
      },
      {
        "heading": "Resize a batch with Morpho",
        "steps": [
          "Open Morpho and go to the image tools, or tap the middle button and type “resize photos”.",
          "Choose the resize tool and select all the photos you want to change.",
          "Enter the width and height you need, keeping the aspect ratio unless you need an exact shape.",
          "Run the tool. It works on the phone, with no connection.",
          "Save the resized copies and keep your originals for printing and backups."
        ]
      },
      {
        "heading": "Remove location data before sharing",
        "paragraphs": [
          "Photos taken on a phone often carry metadata: the camera model, date and time, and sometimes the GPS location where the photo was taken. Morpho can read and strip image metadata, which is worth doing before you post photos of your home or children publicly."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Does resizing reduce quality? It reduces detail, which is invisible at screen sizes but matters for large prints.",
          "Are my photos uploaded? No. Resizing, compressing and metadata removal run on the phone.",
          "Can I convert HEIC photos to JPG? Yes, Morpho converts between JPG, PNG, WebP and HEIC."
        ]
      }
    ]
  },
  {
    "slug": "read-saved-web-pages-offline-android",
    "title": "How to Save Web Pages for Offline Reading on Android",
    "description": "Save web pages with their pictures on your Android phone and read them later with no connection, using the Search browser — plus when to save a PDF instead.",
    "excerpt": "Save an article while you have signal and read it on a flight, the underground or abroad. Search keeps the text and pictures on your phone — no account, no cloud.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 5,
    "app": "search",
    "keyPoints": [
      "In Search, open the page, let it load fully, then save it for offline reading from the menu (under Share & save).",
      "Saved pages keep their text and pictures on your phone and open later with no connection.",
      "For a permanent copy you can send to someone, save the page as a PDF instead.",
      "Videos, live feeds and pages behind a login may not work offline."
    ],
    "figures": [
      {
        "after": 1,
        "src": "/images/apps/search/search-menu-tools.webp",
        "width": 720,
        "height": 1280,
        "alt": "Search browser menu with tabs, Night Owl, page tools, history and downloads, and share and save options",
        "caption": "Everything — saving, reader mode and downloads — is in one short menu."
      }
    ],
    "sections": [
      {
        "heading": "Save a page while you are online",
        "steps": [
          "Open the article in Search and scroll to the end so every image has loaded.",
          "Open the menu and go to Share & save.",
          "Choose to save the page for offline reading.",
          "Repeat for anything else you want to read later, before you lose signal."
        ]
      },
      {
        "heading": "Read without a connection",
        "paragraphs": [
          "Open Search with no signal and go to your saved pages: the text and pictures load from your phone's storage. Reader mode strips the page back to the article, text size can be adjusted, and Search can read the article aloud — useful on a commute.",
          "When you are back online, pages reload by themselves, so links and live content work again."
        ]
      },
      {
        "heading": "Offline page or PDF?",
        "bullets": [
          "Offline page: best for reading later on your own phone; it opens in the browser with reader mode and read aloud.",
          "PDF: best for a fixed copy you want to keep or send — receipts, tickets and confirmations. Search can save any page as a PDF or print it."
        ]
      },
      {
        "heading": "What offline copies may not include",
        "bullets": [
          "Videos and embedded players usually need a connection.",
          "Live content — comments, prices, feeds — shows as it was when you saved it.",
          "Pages behind a login or paywall may save only what was visible."
        ]
      },
      {
        "heading": "Save mobile data while you browse",
        "paragraphs": [
          "Search's data saver can skip images on mobile data or always, and the built-in ad blocker cuts the ads and trackers that make up much of a page's weight. Your history, bookmarks and saved pages stay on the phone; there is no account and no sync."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Do saved pages include pictures? Yes. Search saves pages with their pictures.",
          "Are saved pages uploaded anywhere? No. They are stored on your phone.",
          "Can I listen to a saved article? Yes, with read aloud."
        ]
      }
    ]
  },
  {
    "slug": "use-a-sleep-timer-for-audiobooks-on-android",
    "title": "How to Use a Sleep Timer for Audiobooks and Podcasts on Android",
    "seoTitle": "Sleep Timer for Audiobooks and Podcasts on Android",
    "description": "Fall asleep to an audiobook or podcast without losing your place: set a sleep timer that fades out or stops at the end of a track in Via, and resume exactly where you stopped.",
    "excerpt": "The worst part of listening in bed is waking up three chapters later. A sleep timer plus a remembered position fixes both — here is how to set it up in Via.",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-11-28",
    "readingMinutes": 5,
    "app": "via",
    "keyPoints": [
      "In Via, start the audiobook or podcast, tap the moon (sleep timer) button on the Now playing screen and choose when playback should stop.",
      "The timer can fade out gently or stop at the end of the current track.",
      "Via remembers the exact position in every file, so the next day you resume where you stopped.",
      "Set your preferred speed once (up to 2×); Via keeps it for spoken-word content."
    ],
    "figures": [
      {
        "after": 1,
        "src": "/images/apps/via/via-now-playing.webp",
        "width": 720,
        "height": 1080,
        "alt": "Via now playing screen with album art, seek bar, shuffle, repeat, playback speed and the moon sleep-timer button",
        "caption": "The sleep timer (moon) and speed (1×) controls sit on the Now playing screen."
      }
    ],
    "sections": [
      {
        "heading": "Why a sleep timer matters for long listening",
        "paragraphs": [
          "Without a timer, an audiobook keeps playing after you fall asleep, drains the battery and leaves you hunting for the last thing you remember. A timer stops playback at a set point; a remembered position means you never have to search for your place again."
        ]
      },
      {
        "heading": "Set a sleep timer in Via",
        "steps": [
          "Open the audiobook or podcast episode in Via and start playing.",
          "On the Now playing screen, tap the moon button.",
          "Choose how long to keep playing, or choose to stop at the end of the current track.",
          "Put the phone down. Via fades out or stops when the timer ends."
        ]
      },
      {
        "heading": "Fade out or end of track?",
        "bullets": [
          "Fade out: best for music and for audiobooks split into long files — the volume drops gradually instead of cutting off mid-sentence.",
          "End of track: best for podcasts and audiobooks split into chapters, so you stop at a natural break.",
          "If you fell asleep before the timer ended, skip back a few minutes tomorrow to the last thing you remember."
        ]
      },
      {
        "heading": "Resume exactly where you stopped",
        "paragraphs": [
          "Via remembers the playback position for every file separately, so switching from an audiobook to music and back does not lose your place. Your preferred speed for podcasts and audiobooks is kept too, up to 2×.",
          "Podcasts and audiobooks can live in their own tabs, separate from your music, and you can reorder items by hand. Via plays files you already have; it does not include a podcast directory or download episodes."
        ]
      },
      {
        "heading": "Battery and screen tips",
        "bullets": [
          "Playback continues with the screen off, with controls on the lock screen.",
          "Lower the screen brightness or turn the screen off once the timer is set.",
          "Keep the phone charging overnight if you listen for hours."
        ]
      },
      {
        "heading": "Frequently asked questions",
        "bullets": [
          "Does the sleep timer need the internet? No. Via plays local files and needs no connection.",
          "Will I lose my place? No. Via remembers the exact position in each file.",
          "Can I change the speed? Yes, up to 2×, and Via remembers your preferred speed for spoken-word content."
        ]
      }
    ]
  }
  ,
  {
    slug: "use-phone-as-keyboard-mouse-android-tv",
    title: "How to Use Your Android Phone as a Keyboard and Mouse for Android TV or Google TV",
    seoTitle: "Use Your Phone as a Keyboard and Mouse for Android TV",
    description: "Pair a phone-based Bluetooth keyboard and trackpad with a compatible Android TV or Google TV device, understand the setup steps, and check keyboard and pointer support before relying on it.",
    excerpt: "Use your phone for text entry and pointer control on a compatible Android TV or Google TV device. The exact Bluetooth input support and pointer behaviour depend on the TV or streaming device.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "On Google TV: profile picture › Settings › Remote & Accessories › Pair remote or accessory, then select BeamPad.",
      "On older Android TV devices such as NVIDIA Shield, the menu is usually Settings › Remotes & Accessories › Add accessory.",
      "Typing works anywhere a text box is focused. The trackpad moves a pointer in browsers and many apps, but some streaming apps only respond to the D-pad.",
      "No Wi-Fi is needed between the phone and the TV — the connection is Bluetooth."
    ],
    figures: [
      {
            "after": 1,
            "src": "/images/guides/google-tv-bluetooth-pairing-path.webp",
            "width": 1600,
            "height": 639,
            "alt": "Menu paths for pairing a Bluetooth keyboard: on Google TV, Profile picture, Settings, Remote & Accessories, Pair remote or accessory; on older Android TV, Settings, Remotes & Accessories, Add accessory",
            "caption": "Where the pairing menu lives on Google TV and on older Android TV devices."
      },
      {
            "after": 4,
            "src": "/images/apps/beampad/beampad-trackpad.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad trackpad screen: a dotted touch area with a Precision switch, and Left click and Right click buttons",
            "caption": "BeamPad's trackpad: drag to move the pointer, tap to click, two fingers to scroll."
      }
    ],
    references: [
      { label: "Google TV Help: Connect Bluetooth devices to Google TV", url: "https://support.google.com/googletv/answer/10049908?hl=en" }
    ],
    sections: [
      { heading: "What your TV needs before you start", paragraphs: [
        "BeamPad presents keyboard and trackpad input from an Android phone over Bluetooth. The Android TV or Google TV device must accept Bluetooth input devices; the presence of Bluetooth in the product specifications does not, by itself, guarantee keyboard or mouse support.",
        "Support can differ between TV brands, models, software versions and individual apps. A device may accept a keyboard but provide limited mouse-pointer support, or an app may ignore pointer input even when the TV has paired the device. Check the support information for your exact model and treat the on-screen test as the final confirmation.",
        "Google's Google TV instructions document how to pair Bluetooth devices through Settings and Remote & Accessories. They do not promise that every Google TV model or every app supports every keyboard and mouse function."
      ]},
      { heading: "Before pairing", bullets: [
        "An Android phone with BeamPad installed and Bluetooth enabled.",
        "An Android TV or Google TV television, streaming box or dongle whose manufacturer supports Bluetooth keyboard input.",
        "Access to the TV's settings using its existing remote or another working control method.",
        "The TV close enough to the phone for a reliable Bluetooth pairing process.",
        "A text field and a screen where you can check whether keyboard input and pointer movement are both accepted."
      ]},
      { heading: "Pair BeamPad with Google TV", steps: [
        "Open BeamPad on your Android phone and enter its Bluetooth connection flow.",
        "Using the Google TV remote, open Settings.",
        "Go to Remote & Accessories, then choose Pair remote or accessory. Menu labels can vary with the device and software version.",
        "Wait for the TV to discover nearby Bluetooth devices. Select BeamPad if it appears in the available-device list.",
        "Complete any pairing confirmation or PIN prompt displayed by the TV or phone. Keep both devices nearby until pairing finishes.",
        "Open a search box or another text field and type a short test phrase from BeamPad. Confirm that the characters appear correctly."
      ]},
      { heading: "Pairing on other Android TV devices", paragraphs: [
        "Android TV manufacturers can customise their settings menus. On some devices, Bluetooth accessories are listed under Remotes & Accessories, Bluetooth, Connected devices or a similarly named section. Use the instructions for your exact television or streaming-device model rather than assuming every manufacturer uses Google's menu labels.",
        "Start the TV's accessory discovery process, put BeamPad into its connection flow, select it when it appears, and complete the on-screen confirmation. If the TV does not discover it, check the manufacturer's documentation for supported Bluetooth input-device types before repeating the process."
      ]},
      { heading: "Use the keyboard and trackpad", paragraphs: [
        "Use BeamPad's keyboard when a text field is focused, such as a search box, sign-in field or text-entry screen. Keyboard shortcuts and special keys can behave differently across TV platforms and apps, so confirm the actions you need in the actual interface.",
        "Use the phone's trackpad area to move and select with pointer input where the TV interface exposes a mouse pointer. Some television interfaces and streaming apps are designed primarily for a directional remote and may not display a pointer or respond to every mouse action. Keep the TV remote available for menus and controls that do not accept pointer input."
      ]},
      { heading: "If the TV pairs but typing or pointer control does not work", bullets: [
        "Confirm the TV supports Bluetooth keyboards, not only headphones, speakers or game controllers.",
        "Test typing in a second text field to determine whether the issue is limited to one app or screen.",
        "Check whether the TV's interface supports mouse pointers; successful Bluetooth pairing does not guarantee pointer support in every app.",
        "Make sure BeamPad remains connected and active on the phone.",
        "Remove an old or failed pairing from the TV and repeat the manufacturer's pairing process if the connection is stuck.",
        "Check the TV manufacturer's support page for model-specific restrictions, supported input devices and software updates."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Does every Android TV or Google TV device support BeamPad? No. The exact device must accept Bluetooth keyboard input, and pointer behaviour can vary.",
        "Does Google TV have a Bluetooth pairing menu? Google's instructions use Settings, Remote & Accessories, then Pair remote or accessory. The menu and available device support can vary by model.",
        "Will the mouse pointer work in every streaming app? No. Apps can be designed for directional-remote navigation and may not expose mouse-pointer controls.",
        "Do I need the TV remote for the first pairing? Usually you need an existing control method to open settings and start accessory discovery.",
        "Do the phone and TV need to share Wi-Fi? No. BeamPad uses Bluetooth for its keyboard and trackpad connection; it does not rely on the TV and phone being on the same Wi-Fi network.",
        "Can BeamPad add keyboard support to a TV that does not support Bluetooth keyboards? No. The TV or streaming device must already support the relevant Bluetooth input profile."
      ]}
    ]
  }
  ,
  {
    slug: "pair-bluetooth-keyboard-samsung-smart-tv",
    title: "How to Pair a Bluetooth Keyboard with a Samsung Smart TV",
    seoTitle: "Connect a Bluetooth Keyboard to a Samsung Smart TV",
    description: "Check whether your Samsung TV supports Bluetooth keyboards, find its input-device settings, pair a keyboard or BeamPad, and troubleshoot connection problems by model.",
    excerpt: "Samsung TV menus and Bluetooth input support vary by model and year. Check your exact TV before relying on a Bluetooth keyboard or phone-based input.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "Samsung keeps Bluetooth keyboards under Input Device Manager: Settings › General (or Connection) › External Device Manager › Input Device Manager › Bluetooth Device List.",
      "Support depends on the model and year. If there is no Bluetooth Device List, that TV may not accept Bluetooth keyboards.",
      "Pair from the input-device list, not the sound output or Bluetooth speaker menu.",
      "Once paired, BeamPad types with your phone keyboard; you need the Samsung remote for the first pairing."
    ],
    figures: [
      {
            "after": 1,
            "src": "/images/guides/samsung-tv-input-device-manager-path.webp",
            "width": 1600,
            "height": 612,
            "alt": "Samsung Smart TV menu path for Bluetooth keyboards: Settings, General or Connection, External Device Manager, Input Device Manager, Bluetooth Device List",
            "caption": "The Samsung path. The second step is General on some model years and Connection on others."
      },
      {
            "after": 3,
            "src": "/images/apps/beampad/beampad-keyboard.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys",
            "caption": "After pairing, type in BeamPad's box; autocorrect, swipe and voice typing from your phone keyboard all work."
      }
    ],
    references: [
      { label: "Samsung Support: find model-specific support and user manuals", url: "https://www.samsung.com/us/support/" }
    ],
    sections: [
      { heading: "Check keyboard support before pairing", paragraphs: [
        "Samsung Smart TVs do not all have identical Bluetooth capabilities. A TV may support Bluetooth audio devices without supporting a Bluetooth keyboard, and available input-device options can differ by model, region and software version.",
        "Find the full model code in the TV's About This TV or Support information screen, then open the matching Samsung support page and user manual. Look for Bluetooth keyboard, input device or external keyboard support. Do not treat the presence of Bluetooth, or successful pairing of headphones, as proof that a keyboard will work.",
        "BeamPad presents keyboard and trackpad input from an Android phone over Bluetooth. It can be used only if the Samsung TV accepts the relevant Bluetooth keyboard input. It cannot add keyboard support to a TV that does not expose it."
      ]},
      { heading: "Find the Bluetooth input-device menu", paragraphs: [
        "On many Samsung Smart TVs, keyboard pairing is managed under Input Device Manager. Depending on the model year and menu software, the path may resemble Settings, General or General & Privacy, External Device Manager, Input Device Manager, then Bluetooth Device List.",
        "These labels and menu locations are not universal. Some models may not show a Bluetooth Device List or may offer different external-device options. If the path does not match your TV, use the on-screen Settings search if available or follow the e-Manual for the exact model rather than selecting an unrelated Bluetooth audio menu."
      ]},
      { heading: "Pair a Bluetooth keyboard or BeamPad", steps: [
        "Use the TV's existing remote to open Settings and locate Input Device Manager or the model's documented Bluetooth input-device menu.",
        "Open the Bluetooth Device List or the equivalent option and start device discovery if the TV provides that control.",
        "For a physical keyboard, switch it on and put it into the manufacturer's Bluetooth pairing mode. For BeamPad, open the app on the Android phone and start its Bluetooth connection flow.",
        "Keep the phone or keyboard close to the TV while it scans. Select the keyboard or BeamPad only if it appears in the TV's available input-device list.",
        "Complete the pairing prompt or PIN sequence shown on the TV. If the TV asks you to type a code on the keyboard, follow the exact on-screen instructions.",
        "Open a TV search field or another text-entry screen and type a short test phrase. Confirm that the characters appear before relying on the keyboard for longer input."
      ]},
      { heading: "Use BeamPad as the phone keyboard", paragraphs: [
        "When the TV accepts Bluetooth keyboard input, BeamPad can send text from the Android phone as Bluetooth keyboard input. Open the text field on the TV, keep BeamPad connected, and type from the phone.",
        "Trackpad behaviour is a separate capability. A successful keyboard connection does not guarantee that the TV interface or every app will display a pointer or respond to mouse actions. Keep the Samsung remote available for navigation and controls that do not accept pointer input.",
        "The phone and TV do not need to share a Wi-Fi network for the Bluetooth keyboard connection. The TV must, however, have a working way to open its settings and start Bluetooth input-device discovery; the original remote is commonly needed for that first step."
      ]},
      { heading: "If the Samsung TV cannot find the keyboard", bullets: [
        "Confirm the TV model's manual explicitly lists Bluetooth keyboard or external input-device support.",
        "Make sure the keyboard is in pairing mode and is not already connected to another phone, tablet or computer.",
        "Replace or recharge the keyboard batteries, or charge the phone, and keep the devices close during discovery.",
        "Check that you opened the input-device Bluetooth list rather than the Bluetooth speaker or audio-output menu.",
        "If the keyboard was paired before, remove its old entry from the TV and retry the documented pairing process.",
        "Restart Bluetooth on the phone or power-cycle the keyboard, then start a fresh scan from the TV.",
        "If the TV pairs but does not accept typing, test another text field and check the manual for input restrictions. Pointer support may be more limited than keyboard support."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Does every Samsung Smart TV support Bluetooth keyboards? No. Support depends on the exact model and software. Check its Samsung manual for keyboard or input-device support.",
        "Where is the Bluetooth keyboard menu on a Samsung TV? Many models place it under General or General & Privacy, External Device Manager and Input Device Manager. The exact path varies, and some models may not offer the option.",
        "Can I pair BeamPad if my Samsung TV supports Bluetooth headphones? Not on that evidence alone. The TV must accept Bluetooth keyboard input, not only Bluetooth audio.",
        "Will BeamPad's trackpad work everywhere on the TV? Not necessarily. Pointer behaviour depends on the TV interface and the app being used.",
        "Do I need Wi-Fi to pair BeamPad? No. The keyboard connection uses Bluetooth, not the local Wi-Fi network.",
        "Can BeamPad make an unsupported Samsung TV accept a keyboard? No. The TV must already support the relevant Bluetooth input capability."
      ]}
    ]
  }
  ,
  {
    slug: "pair-bluetooth-keyboard-lg-webos-tv",
    title: "How to Pair a Bluetooth Keyboard with an LG webOS TV",
    description: "Check LG webOS keyboard compatibility, locate the Bluetooth input settings for your exact TV, pair a keyboard or BeamPad, and troubleshoot connection issues.",
    excerpt: "LG webOS menus and Bluetooth input support differ across TV generations. Confirm keyboard support for your exact model before attempting to pair a phone or keyboard.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "Check your LG model's e-Manual first: some LG TVs accept Bluetooth keyboards, others accept keyboards only over USB.",
      "If Bluetooth keyboards are listed, pair BeamPad from the input-device menu the manual names — not the sound output menu.",
      "Menu names change between webOS versions, so follow the manual for your exact model.",
      "If your TV is USB-only, BeamPad cannot connect; use a USB keyboard or LG's phone app on the same Wi-Fi."
    ],
    figures: [
      {
            "after": 0,
            "src": "/images/guides/lg-tv-keyboard-bluetooth-or-usb.webp",
            "width": 1600,
            "height": 784,
            "alt": "Decision diagram for LG webOS TVs: if the e-Manual lists Bluetooth keyboards, pair BeamPad over Bluetooth; if it lists USB keyboards only, Bluetooth keyboards will not pair",
            "caption": "The one check that decides whether BeamPad can work with your LG TV."
      }
    ],
    references: [
      { label: "LG Support: model-specific manuals, help and software information", url: "https://www.lg.com/support/" }
    ],
    sections: [
      { heading: "Check whether your LG TV supports Bluetooth keyboards", paragraphs: [
        "LG webOS TVs do not all expose the same Bluetooth devices or input features. Bluetooth audio support for headphones or speakers does not establish that a TV accepts Bluetooth keyboards. Support can depend on the full model number, model year, region and webOS version.",
        "Find the complete model number from the TV's product information screen or its rear label. Search for that exact model on LG Support and consult its user guide or e-Manual. Look specifically for Bluetooth keyboard, external keyboard or supported input-device information. If the manual does not confirm keyboard input, do not assume that a generic Bluetooth pairing menu will accept a keyboard.",
        "BeamPad sends keyboard and trackpad input from an Android phone over Bluetooth. It requires the LG TV itself to support the relevant Bluetooth keyboard input profile; the app cannot add a capability that the TV does not provide."
      ]},
      { heading: "Find the correct Bluetooth device settings", paragraphs: [
        "Use the TV's existing remote to open Settings and consult the model's e-Manual for the Bluetooth keyboard or external input-device procedure. LG has changed webOS settings organisation across generations, so menu names and locations are not consistent across all LG TVs.",
        "Look for a documented keyboard or input-device pairing option. Do not assume that a Bluetooth audio, sound output, speaker or remote-control menu is the correct place to pair a keyboard. If your model's manual does not describe Bluetooth keyboard input or the corresponding menu is absent, treat the feature as unsupported unless LG confirms otherwise."
      ]},
      { heading: "Pair a keyboard or BeamPad", steps: [
        "Keep the LG remote available and open the Bluetooth keyboard or external input-device settings documented for your exact TV model.",
        "Start device discovery or select the option to add a Bluetooth keyboard, if the TV provides it.",
        "For a physical keyboard, switch it on and activate its Bluetooth pairing mode using the keyboard manufacturer's instructions. For BeamPad, open the app on your Android phone and start its Bluetooth connection flow.",
        "Keep the phone or keyboard near the TV while it scans. Select the device only if it appears in the TV's available keyboard or input-device list.",
        "Follow the pairing prompt displayed by the TV. If a PIN or confirmation is shown, complete the sequence exactly as instructed on screen.",
        "Open a TV search box or another text-entry field and type a short test phrase. Confirm that the text appears before using the connection for longer input."
      ]},
      { heading: "Use BeamPad to type from your phone", paragraphs: [
        "After the LG TV has accepted the Bluetooth keyboard connection, keep BeamPad connected, focus a text field on the TV and type from the phone. The phone and TV do not need to be connected to the same Wi-Fi network for this Bluetooth keyboard link.",
        "Keyboard input and mouse-pointer support are separate. Even when typing works, the TV interface or an individual app may not display a pointer or respond to trackpad actions. Keep the LG remote available for navigating menus and controls that do not accept pointer input.",
        "For the initial connection, you generally need an existing way to open the TV's settings and start device discovery. Do not assume BeamPad can replace the remote before Bluetooth pairing has been completed."
      ]},
      { heading: "Troubleshoot an LG TV that cannot find the keyboard", bullets: [
        "Recheck the exact model's LG manual and confirm that it explicitly supports Bluetooth keyboards or external keyboard input.",
        "Make sure the keyboard is in pairing mode and is not already connected to another phone, tablet or computer.",
        "Keep the devices close during discovery and check the keyboard batteries or phone charge.",
        "Confirm that you opened the documented keyboard or input-device pairing screen, not a Bluetooth audio or sound-output setting.",
        "Remove an obsolete pairing from the TV or keyboard, if the relevant controls are available, and repeat the model-specific pairing procedure.",
        "Restart the keyboard and toggle the phone's Bluetooth connection before starting a new scan.",
        "If pairing succeeds but typing does not, test another text field and check the manual for input restrictions. Do not use trackpad pointer behaviour as proof that keyboard input is unsupported, or vice versa."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Does every LG webOS TV support Bluetooth keyboards? No. Check the exact model's LG documentation; Bluetooth audio support alone is not proof of keyboard support.",
        "Where is the Bluetooth keyboard menu on an LG TV? It varies by webOS generation and model. Follow the exact TV's e-Manual rather than relying on a menu path published for another model.",
        "Can I use BeamPad if my LG TV connects to Bluetooth headphones? Not on that evidence alone. The TV must support Bluetooth keyboard input.",
        "Will the BeamPad trackpad work throughout webOS? Not necessarily. Pointer support depends on the TV interface and the app.",
        "Do the phone and LG TV need the same Wi-Fi network? No. BeamPad's keyboard connection uses Bluetooth.",
        "Can BeamPad add Bluetooth keyboard support to an LG TV that lacks it? No. The TV must already support the relevant Bluetooth input capability."
      ]}
    ]
  }
  ,
  {
    slug: "control-smart-tv-from-phone-without-remote",
    title: "How to Control a Smart TV from Your Phone When the Remote Is Lost",
    seoTitle: "Control a TV From Your Phone Without a Remote or Wi-Fi",
    description: "Lost the TV remote? Use the TV maker's phone app if the TV is on Wi-Fi. With no Wi-Fi, a phone with an IR blaster, an earlier Bluetooth pairing or a hotspot the TV knows can still work.",
    excerpt: "A phone can control many smart TVs, but the right method depends on the TV brand, whether the TV is on Wi-Fi, whether your phone has an infrared blaster, and whether it was paired with the TV before the remote went missing.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-05",
    readingMinutes: 7,
    app: "beampad",
    keyPoints: [
      "If the TV is on Wi-Fi, use the TV maker's phone app: Google TV, Fire TV, SmartThings (Samsung), LG ThinQ or Roku.",
      "No remote and no Wi-Fi: a phone with an infrared (IR) blaster controls the TV directly, power included, with no pairing and no network. Many Xiaomi, Redmi and POCO phones have one; recent Samsung Galaxy and Google Pixel phones do not.",
      "If BeamPad was paired before the remote went missing, its remote screen gives you D-pad, OK, Back, Home and volume over Bluetooth on compatible TVs.",
      "If the TV remembers a Wi-Fi network, a phone hotspot with exactly the same name and password brings it back online, and the maker's app works again from a second phone.",
      "With none of these, use the TV's own buttons, a universal remote or a replacement remote. A phone cannot pair with a TV for the first time without a way into the TV's menus."
    ],
    figures: [
      {
            "after": 0,
            "src": "/images/guides/lost-tv-remote-options.webp",
            "width": 1600,
            "height": 677,
            "alt": "Options when a TV remote is lost: use the TV maker's phone app if the TV is on Wi-Fi, use BeamPad if it was paired before, otherwise use the TV's buttons or a USB keyboard, and check the remote batteries",
            "caption": "Which option you have depends on what still works: Wi-Fi, an existing Bluetooth pairing, or neither."
      },
      {
            "after": 4,
            "src": "/images/apps/beampad/beampad-tv-remote.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad TV remote screen with a D-pad, OK button, volume, channel, Back, Home and media buttons",
            "caption": "BeamPad's remote screen, available once the phone is paired with the TV over Bluetooth."
      }
    ],
    references: [
      { label: "Google TV Help", url: "https://support.google.com/googletv/" },
      { label: "Samsung Support", url: "https://www.samsung.com/us/support/" },
      { label: "LG Support", url: "https://www.lg.com/support/" }
    ],
    sections: [
      { heading: "First, identify what still works", paragraphs: [
        "A phone can act as a smart TV remote when the TV and phone support a compatible control method. It is not guaranteed to work just because both devices have Wi-Fi or Bluetooth. The TV may need to be powered on, connected to your home network and approved for control before the phone can find it.",
        "If the remote's batteries are dead, replace them first if possible. If the remote is lost or damaged, check whether the TV has a physical power or control button. The location and functions of that button vary by model; it may provide only power and basic menu navigation.",
        "Before installing an app, identify the TV brand and model and check whether the phone and TV are already connected to the same home Wi-Fi network. If the TV has never been connected to that network, a phone remote app may not be able to complete setup on its own."
      ]},
      { heading: "Use the remote app that matches your TV", paragraphs: [
        "For Google TV or supported Android TV devices, use the Google TV app's remote feature and follow its on-screen device discovery and pairing-code instructions. The TV must be reachable on the network, and the available steps depend on the device and software version.",
        "For a Samsung Smart TV, use Samsung's SmartThings app and add the TV to the same Samsung account or home setup as required by the app. Device discovery and remote controls depend on the TV model, network connection, account setup and supported features.",
        "For an LG webOS TV, use the LG ThinQ app and follow its instructions to add and connect the television. The TV and phone generally need network connectivity for app-based control, and the TV may display a prompt that must be accepted.",
        "Install the official app from Google Play or the device manufacturer's official source. Check the publisher before installing similarly named third-party remote apps, and do not enter your TV or account credentials into an app you cannot verify."
      ]},
      { heading: "Set up phone control when the TV is already on Wi-Fi", steps: [
        "Connect the Android phone to the same home Wi-Fi network as the television. If the router has separate network names for 2.4 GHz and 5 GHz, make sure both devices are on a network that allows them to communicate with each other.",
        "Open the official remote app for the TV platform: Google TV for supported Google TV or Android TV devices, SmartThings for supported Samsung TVs, or LG ThinQ for supported LG TVs.",
        "Use the app's add-device or remote-control feature to search for the television. Select the correct TV if more than one device appears.",
        "Follow the pairing request. Some TVs show a PIN or confirmation prompt on screen; if so, you need a working way to interact with the TV to approve it.",
        "Once connected, test navigation, Back, Home, volume and text entry. The controls available vary by TV, app, region and software version."
      ]},
      { heading: "How to control the TV with no remote and no Wi-Fi", paragraphs: [
        "This is the main limitation of network-based remote apps. If the TV is disconnected from Wi-Fi, has been reset, has moved to a new router, or needs a network password entered before it can connect, the phone app cannot discover or control it. The phone cannot configure the TV's network simply by being connected to the router itself.",
        "Three things can still work from a phone. Try them in this order."
      ], steps: [
        "Check whether your phone has an infrared (IR) blaster. An IR phone works like the original remote — power, volume, inputs and menus — with no pairing, no Bluetooth and no Wi-Fi, and it can switch on a TV that is in standby. Many Xiaomi, Redmi and POCO phones have one; recent Samsung Galaxy and Google Pixel phones do not. Look for a small dark window on the top edge of the phone, or for “IR blaster” or “infrared” in its specifications. Then use the remote app that came with the phone, or a reputable IR remote app from Google Play, choose your TV brand and point the top of the phone at the TV. An app cannot add IR to a phone that lacks the hardware: on those phones, “remote” apps work over Wi-Fi only.",
        "Use a Bluetooth pairing made earlier. If BeamPad was paired with the TV before the remote went missing, switch the TV on with its own power button, open BeamPad and connect. Its remote screen sends D-pad, OK, Back, Home and volume, so it stands in for the remote, and its keyboard can type a Wi-Fi password if you want to get the TV back online.",
        "Bring the TV back online with a network it already knows. A TV reconnects by itself to any Wi-Fi network it has saved. If you know the name and password of the network the TV last used, set your phone's hotspot to exactly that name and password, with the same security type (usually WPA2). Once the TV has joined, connect a second phone or tablet to the same hotspot and use the TV maker's remote app on it. If the TV does not join, switch the hotspot to the 2.4 GHz band if your phone offers the option."
      ], note: "If none of these apply, use the TV's own buttons — usually a single button or small joystick under the bottom edge or on the back — for power, input and basic menu moves. A universal IR remote or a replacement remote for your exact model restores full control. A USB keyboard can help with typing on TVs that accept one, but it does not replace power, menu and pairing controls." },
      { heading: "Where BeamPad fits — and where it does not", paragraphs: [
        "BeamPad includes a TV remote screen — D-pad, OK, Back, Home, volume, channel and media keys — that it sends over Bluetooth once the phone is paired with the TV. If you paired BeamPad before the remote went missing, it can stand in for the remote on TVs that accept those keys.",
        "What BeamPad cannot do is pair itself. Most TVs only accept a new Bluetooth device from their own pairing menu, so if nothing is paired yet you still need the TV's buttons or a working remote to open that menu once. BeamPad is also not an infrared remote and does not control TVs over Wi-Fi, and it cannot be relied on to switch on a TV that is fully off.",
        "If the TV is on Wi-Fi, the manufacturer's own remote app is the quickest fix. BeamPad is the better tool when the TV is offline but already paired, or when you need to type — Wi-Fi passwords, searches and logins — which those apps handle less well."
      ]},
      { heading: "Troubleshoot when the phone cannot find the TV", bullets: [
        "Confirm that the TV is powered on and connected to the same local network as the phone.",
        "Check that the router is not isolating wireless clients or placing the phone and TV on guest networks that cannot communicate.",
        "Make sure the phone's Wi-Fi is enabled and the official remote app has the permissions it requests for local-network device discovery.",
        "Restart the remote app and, if practical, restart the TV and router; then repeat the manufacturer's pairing procedure.",
        "Check whether the TV requires an on-screen permission, PIN or account sign-in before remote control is enabled.",
        "Verify that the exact TV model and software version support the app's remote-control feature.",
        "If the TV is offline and no physical control method can reach network settings, use a compatible replacement remote or another supported input method to restore connectivity."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Can I control any smart TV from my Android phone? No. It depends on the TV brand, model, software, official app support and network setup.",
        "Do the phone and TV usually need the same Wi-Fi? Yes for the common network-based remote apps. Follow the TV manufacturer's setup instructions for exceptions.",
        "Can I control my TV with my phone without a remote and without Wi-Fi? Yes, if the phone has an infrared (IR) blaster, or if BeamPad was paired with the TV over Bluetooth before the remote went missing. Wi-Fi remote apps cannot find a TV that is offline.",
        "How do I know if my phone has an IR blaster? Look for a small dark window on the top edge of the phone and check its specifications for “IR blaster” or “infrared”. Many Xiaomi, Redmi and POCO phones have one; recent Samsung Galaxy and Google Pixel phones do not.",
        "Can BeamPad replace my lost TV remote? Partly. If it was paired with the TV before, its remote screen sends D-pad, OK, Back, Home and volume over Bluetooth on compatible TVs. It cannot pair for the first time without a way into the TV's Bluetooth menu.",
        "Can I use my phone hotspot to connect a TV that has no remote? Only if the TV already knows the network. Give the hotspot the exact name and password of the Wi-Fi the TV last used, then run the remote app on a second phone joined to that hotspot. A TV that has never joined that network still needs a way to select it and enter the password.",
        "Will a USB keyboard replace every TV remote function? No. It may provide text input on supported TVs, but power, menus, pairing and app controls can remain unavailable."
      ]}
    ]
  }
  ,
  {
    slug: "fix-tv-not-detecting-bluetooth-keyboard",
    title: "How to Fix a TV That Cannot Detect a Bluetooth Keyboard",
    description: "Troubleshoot a smart TV that cannot find a Bluetooth keyboard or BeamPad, from device compatibility and pairing mode to stale pairings and input restrictions.",
    excerpt: "A TV that cannot find a Bluetooth keyboard may lack keyboard input support, be scanning in the wrong menu, or be unable to see a device that is not in pairing mode. Work through the checks in order.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 7,
    app: "beampad",
    keyPoints: [
      "First confirm the TV accepts Bluetooth keyboards at all — headphone support does not count, and Roku never accepts them.",
      "Pair from the TV's input-device or accessories menu, not the audio or sound-output menu.",
      "Keep BeamPad open in its pairing mode near the TV, then forget old pairings on both devices and try again.",
      "If it pairs but nothing types, test a different text field: some apps ignore keyboards or the pointer."
    ],
    figures: [
      {
            "after": 0,
            "src": "/images/guides/tv-not-detecting-keyboard-checklist.webp",
            "width": 1600,
            "height": 925,
            "alt": "Six-step troubleshooting checklist for a TV that cannot find a Bluetooth keyboard: keyboard support, input-device menu, pairing mode, clearing old pairings, testing another text field, updating the TV",
            "caption": "Work through the checks in this order; most failures stop at step 1 or 2."
      },
      {
            "after": 1,
            "src": "/images/guides/bluetooth-audio-vs-keyboard-profiles.webp",
            "width": 1600,
            "height": 851,
            "alt": "Diagram comparing Bluetooth audio profiles for headphones and speakers with the HID profile used by keyboards, mice, gamepads and BeamPad",
            "caption": "A TV that pairs with headphones has audio support. Keyboards need the separate HID (input) profile."
      }
    ],
    references: [
      { label: "Google TV Help", url: "https://support.google.com/googletv/" },
      { label: "Samsung Support", url: "https://www.samsung.com/us/support/" },
      { label: "LG Support", url: "https://www.lg.com/support/" }
    ],
    sections: [
      { heading: "Confirm the TV supports Bluetooth keyboards", paragraphs: [
        "Start with the TV's exact model number and its user manual. Look for explicit support for Bluetooth keyboards, external keyboards or Bluetooth input devices. A TV that connects to Bluetooth headphones, speakers or game controllers does not necessarily accept a keyboard.",
        "Bluetooth keyboard support can differ between models from the same manufacturer and between software generations. If the manual does not confirm keyboard input, check the manufacturer's support page or contact support before assuming that the TV should detect the device.",
        "BeamPad sends keyboard and trackpad input from an Android phone over Bluetooth. It cannot add Bluetooth keyboard support to a TV that does not already provide the relevant input capability."
      ]},
      { heading: "Check that you are using the keyboard pairing menu", paragraphs: [
        "TVs can have separate menus for Bluetooth audio, remote controls, game controllers and keyboards. A keyboard will not necessarily appear in a screen intended for headphones or audio output.",
        "Use the TV's existing remote to open the model-specific external-device or keyboard settings. Menu names vary by manufacturer, model and software version. Follow the TV's own manual rather than relying on a menu path from another model.",
        "If the TV has no keyboard or input-device pairing option, do not assume that a general Bluetooth setting is sufficient. Confirm support with the manufacturer."
      ]},
      { heading: "Put the keyboard or BeamPad into pairing mode", steps: [
        "Move the keyboard close to the TV and make sure it has power. Replace or recharge its batteries if necessary.",
        "For a physical keyboard, follow its manufacturer's instructions to enter Bluetooth pairing mode. A keyboard that is switched on but already connected to another device may not be discoverable.",
        "For BeamPad, open the app on the Android phone and start its Bluetooth connection flow so the phone presents the keyboard input device for pairing.",
        "On the TV, open the documented Bluetooth keyboard or input-device screen and start a fresh device scan.",
        "Wait for the device name to appear. Select it and complete any PIN or confirmation sequence shown by the TV.",
        "After pairing, open a TV search field or another text-entry box and test typing. A saved pairing entry alone does not prove that text input is working."
      ]},
      { heading: "Remove connection conflicts and retry", bullets: [
        "Disconnect the keyboard from other phones, tablets, computers or TVs that may already be using it.",
        "If the TV has an old or failed entry for the keyboard, remove that entry using the TV's documented Bluetooth device controls, then scan again.",
        "Restart the keyboard and repeat its pairing-mode sequence; do not assume it remains discoverable indefinitely.",
        "Close and reopen BeamPad's connection flow if using the phone, then repeat device discovery on the TV.",
        "Keep the devices nearby during discovery and avoid trying to pair through walls or from another room.",
        "Restart the TV if its Bluetooth device scan appears stuck, using the manufacturer's recommended restart procedure.",
        "Check for TV software updates through the TV's supported update screen or the manufacturer's model-specific instructions."
      ]},
      { heading: "If the TV detects the keyboard but typing does not work", paragraphs: [
        "Detection, pairing and usable keyboard input are different stages. A device can appear in a scan but fail to complete pairing, or it can pair successfully while a particular screen or app ignores keyboard input.",
        "Test in another text-entry field, such as TV search or a supported sign-in field. Check the TV manual for supported keyboard layouts, key restrictions or app-specific limitations.",
        "Trackpad or mouse-pointer support is separate from keyboard support. A TV may accept typing without displaying a pointer, and an app may ignore pointer input even when the TV interface supports it."
      ]},
      { heading: "Brand-specific checks", paragraphs: [
        "Samsung Smart TVs: consult the manual for the exact model and look for Input Device Manager or the documented Bluetooth keyboard list. The menu path and keyboard support are not identical across all model years.",
        "LG webOS TVs: consult the model's e-Manual for Bluetooth keyboard or external input-device support. Settings labels and locations differ across webOS generations; do not assume that a Bluetooth audio menu is the keyboard menu.",
        "Google TV and Android TV: use the device's documented Remote & Accessories or Bluetooth accessory pairing controls where available. Device manufacturers can customise the interface and supported accessories.",
        "Amazon Fire TV devices: Bluetooth accessory support varies by model and accessory type. Check the exact Fire TV model's Amazon documentation for keyboard support rather than inferring it from headphone or controller support."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Why can my TV find Bluetooth headphones but not my keyboard? Bluetooth audio and Bluetooth keyboard input are different device capabilities. The TV may support one but not the other.",
        "Does BeamPad make any smart TV discover a keyboard? No. The TV must already support the relevant Bluetooth keyboard input.",
        "Should I pair the keyboard from the TV's audio settings? No. Use the keyboard or input-device pairing screen documented for the exact TV model.",
        "Why does the keyboard appear but not type? Pairing may not have completed, the text field may not accept keyboard input, or the TV/app may restrict certain keys. Test another text field and consult the manual.",
        "Does a working keyboard mean the trackpad will work too? No. Mouse-pointer support is separate and can vary by TV interface and app.",
        "Do I need Wi-Fi to pair a Bluetooth keyboard? No. Bluetooth keyboard pairing does not require the phone and TV to share Wi-Fi, although the TV must provide a way to open its pairing settings."
      ]}
    ]
  }
  ,
  {
    slug: "use-phone-as-presentation-clicker-and-mouse",
    title: "How to Use Your Android Phone as a Presentation Clicker and Mouse",
    seoTitle: "Use Your Phone as a Presentation Clicker and Mouse",
    description: "Use an Android phone as a Bluetooth keyboard and trackpad for a compatible laptop or computer connected to a projector. Learn the pairing steps, slide controls and limitations.",
    excerpt: "When a laptop is connected to a projector, a Bluetooth keyboard can send presentation navigation keys and a mouse can control the pointer. BeamPad provides both from an Android phone, provided the computer supports Bluetooth keyboard and mouse input.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "Pair your phone with the laptop running the slides (Windows: Settings › Bluetooth & devices › Add device; Mac: System Settings › Bluetooth), not with the projector.",
      "BeamPad's arrow keys and trackpad change slides and move the pointer in PowerPoint, Keynote and Google Slides.",
      "BeamPad Pro adds a dedicated presentation remote: next and previous slide, a pointer, black screen and a timer.",
      "No Wi-Fi is needed — the phone talks to the laptop over Bluetooth."
    ],
    figures: [
      {
            "after": 2,
            "src": "/images/guides/present-slides-pair-phone-with-laptop.webp",
            "width": 1600,
            "height": 639,
            "alt": "Pairing paths for presentations: on Windows 11, Settings, Bluetooth & devices, Add device, Bluetooth; on Mac, System Settings, Bluetooth",
            "caption": "Pair with the computer that runs the presentation; the projector only shows its picture."
      },
      {
            "after": 3,
            "src": "/images/apps/beampad/beampad-presentation-remote.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad Pro presentation remote with a timer, previous and next slide buttons, black screen and laser pointer",
            "caption": "BeamPad Pro's presentation remote: next slide, previous slide, pointer, black screen and a timer."
      }
    ],
    references: [
      { label: "Microsoft Support: Connect a Bluetooth device in Windows", url: "https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242" },
      { label: "Apple Support: Connect a Bluetooth device with your Mac", url: "https://support.apple.com/guide/mac-help/connect-a-bluetooth-device-blth1004/mac" },
      { label: "Google Slides keyboard shortcuts", url: "https://support.google.com/docs/answer/1696717?hl=en" }
    ],
    sections: [
      { heading: "What this setup does", paragraphs: [
        "If your laptop is connected to a projector or external display, you can use a Bluetooth keyboard to navigate slides and a mouse to move the pointer without standing beside the laptop. BeamPad turns an Android phone into a Bluetooth keyboard and trackpad, so the computer receives standard input from the phone.",
        "Everything travels as standard keyboard and mouse input, so no software is installed on the laptop. The free version gives you arrow keys and the trackpad; BeamPad Pro adds a dedicated presentation remote with next and previous slide buttons, a pointer, a black-screen key and a timer. The presentation application decides which keys advance or reverse slides."
      ]},
      { heading: "What you need", bullets: [
        "An Android phone with BeamPad installed and Bluetooth enabled.",
        "A laptop or computer with Bluetooth keyboard and mouse input support.",
        "A projector or external display connected to that computer, using the connection method supported by the equipment.",
        "A presentation open in software such as PowerPoint or Google Slides."
      ]},
      { heading: "Pair your phone with the laptop", steps: [
        "On the laptop, open its Bluetooth settings and choose the option to add or pair a Bluetooth device. Keep the computer discoverable while pairing.",
        "Open BeamPad on the Android phone and start its Bluetooth connection or pairing flow.",
        "Select the phone's BeamPad keyboard device from the laptop's available Bluetooth devices, if it appears.",
        "Complete any pairing confirmation shown on the phone or computer.",
        "Once connected, use BeamPad's keyboard and trackpad controls. If the computer does not discover or accept the device, confirm that its Bluetooth adapter and operating system support Bluetooth keyboard and mouse peripherals."
      ]},
      { heading: "Advance and control slides", paragraphs: [
        "Open the presentation and start the slideshow using the laptop as usual. Use the keyboard controls exposed by BeamPad to send the navigation keys supported by your presentation software.",
        "In many desktop presentation applications, the Right Arrow, Space or Page Down key advances, while Left Arrow or Page Up moves back. Escape commonly exits the slideshow. Shortcuts vary by application, operating system and presentation mode, so check the software's current shortcut reference before presenting.",
        "Use the trackpad to move the computer's pointer where the presentation application permits it, or the pointer control in BeamPad Pro's presentation remote. Some full-screen presentation modes hide the system pointer, so try it in your actual slideshow before the event."
      ]},
      { heading: "If pairing or presentation control does not work", bullets: [
        "If the laptop cannot find BeamPad, confirm Bluetooth is enabled, the laptop is in add-device mode and BeamPad is actively advertising its keyboard connection.",
        "If the phone is already connected to another host, disconnect that session before attempting to pair with the laptop.",
        "If the laptop pairs but no keys register, test typing in a text editor before opening the slideshow. This separates a Bluetooth input problem from a presentation-software shortcut issue.",
        "If typing works but slides do not advance, check the presentation application's keyboard shortcuts and make sure the slideshow has focus.",
        "If the pointer moves on the desktop but not during the slideshow, the presentation mode or application may restrict pointer visibility or interaction.",
        "Keep the phone charged and close enough for a stable Bluetooth connection. Have the laptop's own keyboard or another input device available as a fallback for an important presentation."
      ]},
      { heading: "Does it work with every laptop and projector?", paragraphs: [
        "The laptop or computer is the Bluetooth host in this setup; the projector normally just displays the computer's video output. Compatibility therefore depends primarily on whether the computer supports Bluetooth keyboard and mouse input, not whether the projector has Bluetooth.",
        "A projector with its own operating system is a different case. It would need to support Bluetooth keyboard and mouse peripherals itself. Check the projector's exact model documentation.",
        "BeamPad works over Bluetooth only; it is not a Wi-Fi presentation app and does not integrate with a particular slide-deck service. Test the complete setup in the room before relying on it for a live event."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Do the phone and laptop need to be on the same Wi-Fi network? No. The keyboard and trackpad connection uses Bluetooth; it does not require a shared Wi-Fi network.",
        "Does the projector need Bluetooth? Not when it is simply displaying the laptop's output. The laptop receives BeamPad input and sends the picture to the projector.",
        "Can I use the phone as a laser pointer? BeamPad Pro's presentation remote includes a pointer control alongside next slide, previous slide, black screen and a timer. In the free version, use the trackpad to move the system pointer. Whether the pointer shows depends on the presentation software.",
        "Can I control PowerPoint or Google Slides? You can send standard keyboard navigation keys to a compatible computer. The presentation application must support those keys in its current mode.",
        "Can I pair directly with a smart projector? Only if that projector supports Bluetooth keyboard and mouse input. Check its exact model documentation."
      ]}
    ]
  }
  ,
  {
    slug: "type-on-smart-tv-without-wifi",
    title: "How to Type on a Smart TV Without Wi-Fi",
    description: "Use a compatible Android phone as a Bluetooth keyboard for a smart TV even when there is no internet or shared Wi-Fi. Understand pairing requirements and the limits of Bluetooth input.",
    excerpt: "A Bluetooth keyboard connection works independently of your home Wi-Fi and internet connection. If your TV supports Bluetooth keyboard input, BeamPad can send text from an Android phone directly to the TV.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    keyPoints: [
      "Yes. BeamPad connects to the TV over Bluetooth, so you can type with the router off, before the TV has joined a network, or with no internet at all.",
      "The TV must accept Bluetooth keyboards, and you need its remote once to open the pairing menu.",
      "Without Wi-Fi you can type into setup screens, Wi-Fi password boxes and offline apps; streaming apps still need the internet to load content."
    ],
    figures: [
      {
            "after": 0,
            "src": "/images/guides/how-beampad-connects-phone-to-tv.webp",
            "width": 1600,
            "height": 932,
            "alt": "Diagram: an Android phone running BeamPad sends keystrokes, pointer movement and media keys over Bluetooth HID to a TV, box or computer, with no Wi-Fi, TV app or account",
            "caption": "How BeamPad works: the phone presents itself as a Bluetooth keyboard and mouse, so the TV needs no app and no Wi-Fi."
      },
      {
            "after": 2,
            "src": "/images/apps/beampad/beampad-keyboard.webp",
            "width": 720,
            "height": 1280,
            "alt": "BeamPad keyboard screen with “cooking shows” typed in the text box, Live, Search, Paste and PC keys shortcuts, a pointer pad, and Ctrl, Alt, Esc, Tab, arrow, Enter and Space keys",
            "caption": "Typing from BeamPad needs only the Bluetooth link to the TV — no Wi-Fi or mobile data."
      }
    ],
    references: [
      { label: "Google TV Help", url: "https://support.google.com/googletv/" },
      { label: "Samsung Support", url: "https://www.samsung.com/us/support/" },
      { label: "LG Support", url: "https://www.lg.com/support/" },
      { label: "Amazon Fire TV Help", url: "https://www.amazon.com/gp/help/customer/display.html" }
    ],
    sections: [
      { heading: "Yes — Bluetooth typing does not need Wi-Fi", paragraphs: [
        "Your phone and TV do not need to be connected to the same Wi-Fi network for Bluetooth keyboard input. Bluetooth creates a direct, short-range wireless connection between the phone and the TV. It does not send your keystrokes through your router or an internet service.",
        "This is useful when the TV has no internet connection, the router is switched off, the TV is not configured for Wi-Fi yet, or you need to enter text while troubleshooting a network problem. The TV must still support Bluetooth keyboard input; being a smart TV or having Bluetooth audio does not guarantee that it does.",
        "BeamPad turns a compatible Android phone into a Bluetooth keyboard and trackpad. It cannot add keyboard support to a TV that does not accept Bluetooth input devices."
      ]},
      { heading: "What you need before starting", bullets: [
        "An Android phone with BeamPad installed and Bluetooth available.",
        "A TV whose exact model documentation confirms Bluetooth keyboard or external keyboard input support.",
        "The TV's original remote or another working control method to open the TV's Bluetooth input-device settings for the initial pairing.",
        "Enough battery on the phone and TV remote to complete pairing."
      ]},
      { heading: "Pair the phone with the TV while offline", steps: [
        "On the TV, use its remote to open the settings area documented for Bluetooth keyboards or external input devices. The menu name and location vary by manufacturer, model and software version.",
        "Choose the TV's option to add, pair or scan for a Bluetooth keyboard or input device. Do not use a Bluetooth audio pairing screen intended for headphones or speakers.",
        "On the Android phone, turn on Bluetooth and open BeamPad. Start the app's Bluetooth keyboard connection flow so the phone makes its input device available for pairing.",
        "Select the BeamPad keyboard device when it appears in the TV's input-device scan. Keep the phone close to the TV while pairing.",
        "Complete any pairing confirmation or PIN sequence displayed by the TV and phone. Follow the on-screen instructions exactly.",
        "Open a text field on the TV, such as its search field, and type a short test. Successful pairing should be confirmed by working text input, not just by seeing a saved device name."
      ]},
      { heading: "What works without Wi-Fi — and what does not", bullets: [
        "Bluetooth keyboard input between the phone and a compatible TV does not require internet access, a Wi-Fi router or a shared wireless network.",
        "Typing into TV menus and supported text fields can work offline if the TV exposes those fields and accepts Bluetooth keyboard input.",
        "Opening streaming services, loading websites, downloading apps, signing in to online services or watching internet streams still requires the relevant network or internet access.",
        "Some TVs require an internet connection for particular account, setup or service functions even though Bluetooth itself works offline.",
        "Initial Bluetooth pairing still requires a way to navigate the TV settings. If the TV is not yet paired and its remote is unavailable, BeamPad cannot be selected from the TV until you can reach the pairing screen."
      ]},
      { heading: "If the TV will not pair", bullets: [
        "Check the exact TV model manual for explicit Bluetooth keyboard support. Bluetooth headphones or speaker support is not proof of keyboard support.",
        "Make sure the TV is scanning for keyboards or input devices, not audio accessories.",
        "Keep the phone nearby and make sure BeamPad's Bluetooth connection flow is active.",
        "Disconnect the phone's keyboard connection from another host if it is already in use, then restart the pairing flow.",
        "Remove an obsolete keyboard entry from the TV's paired-device list if the manual provides that option, then scan again.",
        "If the TV pairs but does not accept keystrokes, test another text field and check whether the TV or app limits external keyboard input.",
        "If typing works but the pointer does not, treat that as a separate mouse/trackpad compatibility limitation."
      ]},
      { heading: "Important compatibility limits", paragraphs: [
        "Bluetooth support is model-specific. Manufacturers can change supported input devices between product ranges, model years and software versions. Check the full model code and its current manual before relying on a keyboard.",
        "A Bluetooth connection for headphones, speakers or game controllers does not establish support for a Bluetooth keyboard. Likewise, keyboard support does not guarantee mouse-pointer or trackpad support.",
        "Some TVs require their own remote to enter the pairing menu. Bluetooth does not bypass that initial navigation requirement. Once paired, BeamPad's remote screen can handle navigation and volume on TVs that accept those keys."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Can I type on my TV if my Wi-Fi is turned off? Yes, if the TV supports Bluetooth keyboard input and you can open its pairing and text-entry screens.",
        "Does my phone need mobile data? No. The Bluetooth keyboard connection does not require mobile data or internet access.",
        "Does the TV need to be connected to the router? No. Bluetooth pairing and keystrokes travel directly between the phone and TV.",
        "Can I enter my Wi-Fi password before connecting the TV to Wi-Fi? Yes, provided the TV supports Bluetooth keyboard input and you can open its network password field. The initial Bluetooth pairing menu may still require the TV remote.",
        "Will this work on every Samsung, LG, Android TV or Fire TV? No. Support varies by exact model and software version. Check the manufacturer's documentation for the specific TV.",
        "Does BeamPad make the TV's streaming apps work offline? No. It provides keyboard and trackpad input; it does not provide internet access or offline content."
      ]}
    ]
  },
  {
    slug: "connect-bluetooth-keyboard-to-tv",
    title: "How to Connect a Bluetooth Keyboard to a TV, Brand by Brand",
    seoTitle: "How to Connect a Bluetooth Keyboard to a TV (By Brand)",
    description: "Where the keyboard pairing menu is on Google TV, Android TV, Fire TV, Samsung, LG, Sony, TCL, Hisense, Philips, Apple TV and Roku, how to pair, and what to do if your TV has no keyboard option.",
    excerpt: "Most smart TVs pair a Bluetooth keyboard once, from their accessories or input-device menu, using the remote. Find the system your TV runs, follow its path, and test in a search box. If the TV only lists audio devices, it may not accept keyboards at all.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    readingMinutes: 7,
    app: "beampad",
    related: ["pair-bluetooth-keyboard-samsung-smart-tv", "pair-bluetooth-keyboard-lg-webos-tv", "fix-tv-not-detecting-bluetooth-keyboard"],
    keyPoints: [
      "Put the keyboard in pairing mode, open the TV's accessories or input-device menu with the remote, select the keyboard, then type a test in a search box.",
      "Google TV: Settings › Remote & Accessories › Pair remote or accessory. Android TV: Settings › Remotes & Accessories › Add accessory. Fire TV: Settings › Controllers & Bluetooth Devices › Other Bluetooth Devices.",
      "Samsung and LG support depends on the model and year, and some LG TVs accept keyboards only over USB. Roku does not accept Bluetooth keyboards.",
      "Sony, TCL, Hisense and Philips follow the steps for the system the TV runs: Google TV, Android TV, Fire TV, Roku or the maker's own.",
      "No keyboard to hand? An Android phone running BeamPad pairs the same way and types with the phone's own keyboard."
    ],
    figures: [
      {
        after: 0,
        src: "/images/guides/bluetooth-audio-vs-keyboard-profiles.webp",
        width: 1600,
        height: 851,
        alt: "Diagram comparing Bluetooth audio profiles for headphones and speakers with the HID profile used by keyboards, mice, gamepads and BeamPad",
        caption: "Pairing headphones proves the TV has Bluetooth audio. A keyboard needs the separate input (HID) profile."
      }
    ],
    references: [
      { label: "Google TV Help: Connect Bluetooth devices to Google TV", url: "https://support.google.com/googletv/answer/10049908?hl=en" },
      { label: "Amazon: Which Fire TV Device Do I Have? (Bluetooth compatibility by model)", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=201640900" },
      { label: "Samsung Support: model-specific manuals", url: "https://www.samsung.com/us/support/" },
      { label: "LG Support: model-specific manuals", url: "https://www.lg.com/support/" }
    ],
    sections: [
      { heading: "First, check what your TV runs", paragraphs: [
        "The pairing menu depends on the TV's operating system, not the name on the front. A Sony, TCL, Hisense or Philips TV can run Google TV or Android TV; TCL and Hisense also sell Roku TV and Fire TV models; Samsung uses Tizen and LG uses webOS. The system's name usually appears on the home screen, in Settings › About, or on the box.",
        "Then check that the TV accepts keyboards at all. Bluetooth headphones and speakers use audio profiles; keyboards, mice and gamepads use the input (HID) profile. A TV can support one and not the other, which is why some TVs pair happily with headphones and never list a keyboard."
      ]},
      { heading: "The pairing steps that work everywhere", steps: [
        "Turn the keyboard on and put it in pairing mode. On most keyboards this means holding a Bluetooth or Connect key until a light flashes; check the keyboard's manual.",
        "Open the TV's accessories, Bluetooth or input-device menu with the remote. The exact path for each system is below.",
        "Choose the option to add or pair an accessory. Do not use a screen meant only for headphones or speakers.",
        "Select the keyboard when it appears. If the TV shows a number, type it on the keyboard and press Enter.",
        "Open a search box on the TV and type a word. Working text is the real confirmation, not just the keyboard's name in a list."
      ]},
      { heading: "Google TV (Chromecast, Sony, TCL, Hisense, Philips)", steps: [
        "From the Google TV home screen, select your profile picture or initial in the top right, then Settings.",
        "Select Remote & Accessories, then Pair remote or accessory.",
        "Put the keyboard in pairing mode and select it from the list.",
        "On the Bluetooth pairing request screen, select Pair."
      ], note: "Paired accessories then appear under Remote & Accessories, where you can rename, reconnect or forget them. Keyboards and mice both work on Google TV, though a few streaming apps are built for the remote's D-pad only and ignore a pointer." },
      { heading: "Android TV (NVIDIA Shield, older Sony and Philips, TV boxes)", paragraphs: [
        "Open Settings, then Remotes & Accessories (on some models it sits under Device Preferences), then Add accessory. The TV scans for nearby devices; select the keyboard when it appears. Manufacturers rename these menus, so look for the words Remote, Accessories or Bluetooth if yours differ."
      ]},
      { heading: "Amazon Fire TV and Fire TV Stick", paragraphs: [
        "Open Settings › Controllers & Bluetooth Devices › Other Bluetooth Devices › Add Bluetooth Devices, then select the keyboard. Keyboard support depends on the Fire TV generation, and Amazon publishes a table of what each model accepts. Check yours before buying a keyboard for it."
      ]},
      { heading: "Samsung (Tizen)", paragraphs: [
        "On models that support Bluetooth keyboards, the list is usually under Settings › General (or Connection) › External Device Manager › Input Device Manager › Bluetooth Device List. Samsung has moved this menu between model years, and some models show no keyboard list at all. Many Samsung TVs also accept a wired USB keyboard. The Samsung guide linked at the end of this page covers the details."
      ]},
      { heading: "LG (webOS)", paragraphs: [
        "LG's support varies the most. Some webOS models pair Bluetooth keyboards, and others accept keyboards only through a USB port. Search your exact model code in LG's support site and open its manual's section on keyboards or USB devices before buying anything. The LG guide linked at the end of this page walks through it."
      ]},
      { heading: "Apple TV and Roku", bullets: [
        "Apple TV: Settings › Remotes and Devices › Bluetooth, then select the keyboard. Typing and arrow-key navigation work.",
        "Roku players and Roku TVs, including TCL and Hisense Roku TV models: Roku does not support Bluetooth keyboards. Use the Roku mobile app's keyboard over Wi-Fi instead."
      ]},
      { heading: "No keyboard? Use your phone", paragraphs: [
        "An Android phone can stand in for the keyboard. BeamPad registers the phone as a standard Bluetooth keyboard and trackpad, so it pairs through exactly the menus above and works on the same TVs a real keyboard does. You type with the phone's own keyboard, so autocorrect, swipe and voice typing all work, and saved snippets send a Wi-Fi password or login in one tap.",
        "Because it is Bluetooth, the phone and TV do not need the same Wi-Fi network, and nothing is installed on the TV. The same limits apply as for any keyboard: if the TV does not accept Bluetooth keyboards, no phone app can change that."
      ]},
      { heading: "If the keyboard does not appear", bullets: [
        "Make sure the keyboard is in pairing mode right now; many leave it after a minute.",
        "If the keyboard is already paired to a phone or computer, turn Bluetooth off on that device or remove the pairing there.",
        "Check that you are in the accessories or input-device menu, not an audio-only Bluetooth screen.",
        "Remove an old entry for the same keyboard from the TV's list, restart the TV, and pair again.",
        "Try a USB keyboard if the TV has a USB port. It tells you whether the TV accepts keyboard input at all."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Can I connect any Bluetooth keyboard to a smart TV? Only to a TV that accepts Bluetooth keyboards. Google TV, Android TV and most Fire TV devices do; Samsung and LG depend on the model; Roku does not.",
        "Do I need the TV remote to pair a keyboard? Usually once, to open the pairing menu. After that the keyboard, or BeamPad's remote screen, can take over.",
        "Will a keyboard and mouse combo work? Typing usually does. Pointer support is separate, and some TVs and apps ignore a mouse even when the keyboard works.",
        "Why does my TV see my headphones but not my keyboard? Headphones use Bluetooth audio profiles; keyboards use the input (HID) profile. The TV may support only audio.",
        "Can I use my phone instead of buying a keyboard? Yes, on TVs that accept Bluetooth keyboards. BeamPad makes an Android phone a Bluetooth keyboard and trackpad, with no Wi-Fi needed."
      ]}
    ]
  },
  {
    slug: "share-wifi-password-from-phone-to-tv",
    title: "How to Share a Wi-Fi Password From Your Phone to a TV",
    seoTitle: "Share a Wi-Fi Password From Your Phone to Your TV",
    description: "The ways to get your Wi-Fi password from a phone onto a smart TV: Google TV and Android TV setup with your phone, Fire TV saved passwords, finding the password on your phone, and typing it from the phone over Bluetooth.",
    excerpt: "A TV cannot scan a Wi-Fi QR code, so there is no one-tap share. But Google TV, Android TV and Fire TV can take the network from your phone or account during setup, and on any TV that accepts a Bluetooth keyboard you can type the password from your phone instead of the remote.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    readingMinutes: 6,
    app: "beampad",
    related: ["type-wifi-password-on-smart-tv", "type-on-smart-tv-without-wifi", "connect-bluetooth-keyboard-to-tv"],
    keyPoints: [
      "During first-time setup, Android TV and Google TV can connect to Wi-Fi through your phone. On Android TV, Google says the TV joins the same Wi-Fi as your phone.",
      "Fire TV can reuse Wi-Fi passwords saved to your Amazon account, so a new Fire TV on the same account may connect without you typing it.",
      "For a TV that is already set up, or a new password, you have to enter it on the TV. Find it on your phone under Settings › Network & internet › Internet › your network › Share.",
      "To skip the on-screen letter grid, type it from your phone: BeamPad pairs as a Bluetooth keyboard, so it works before the TV is online."
    ],
    figures: [
      {
        after: 3,
        src: "/images/apps/beampad/beampad-snippets.webp",
        width: 720,
        height: 1280,
        alt: "BeamPad snippets list with a saved home Wi-Fi password, Netflix email, streaming login, photo link and address, each with a Send button",
        caption: "Save the Wi-Fi password once as an encrypted snippet, then send it to any TV you pair in one tap."
      }
    ],
    references: [
      { label: "Android TV Help: Set up your Android TV and remote (Quick Start with an Android phone)", url: "https://support.google.com/androidtv/answer/6121424?hl=en&co=GENIE.Platform%3DAndroid" },
      { label: "Google TV Help: Set up your Google TV device and remote", url: "https://support.google.com/googletv/answer/10050221?hl=en" },
      { label: "Amazon: Saving Your Wi-Fi Settings to Amazon FAQs", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=201730860" },
      { label: "Android Help: Connect to Wi-Fi networks on your Android device (share Wi-Fi info)", url: "https://support.google.com/android/answer/9075847?hl=en" }
    ],
    sections: [
      { heading: "Why you cannot just share it like you would to a phone", paragraphs: [
        "Phones share Wi-Fi with a QR code or a nearby-share prompt, and the other phone scans or accepts it. A TV has no camera to scan a code, and most TVs do not accept a Wi-Fi share from a phone once they are set up. So the options depend on whether the TV is being set up for the first time, and on what it runs."
      ]},
      { heading: "Android TV and Google TV: let your phone do it during setup", paragraphs: [
        "On Android TV, when the TV asks “Quickly set up your TV with your Android phone?”, choose Yes and follow the prompts in the Google app on your phone. Google's help says the TV then signs in to your Google Account and connects to the same Wi-Fi as your phone, so you never type the password on the TV.",
        "Google TV devices are set up with your phone too: newer models offer a faster setup that starts when you scan the QR code on the TV, and others use the Google Home app. The phone guides the network step, so the password goes in on the phone rather than through the remote. Your phone needs Wi-Fi and Bluetooth on.",
        "Both only work during setup. To change the network later, or after the router's password changes, you enter it on the TV yourself, which is what the rest of this guide covers."
      ]},
      { heading: "Fire TV: passwords saved to your Amazon account", paragraphs: [
        "Fire TV can save Wi-Fi passwords to your Amazon account, and other compatible Amazon devices on that account can use them to connect. Amazon says the passwords are sent over a secure connection and stored encrypted, and you can turn this off or delete them under Settings › Network › Save Wi-Fi Passwords to Amazon.",
        "If your router's password changes, the saved one is out of date until a device on your account connects with the new password. Amazon notes that re-running Wi-Fi setup on any compatible device saves the updated password."
      ]},
      { heading: "Find the password on your phone", steps: [
        "On an Android phone, open Settings › Network & internet › Internet. Menu names vary by phone maker.",
        "Tap the network you are connected to, then Share. Confirm with your fingerprint, face or PIN if asked.",
        "The phone shows a QR code. Many Android phones also print the password in text under it; if yours does not, the password is usually on a sticker on the router.",
        "On an iPhone with iOS 16 or later, open Settings › Wi-Fi, tap the info button next to the network, then tap Password."
      ]},
      { heading: "Type it on the TV from your phone, not the remote", paragraphs: [
        "Wi-Fi passwords are long and case-sensitive, and the on-screen letter grid makes each character several button presses. If the TV accepts Bluetooth keyboards, an Android phone running BeamPad can type it instead. BeamPad pairs as a Bluetooth keyboard, so it works on the TV's Wi-Fi screen before the TV is online, and nothing is installed on the TV.",
        "Pair BeamPad once from the TV's accessories menu, highlight the Wi-Fi password box, and type it with your phone's keyboard (BeamPad Pro can also paste it from your clipboard). Save it as a snippet and it is encrypted on your phone, ready to send to the next TV in one tap. The step-by-step version is in the Wi-Fi password guide linked at the end of this page."
      ], note: "Google TV, Android TV and most Fire TV devices accept Bluetooth keyboards. Samsung and LG depend on the model, and Roku does not accept them at all. Pairing usually needs the TV remote once, to open the accessories menu." },
      { heading: "Frequently asked questions", bullets: [
        "Can a TV scan a Wi-Fi QR code? Not with a camera, because TVs do not have one. A Google TV shows its own QR code during setup for your phone to scan, which is the reverse direction.",
        "Can I share Wi-Fi from my phone to a Samsung or LG TV? Not with a one-tap share that we can document across models. Enter it with the remote, a USB or Bluetooth keyboard where supported, or BeamPad on models that accept Bluetooth keyboards.",
        "Does sharing work after setup is finished? The phone-based setup only runs during first-time setup or after a reset. After that, enter the password in the TV's network settings.",
        "Is it safe to save my Wi-Fi password in an app? BeamPad keeps snippets on your phone, encrypted with a key in the phone's secure hardware and excluded from cloud backups; it does not upload them. Fire TV's saved passwords are stored by Amazon, which says they are encrypted.",
        "My phone shows a QR code but no password. Where else can I find it? On the router's sticker, in the router's admin page, or from whoever set up the network."
      ]}
    ]
  },
  {
    slug: "use-phone-as-game-controller-android-tv-pc",
    title: "How to Use Your Android Phone as a Game Controller for Android TV and PC",
    seoTitle: "Use Your Phone as a Game Controller for Android TV or PC",
    description: "Turn an Android phone into a Bluetooth gamepad with two sticks, a D-pad, face buttons and triggers for Android TV and Windows games and emulators: how to pair, how to test it, and the limits.",
    excerpt: "A phone can pair with an Android TV or a computer as a Bluetooth gamepad, the same way a controller from a shop does. It suits casual games, emulators and couch multiplayer when you are a controller short. Here is how to set it up and where it falls short.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    readingMinutes: 6,
    app: "beampad",
    related: ["use-phone-as-keyboard-mouse-android-tv", "use-phone-as-presentation-clicker-and-mouse", "connect-bluetooth-keyboard-to-tv"],
    keyPoints: [
      "BeamPad Pro registers your Android phone as a Bluetooth gamepad: two analog sticks, a D-pad, A, B, X and Y, bumpers, analog triggers and stick clicks.",
      "Pair it like any controller: on Google TV, Settings › Remote & Accessories › Pair remote or accessory; on Windows 11, Settings › Bluetooth & devices › Add device › Bluetooth.",
      "It works with games and emulators that accept a standard Bluetooth controller. Some PC games only accept Xbox controllers; Steam Input can usually bridge that.",
      "Apple TV does not support BeamPad's gamepad. Touch buttons have no physical feedback, so fast competitive games are better with a real controller."
    ],
    references: [
      { label: "Google TV Help: Connect Bluetooth devices to Google TV", url: "https://support.google.com/googletv/answer/10049908?hl=en" },
      { label: "Microsoft Support: Pair a Bluetooth device in Windows", url: "https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242" }
    ],
    sections: [
      { heading: "How a phone becomes a controller", paragraphs: [
        "Game controllers, keyboards and mice all use Bluetooth's input (HID) profile. Android lets an app present the phone as one of those devices, so the TV or computer sees an ordinary gamepad rather than a phone. Nothing is installed on the TV or PC, and the phone and the device do not need to share a Wi-Fi network.",
        "BeamPad's gamepad is part of BeamPad Pro. It has two analog sticks, a D-pad, A, B, X and Y, two bumpers, analog triggers and clickable sticks, plus a full-screen layout, tilt control, and button labels as letters or shapes. The free version covers the keyboard, trackpad and TV remote; you can watch an ad for 24 hours of Pro to try the gamepad first."
      ]},
      { heading: "Pair the phone with Android TV or Google TV", steps: [
        "Open BeamPad on your phone, turn on Bluetooth and choose the gamepad.",
        "On Google TV, open your profile picture › Settings › Remote & Accessories › Pair remote or accessory. On Android TV, open Settings › Remotes & Accessories › Add accessory.",
        "Select your phone when it appears and confirm the pairing on both screens.",
        "Open a game that supports controllers and press a button to check it responds."
      ]},
      { heading: "Pair the phone with a Windows PC", steps: [
        "On Windows 11, open Settings › Bluetooth & devices › Add device › Bluetooth.",
        "Select your phone from the list and confirm the pairing.",
        "To check every button and stick, search the Start menu for “Set up USB game controllers” (joy.cpl), select the controller and open Properties.",
        "In Steam, open Settings › Controller to see the gamepad and remap it if a game needs it."
      ], note: "Many PC games are built for Xbox controllers and ignore other gamepads. If a game does not respond, launch it from Steam with Steam Input turned on for that game, which translates a standard controller into one the game understands." },
      { heading: "What it is good for, and what it is not", bullets: [
        "Good: casual and party games, retro emulators, couch co-op when you are a controller short, and menus in games that need a gamepad.",
        "Good: Android TV games that are awkward with the TV remote's D-pad.",
        "Less good: fast competitive shooters and fighting games. A touchscreen has no physical buttons to feel, so precise timing is harder than on a real controller.",
        "Not supported: Apple TV accepts BeamPad's keyboard but not its gamepad. Roku does not accept Bluetooth input devices at all."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Is the gamepad free? It is part of BeamPad Pro, on a monthly, yearly or lifetime plan through Google Play. Watching an ad unlocks 24 hours of Pro to try it.",
        "Does it need Wi-Fi? No. The phone connects to the TV or PC over Bluetooth.",
        "Can two phones be two controllers? Each phone pairs as its own Bluetooth device, so a game that supports two Bluetooth controllers can see two phones. Whether a particular game allows it depends on the game.",
        "Does it work on Fire TV? Fire TV accepts Bluetooth game controllers on most models. BeamPad's listing names Android TV and PC for the gamepad, so test it on your Fire TV before relying on it.",
        "Is there input lag? Bluetooth adds a little delay, as it does for any wireless controller. It is fine for most games and noticeable mainly in fast competitive ones."
      ]}
    ]
  }
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

/** The guide's own 1200×630 share card (rendered by scripts/render-og.mjs --guides). */
export const guideImage = (guide: Guide) => ({
  src: `/images/og/guide-${guide.slug}.jpg`,
  width: 1200,
  height: 630,
  alt: `${guide.title} — a ${appBySlug(guide.app)?.shortName ?? "MEBS"} guide by Mohamed Bangura`,
});

/** Reading time from the words actually on the page, at ~220 words a minute. */
export const readingMinutes = (guide: Guide) => {
  const text = [
    guide.excerpt,
    ...(guide.keyPoints ?? []),
    ...guide.sections.flatMap((section) => [section.heading, ...(section.paragraphs ?? []), ...(section.steps ?? []), ...(section.bullets ?? []), section.note ?? ""]),
  ].join(" ");
  return Math.max(3, Math.round(text.split(/\s+/).length / 220));
};
