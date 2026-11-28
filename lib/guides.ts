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
  app: "beampad" | "morpho" | "via" | "search";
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
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
