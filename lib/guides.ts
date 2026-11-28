export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  app: "beampad" | "morpho" | "via";
  sections: GuideSection[];
};

export const guides: Guide[] = [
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
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
