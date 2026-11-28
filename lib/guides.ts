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
  sections: GuideSection[];
  references?: { label: string; url: string }[];
};

/** Stable anchor for a section heading. */
export const sectionId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const guides: Guide[] = [
  {
    slug: "use-phone-as-keyboard-fire-tv-stick",
    title: "Can You Use Your Android Phone as a Keyboard for a Fire TV Stick?",
    description: "Find out whether a Fire TV Stick accepts Bluetooth keyboard input, how to check your exact model, and when BeamPad or Amazon's Fire TV mobile app is the right option.",
    excerpt: "A Fire TV Stick's Bluetooth capability does not automatically mean it accepts Bluetooth keyboards. Check the exact model before relying on a phone-based keyboard.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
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
    slug: "type-wifi-password-on-smart-tv",
    title: "How to Type a Wi-Fi Password on a Smart TV From Your Phone",
    description: "Enter a long Wi-Fi password on a compatible smart TV using your Android phone as a Bluetooth keyboard. Learn what you need, how pairing works and when a TV remote is still required.",
    excerpt: "Skip the TV's on-screen letter-by-letter keyboard. On a TV that accepts Bluetooth keyboard input, BeamPad lets you type the Wi-Fi password from your Android phone without a shared Wi-Fi connection.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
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
    slug: "use-android-phone-as-tv-keyboard",
    title: "How to use an Android phone as a keyboard for your TV",
    description: "Understand how Bluetooth keyboard input works on smart TVs, what your TV needs, and how to connect a phone-based keyboard such as BeamPad.",
    excerpt: "A practical guide to Bluetooth keyboard input on smart TVs, including the requirements to check before connecting your Android phone.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 5,
    app: "beampad",
    sections: [
      { heading: "The important requirement: Bluetooth keyboard support", paragraphs: [
        "A phone can act as a TV keyboard only when the phone can present itself as a Bluetooth Human Interface Device (HID) and the TV or streaming device accepts Bluetooth keyboard input. Bluetooth audio support alone does not establish keyboard compatibility.",
        "TV manufacturers implement input support differently. Check the TV manual or settings for Bluetooth keyboards, external input devices, or paired devices before relying on a phone-based keyboard. Compatibility can vary between models from the same manufacturer."
      ]},
      { heading: "What to check before you start", bullets: [
        "Your phone is an Android device with Bluetooth enabled.",
        "The TV or streaming device explicitly supports Bluetooth keyboard input.",
        "The TV's Bluetooth pairing screen is available and can accept a new input device.",
        "The TV is not restricted to pairing audio accessories only."
      ]},
      { heading: "Connect a phone keyboard", steps: [
        "Open the phone keyboard app and enable its Bluetooth connection or pairing mode.",
        "On the TV, open the Bluetooth device or accessory pairing screen.",
        "Look for the phone keyboard device in the TV's available-device list and select it.",
        "Complete any pairing confirmation shown by the TV or phone.",
        "Open a text field on the TV and check that typing and navigation input are received."
      ]},
      { heading: "If the TV does not find the phone", bullets: [
        "Confirm that the phone keyboard app is in its active pairing state, not merely open in the background.",
        "Check that the TV supports keyboards rather than only Bluetooth headphones or speakers.",
        "Remove an old pairing on both sides if the device is stuck in a previous connection state, then try pairing again.",
        "Restart Bluetooth on the phone and repeat the TV's pairing flow.",
        "Consult the TV manufacturer's instructions for the exact menu names and supported input devices."
      ]},
      { heading: "Does this require Wi-Fi or a TV app?", paragraphs: [
        "A Bluetooth HID keyboard connection does not require the phone and TV to share a Wi-Fi network. A phone-side keyboard such as BeamPad runs on the Android phone; a compatible TV receives standard keyboard and pointer input over Bluetooth and does not need a companion app installed.",
        "This does not mean every smart TV is compatible. The decisive requirement is support for Bluetooth keyboard input on the particular TV or streaming device."
      ]}
    ]
  },
  {
    slug: "compress-pdf-on-android",
    title: "How to compress a PDF on Android",
    description: "A practical walkthrough of reducing PDF file size on an Android phone, checking the result, and understanding when a file tool processes locally or in the cloud.",
    excerpt: "Reduce a PDF's size on your phone and understand the difference between on-device processing and cloud conversion.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "morpho",
    sections: [
      { heading: "Start with the file you need to send", paragraphs: [
        "Find the PDF in your Android file picker and check its current size. If the document contains scanned pages or large images, those images may account for much of the file size. A text-only PDF can behave differently from a scan."
      ]},
      { heading: "Compress the document", steps: [
        "Open the PDF in a trusted file utility on your Android device.",
        "Choose the PDF compression tool and select the document.",
        "Choose an available compression setting that preserves the legibility required for the document.",
        "Run the operation and save the compressed copy as a new file so the original remains available.",
        "Open the result and inspect every page before sharing it."
      ]},
      { heading: "Check the output before sending", bullets: [
        "Compare the original and compressed file sizes.",
        "Zoom in on small text, signatures, stamps and tables.",
        "Check that page order, orientation and page count have not changed.",
        "Keep the original if the compressed copy is too blurry or incomplete."
      ]},
      { heading: "Local processing and cloud processing are different", paragraphs: [
        "A tool that processes a file on the device does not need to upload that file for the operation. Cloud conversion is different: the selected file is sent to a remote service for processing and requires an internet connection.",
        "Morpho provides on-device tools as well as cloud conversion and AI features. Its on-device tools work offline; cloud conversions and AI features require connectivity. Check the selected tool's processing method before choosing it for sensitive documents."
      ]}
    ]
  },
  {
    slug: "play-audio-video-files-offline-android",
    title: "How to play music and videos offline on Android",
    description: "Learn how local media playback differs from streaming, where Android media files come from, and what to check when a player cannot find a file.",
    excerpt: "Play audio and video already stored on your Android device without depending on a streaming catalogue or network connection.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "via",
    sections: [
      { heading: "Local playback is not streaming", paragraphs: [
        "An offline media player plays files that are already available on the phone or an accessible storage location. It does not provide a catalogue of songs or fetch tracks from a streaming service. The media must be downloaded, transferred or otherwise stored on the device first."
      ]},
      { heading: "Find and play a local file", steps: [
        "Make sure the audio or video file is stored on the phone or an accessible storage location.",
        "Open a media player and grant the media access permission it needs to list your files.",
        "Browse the available folders or library and select the file.",
        "Use the playback controls to pause, seek, adjust volume or change playback speed where supported."
      ]},
      { heading: "When a file does not appear", bullets: [
        "Confirm that the file is actually stored on the device and is not only a cloud placeholder.",
        "Check that the player has the required media permission.",
        "Verify that the file is not in a folder excluded from media scanning.",
        "Try opening the file from the Android file manager to check whether the format is readable.",
        "Check available device storage if downloads or copied files are incomplete."
      ]},
      { heading: "Keep playback available offline", paragraphs: [
        "Once a supported file is stored locally, playback itself does not need a network connection. Some free apps may still use the internet for advertising, licensing checks or optional online features; this is separate from the media playback path.",
        "Via is a local audio and video player for media already on your Android device. It is not a streaming music catalogue. Playback does not require a network connection."
      ]}
    ]
  }
  ,
  {
    slug: "merge-pdf-files-on-android",
    title: "How to merge PDF files on Android without uploading them",
    description: "Combine PDF documents on an Android phone, preserve the originals, and check the merged file before sharing it.",
    excerpt: "A practical workflow for combining PDF documents on Android while keeping local files on your device.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "morpho",
    sections: [
      { heading: "When merging PDFs makes sense", paragraphs: [
        "Merging is useful when related pages are spread across separate files: for example, an application form, supporting documents and receipts. Check that you are allowed to combine and share each document before creating a single file.",
        "Keep the original PDFs. A merged copy is easier to send, while the source files let you correct the order or create a different version later."
      ]},
      { heading: "Merge the documents on your phone", steps: [
        "Save each PDF to a location you can access from the Android file picker.",
        "Open a PDF utility that provides an on-device merge operation, then choose the merge tool.",
        "Select the source PDFs and arrange them in the order the recipient should read them.",
        "Start the merge and save the result as a new PDF with a clear filename.",
        "Open the merged file before sharing it."
      ]},
      { heading: "Check the merged PDF", bullets: [
        "Confirm that every expected source document is present.",
        "Check page order, page orientation and the total page count.",
        "Open pages containing signatures, stamps, tables or small print and confirm they remain legible.",
        "Make sure the output filename does not overwrite an original document."
      ]},
      { heading: "Can you merge PDFs offline?", paragraphs: [
        "Yes, when the selected tool performs the operation locally on the phone. Morpho's on-device file tools work offline; cloud conversions and AI features require an internet connection. Choose an on-device operation when the document should not be sent to a remote conversion service.",
        "The distinction matters: not every feature in a file utility necessarily uses the same processing path. Check that the operation you selected is an on-device tool before working with sensitive files."
      ]}
    ]
  },
  {
    slug: "resize-multiple-photos-on-android",
    title: "How to resize multiple photos on Android",
    description: "Reduce image dimensions on an Android phone, keep the originals, and check the resized files before uploading or sharing them.",
    excerpt: "A reliable way to prepare a batch of Android photos for forms, websites and messaging without losing the original images.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "morpho",
    sections: [
      { heading: "Resize dimensions, not just file size", paragraphs: [
        "Image dimensions and file size are related but different. Resizing changes the pixel width and height; compression changes how image data is encoded. If a website specifies a maximum width or height, resizing is the relevant first step.",
        "Start by checking the site's upload requirements. Do not reduce an image more than necessary, especially when it contains text, a document, a product detail or other information that must remain readable."
      ]},
      { heading: "Prepare a batch of photos", steps: [
        "Keep an untouched copy of the original photos.",
        "Open a trusted Android image utility and choose its image resize tool.",
        "Select the photos you need to prepare.",
        "Enter dimensions that meet the destination's requirements, preserving the aspect ratio when possible.",
        "Run the resize operation and save the results separately from the originals."
      ]},
      { heading: "Inspect the results", bullets: [
        "Open each resized image and confirm the subject has not been cropped unexpectedly.",
        "Check that text, edges and fine details remain clear at the intended display size.",
        "Confirm that the output dimensions meet the upload limit.",
        "Compare file sizes if the destination also has a file-size limit."
      ]},
      { heading: "Keep processing on the device", paragraphs: [
        "Morpho includes on-device image tools, including batch photo resizing. Its on-device tools work offline. Cloud conversions and AI features are separate and require an internet connection.",
        "For private images, choose the local tool rather than assuming every conversion feature in an app is performed on the phone."
      ]}
    ]
  },
  {
    slug: "read-saved-web-pages-offline-android",
    title: "How to read saved web pages offline on Android",
    description: "Save useful web content before you lose connectivity, find it later, and understand what offline page saving can and cannot preserve.",
    excerpt: "Save pages while online so you can return to the readable content when a connection is unavailable.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "search",
    sections: [
      { heading: "Save the page while you are online", paragraphs: [
        "Offline reading starts before you disconnect. Open the page while you have a working connection and use the browser's save-for-offline feature. Wait for the save operation to finish before leaving the page.",
        "A saved page is a local copy for reading, not a live connection to the website. Content that changes later will not automatically update in the saved copy."
      ]},
      { heading: "Open saved pages without a connection", steps: [
        "Open the browser on your Android phone.",
        "Go to its saved or offline pages area.",
        "Choose the page you saved earlier.",
        "Read the stored content. If a link points to a page that was not saved, opening it may still require internet access."
      ]},
      { heading: "What offline copies may not include", bullets: [
        "A saved page may not behave like the original live website.",
        "Interactive forms, sign-in sessions, video streams and content loaded later may not be available offline.",
        "Links to other pages do not guarantee those destination pages have also been saved.",
        "A page saved before an update may contain older information."
      ]},
      { heading: "Using Search for offline reading", paragraphs: [
        "Search includes readable offline pages for content you have saved. Browsing new websites still requires an internet connection; the offline feature is for returning to stored pages, not browsing the entire web without connectivity.",
        "Saved pages, history, bookmarks and settings are stored on the device. Search does not require a MEBS account or a sync service."
      ]}
    ]
  },
  {
    slug: "use-a-sleep-timer-for-audiobooks-on-android",
    title: "How to use a sleep timer for audiobooks on Android",
    description: "Use a playback sleep timer for long listening sessions, avoid leaving audio running all night, and resume where you stopped.",
    excerpt: "A practical guide to timed playback for audiobooks, podcasts and other long-form audio stored on your phone.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 4,
    app: "via",
    sections: [
      { heading: "Why use a playback sleep timer?", paragraphs: [
        "A sleep timer stops playback after a chosen period. It is useful when listening in bed, during a rest break or while following a long recording, because audio does not need to continue after you have stopped listening.",
        "A timer controls playback in the player. It does not delete the audio file or change the original recording."
      ]},
      { heading: "Set up a timed listening session", steps: [
        "Make sure the audiobook, podcast or other audio file is available on your Android device.",
        "Open it in a media player that includes a sleep timer.",
        "Choose a timer duration that suits the listening session.",
        "Start playback and confirm that the timer is active.",
        "When playback stops, reopen the item later and use the player's resume position if available."
      ]},
      { heading: "Make long listening sessions easier", bullets: [
        "Use a comfortable playback speed and avoid changing it so much that you lose track of the narration.",
        "Keep the device charged for long sessions.",
        "If the file is stored on removable or external storage, make sure that storage remains available.",
        "Check that the player has retained the correct resume position before continuing."
      ]},
      { heading: "Sleep timer and resume playback in Via", paragraphs: [
        "Via is a local audio and video player for files already available on your Android device. It includes a sleep timer and remembers playback position and playback speed for long listening sessions.",
        "Via does not provide an audiobook or music catalogue. The audio file must already be stored on the phone or another accessible storage location. Playback of local files does not require a network connection."
      ]}
    ]
  }
  ,
  {
    slug: "use-phone-as-keyboard-mouse-android-tv",
    title: "How to Use Your Android Phone as a Keyboard and Mouse for Android TV or Google TV",
    description: "Pair a phone-based Bluetooth keyboard and trackpad with a compatible Android TV or Google TV device, understand the setup steps, and check keyboard and pointer support before relying on it.",
    excerpt: "Use your phone for text entry and pointer control on a compatible Android TV or Google TV device. The exact Bluetooth input support and pointer behaviour depend on the TV or streaming device.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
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
    description: "Check whether your Samsung TV supports Bluetooth keyboards, find its input-device settings, pair a keyboard or BeamPad, and troubleshoot connection problems by model.",
    excerpt: "Samsung TV menus and Bluetooth input support vary by model and year. Check your exact TV before relying on a Bluetooth keyboard or phone-based input.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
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
    description: "Learn when a phone can replace a lost smart TV remote, how Google TV, Samsung and LG remote apps connect, and what to do when the TV is offline.",
    excerpt: "A phone can control many smart TVs, but the right method depends on the TV brand, network setup and whether the TV is already connected. A Bluetooth keyboard is not a universal TV remote.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 7,
    app: "beampad",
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
      { heading: "What if the TV is not connected to Wi-Fi?", paragraphs: [
        "This is the main limitation of network-based remote apps. If the TV is disconnected from Wi-Fi, has been reset, has moved to a new router, or needs a network password entered before it can connect, the phone app may not discover or control it. The phone cannot normally configure the TV's network simply by being connected to the router itself.",
        "Use the TV's physical buttons for any basic controls they provide, borrow or replace a compatible remote, or use a wired USB keyboard or other input device only if the TV supports it and you can access the required setup screens. A USB keyboard may help with text entry but is not a guaranteed substitute for all remote functions.",
        "Some Android phones include an infrared (IR) transmitter. If yours does, a reputable IR remote app may control compatible TV models without Wi-Fi, but the phone must physically have IR hardware and the app must support the TV's IR command set. Most phones do not include an IR transmitter; installing an app cannot add one.",
        "A phone hotspot is not an automatic fix. A TV that is not yet configured for that hotspot still needs a way to select the network and enter its password. A hotspot can help only when the TV can already join it or can be configured through another working control method."
      ]},
      { heading: "Where BeamPad fits — and where it does not", paragraphs: [
        "BeamPad is a Bluetooth keyboard and trackpad for compatible receiving devices. It is not an infrared remote and it does not discover or control every smart TV over Wi-Fi. It cannot universally replace a lost remote, power on an unsupported TV, change the TV's network settings or approve an on-screen pairing prompt before a Bluetooth connection exists.",
        "If your TV already supports Bluetooth keyboard input and you can open its Bluetooth pairing settings, BeamPad may provide a convenient way to type from your Android phone after pairing. Keyboard input and trackpad pointer support are separate capabilities, and both depend on the TV model and interface.",
        "For full TV navigation, use the TV manufacturer's supported remote app where available. Consider BeamPad for keyboard input only when the TV's own documentation confirms compatible Bluetooth keyboard support."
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
        "Can a phone remote app work if the TV is not connected to Wi-Fi? Usually not when the app relies on the local network. An IR-equipped phone with a compatible IR app is a separate possibility.",
        "Can BeamPad replace my lost TV remote? No. BeamPad provides Bluetooth keyboard and trackpad input only on compatible devices; it is not a universal TV remote.",
        "Can I use my phone hotspot to connect a TV that has no remote? Only if you have another way to select the hotspot and enter its password on the TV, or the TV can already connect automatically.",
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
    description: "Use an Android phone as a Bluetooth keyboard and trackpad for a compatible laptop or computer connected to a projector. Learn the pairing steps, slide controls and limitations.",
    excerpt: "When a laptop is connected to a projector, a Bluetooth keyboard can send presentation navigation keys and a mouse can control the pointer. BeamPad provides both from an Android phone, provided the computer supports Bluetooth keyboard and mouse input.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 6,
    app: "beampad",
    references: [
      { label: "Microsoft Support: Connect a Bluetooth device in Windows", url: "https://support.microsoft.com/en-us/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242" },
      { label: "Apple Support: Connect a Bluetooth device with your Mac", url: "https://support.apple.com/guide/mac-help/connect-a-bluetooth-device-blth1004/mac" },
      { label: "Google Slides keyboard shortcuts", url: "https://support.google.com/docs/answer/1696717?hl=en" }
    ],
    sections: [
      { heading: "What this setup does", paragraphs: [
        "If your laptop is connected to a projector or external display, you can use a Bluetooth keyboard to navigate slides and a mouse to move the pointer without standing beside the laptop. BeamPad turns an Android phone into a Bluetooth keyboard and trackpad, so the computer receives standard input from the phone.",
        "This is not a dedicated presentation-control protocol or a replacement for every presentation remote feature. It sends keyboard and pointer input. The presentation application decides which keys advance or reverse slides, and pointer behaviour depends on the computer and application."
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
        "Use the trackpad to move the computer's pointer where the presentation application permits it. Pointer movement is useful for selecting on-screen controls or pointing at content, but it is not the same as a laser pointer and may not be visible in every full-screen presentation mode."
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
        "BeamPad is an Android Bluetooth keyboard and trackpad, not a universal remote, a Wi-Fi presentation app or a dedicated slide-deck integration. Test the complete setup before relying on it for a live event."
      ]},
      { heading: "Frequently asked questions", bullets: [
        "Do the phone and laptop need to be on the same Wi-Fi network? No. The keyboard and trackpad connection uses Bluetooth; it does not require a shared Wi-Fi network.",
        "Does the projector need Bluetooth? Not when it is simply displaying the laptop's output. The laptop receives BeamPad input and sends the picture to the projector.",
        "Can I use the phone as a laser pointer? BeamPad provides trackpad pointer input, not a dedicated laser-pointer feature. Pointer visibility depends on the presentation software.",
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
        "Some TVs require their own remote to enter the pairing menu. Bluetooth does not bypass that initial navigation requirement. BeamPad is a keyboard and trackpad, not a universal TV remote."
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
  }
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

/** The image that represents a guide: its first figure, or the app's hero shot. */
export const guideImage = (guide: Guide) => {
  const figure = guide.figures?.[0];
  if (figure) return figure;
  const hero = appBySlug(guide.app)?.heroShot;
  if (hero) return hero;
  return { src: "/images/og/mebs.png", width: 1200, height: 630, alt: guide.title };
};
