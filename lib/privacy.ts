import type { App } from "./apps";
import { site } from "./site";

/**
 * Per-app privacy policies, generated from each app's declared data practices
 * in lib/apps.ts. Nothing here is boilerplate about "we may collect" — a
 * section only appears when the app actually does the thing.
 *
 * Written to meet Google Play's User Data policy: it names the developer as
 * shown on Google Play, gives a privacy contact, describes what is accessed,
 * collected, used and shared, how it is protected, and how long it is kept.
 *
 * Update EFFECTIVE_DATE whenever the substance changes, not on copy edits.
 */
export const EFFECTIVE_DATE = "28 November 2026";

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: { term?: string; text: string }[];
};

type ThirdParty = {
  name: string;
  receives: string;
  href: string;
};

function thirdParties(app: App): ThirdParty[] {
  const out: ThirdParty[] = [];
  if (app.data.ads) {
    out.push({
      name: "Google AdMob",
      receives:
        "your device's advertising ID, general device and app information, and an approximate location derived from your IP address, in order to select, show and measure ads and to prevent ad fraud",
      href: "https://policies.google.com/technologies/ads",
    });
  }
  if (app.data.billing) {
    out.push({
      name: "Google Play Billing",
      receives:
        "your purchase or subscription. Google processes the payment and returns a purchase token to the app; your card and payment details are never handled by, or visible to, the app or MEBS",
      href: "https://policies.google.com/privacy",
    });
  }
  if (app.data.cloudProcessing) {
    out.push({
      name: "Cloudflare Workers",
      receives:
        "the request in transit. The worker forwards it and keeps no copy of the file and no request log",
      href: "https://www.cloudflare.com/privacypolicy/",
    });
    out.push({
      name: "CloudConvert",
      receives:
        "the file you chose to convert, for as long as it takes to convert it. CloudConvert deletes uploaded and converted files automatically under its own retention policy",
      href: "https://cloudconvert.com/privacy",
    });
  }
  if (app.data.aiProcessing) {
    out.push({
      name: "Groq",
      receives: "the text you submit to an AI tool, in order to return a result",
      href: "https://groq.com/privacy-policy/",
    });
  }
  if (app.slug === "search") {
    out.push({
      name: "Google Safe Browsing (through Android System WebView)",
      receives:
        "shortened, hashed fragments of web addresses, used to check pages and downloads against lists of known phishing and malware sites",
      href: "https://policies.google.com/privacy",
    });
  }
  return out;
}

function whatIsHandled(app: App): PolicySection {
  const paragraphs: string[] = [];
  const bullets: { term?: string; text: string }[] = [];

  if (app.slug === "morpho") {
    paragraphs.push(
      "118 of Morpho's 133 tools run entirely on your device. When you compress, merge, split or sign a PDF, scan a document, resize or convert an image, strip metadata or extract text with an offline tool, the file is read, processed and saved on the phone. It is not uploaded, and those tools work with no connection at all.",
      "The other 15 tools need a server, and each one says so before you pick a file. Only the file or text you submit to one of those tools leaves the device, and only for as long as it takes to process it.",
    );
    bullets.push(
      { term: "Files you choose", text: "opened through Android's file or photo picker, so Morpho can read only the files you select, and saved where you choose." },
      { term: "Camera and microphone", text: "used only while you scan a document or record a voice note. Scans and recordings are saved on your device." },
      { term: "Files you send to an online tool", text: "sent over an encrypted (HTTPS) connection to a Cloudflare Worker, which passes them to the processing provider and returns the result. The worker stores no copy of the file and keeps no request log. CloudConvert deletes files automatically under its own retention policy." },
      { term: "Text you submit to an AI tool", text: "sent over an encrypted connection to Groq to produce the result, which is returned to you. It is not stored by MEBS." },
    );
  } else if (app.slug === "search") {
    paragraphs.push(
      "Search is a web browser, so almost everything it handles is between you and the sites you visit. Your browsing history, bookmarks, open tabs, offline pages, downloads and settings are stored in the app's own storage on your device. There is no account, no sync and no MEBS server in the middle — none of it is sent to MEBS.",
      "In Night Owl private browsing, no history, cookies or form data are saved, and private tabs can be locked with your fingerprint, face or PIN. Ads are never shown in private browsing.",
    );
    bullets.push(
      { term: "What you type in the address bar", text: "sent to the search engine you have selected (for example Google, Bing or DuckDuckGo), which handles it under its own privacy policy. Suggestions from your bookmarks, history and open tabs are matched on the device." },
      { term: "Sites you visit", text: "loaded by Android System WebView directly from those sites. Cookies and site data they set are stored on your device and can be cleared by type, or for the last 15 minutes, from the app's settings." },
      { term: "Camera, microphone and location", text: "the camera is used when you scan a QR code or barcode. A website can use your camera, microphone or location only if you allow it for that site; what it then receives is governed by that website's own policy." },
      { term: "Downloads and offline pages", text: "saved to your device. Search checks downloads against Safe Browsing lists to warn you about risky files." },
    );
  } else if (app.slug === "via") {
    paragraphs.push(
      "Via plays media that is already on your device. With your permission it reads the music, audio and video files on the phone in order to list and play them. Your library, playlists, favourites, playback positions, speed settings, play history and the titles or artwork you edit are stored on the device and are never uploaded to MEBS.",
      "Playback itself needs no connection. Online artwork and lyric lookups are switched off until you turn them on.",
    );
    bullets.push(
      { term: "Online artwork and lyric lookups (optional)", text: "if you enable them, Via sends the track's title, artist and album to an online lookup service to find matching cover art or lyrics. No audio file is uploaded. You can turn lookups off again in Settings." },
      { term: "Via Share", text: "when you cast to a DLNA TV, receiver or speaker, the media is streamed from your phone to that device over your local Wi-Fi network. It does not pass through a MEBS server." },
    );
  } else if (app.slug === "beampad") {
    paragraphs.push(
      "BeamPad registers your phone with Android as a Bluetooth input device — a keyboard, mouse, remote and, in Pro, a gamepad — and sends your keystrokes, pointer movements and button presses to the TV, computer or other device you pair with, over Bluetooth. They go to the paired device and nowhere else: they are not recorded, stored or transmitted anywhere by the app.",
      "Paired devices, device profiles and app settings are stored on your phone. There is no account and no MEBS server.",
    );
    bullets.push(
      { term: "Saved text snippets", text: "stored only on your phone, encrypted with a key held in the phone's secure hardware (Android Keystore), and excluded from cloud backups. Snippets you mark as protected require your biometrics or PIN before they can be sent." },
      { term: "Ads and what you type", text: "the ads in the free version have no access to the text you type or to your saved snippets." },
    );
  }

  if (app.data.ads) {
    bullets.push({
      term: "Advertising",
      text: `${app.shortName}'s free version shows ads through Google AdMob, which uses your device's advertising ID.${
        app.slug === "beampad" ? " You can choose to watch a rewarded ad to unlock 24 hours of Pro features." : ""
      } In the EEA, the UK and Switzerland you are asked for consent before personalised ads are shown, and you can change that choice later in the app's settings.`,
    });
  }

  if (app.data.billing) {
    bullets.push({
      term: "Purchases",
      text: "handled by Google Play. The app receives a purchase token confirming what you bought and uses it to unlock the paid features on your Google account. It never sees your payment details.",
    });
  }

  return {
    heading: `What ${app.shortName} handles`,
    paragraphs,
    bullets: bullets.length ? bullets : undefined,
  };
}

export function buildPolicy(app: App): PolicySection[] {
  const parties = thirdParties(app);
  const sections: PolicySection[] = [];

  sections.push({
    heading: "The short version",
    paragraphs: [
      app.data.onDeviceOnly
        ? `${app.shortName} has no accounts, no analytics, no advertising and no server. Nothing you do in it leaves your device. There is no data for us to hold, sell or lose.`
        : `${app.shortName} has no user accounts and no analytics or crash-reporting SDK of any kind. MEBS operates no server that stores your data and holds no record of you. The sections below set out exactly what leaves your device, when, and to whom.`,
    ],
  });

  sections.push({
    heading: "Who is responsible",
    paragraphs: [
      `${app.name} for Android is published on Google Play by ${site.playDeveloper}, the developer name of ${site.legalName} (“MEBS”, “we”, “us”) of ${site.location}. MEBS is the data controller for ${app.shortName}.`,
      `Privacy contact: ${site.email}. You can write to us about anything on this page, including requests to exercise your rights.`,
    ],
  });

  sections.push(whatIsHandled(app));

  if (app.permissions.length) {
    sections.push({
      heading: "Permissions the app asks for",
      paragraphs: [
        "Android asks for your permission before an app can use these. You can refuse or withdraw any of them in Android's settings; features that depend on them will stop working, but the rest of the app will not.",
      ],
      bullets: app.permissions.map((permission) => ({ term: permission.name, text: permission.reason })),
    });
  }

  sections.push({
    heading: "What we do not do",
    bullets: [
      { text: "We do not operate user accounts and hold no profile of you." },
      { text: "We use no analytics SDK and no crash-reporting SDK. We do not track how you use the app." },
      { text: "We do not sell your personal information, and we do not share it for cross-context behavioural advertising beyond the advertising ID described above." },
      { text: "We do not access your contacts, call logs or messages, and we do not collect your precise location." },
      { text: "We do not use the camera or microphone except when you start a feature that needs them." },
      ...(app.data.cloudProcessing ? [] : [{ text: "We operate no server that receives anything from this app." }]),
    ],
  });

  if (parties.length) {
    sections.push({
      heading: "Who else is involved",
      paragraphs: [
        "These are the only third parties that receive anything, and only for the purposes described. Each handles it under its own privacy policy, linked below.",
      ],
      bullets: parties.map((p) => ({
        term: p.name,
        text: `${p.receives}. See ${p.name.split(" (")[0]}'s privacy policy at ${p.href}.`,
      })),
    });
  }

  sections.push({
    heading: "How your data is protected",
    bullets: [
      { text: "Everything the app stores is kept in its private storage on your device, which Android isolates from other apps." },
      { text: "Anything that does leave the device is sent over encrypted connections (HTTPS/TLS)." },
      ...(app.slug === "beampad"
        ? [{ text: "Saved snippets are encrypted with a hardware-backed key and excluded from cloud backups; protected snippets need your biometrics or PIN." }]
        : []),
      ...(app.slug === "search"
        ? [{ text: "Private tabs can be locked with your fingerprint, face or PIN and are hidden from screenshots and the recent-apps screen." }]
        : []),
      { text: "Because MEBS holds no copy of your data, there is no MEBS database that could be breached." },
    ],
  });

  sections.push({
    heading: "How long anything is kept, and how to delete it",
    paragraphs: [
      app.data.cloudProcessing
        ? "MEBS keeps nothing. Files sent to an online tool exist only for the processing: our worker keeps no copy, and CloudConvert deletes files automatically under its retention policy."
        : "MEBS keeps nothing, because nothing is sent to us.",
      `Data on your device stays there until you delete it. You can clear it in the app, clear the app's storage in Android's settings, or uninstall ${app.shortName}, which removes all of it.${
        app.data.ads ? " To reset or delete your advertising ID, use Android's Settings › Privacy › Ads." : ""
      }`,
    ],
  });

  sections.push({
    heading: "Your rights",
    paragraphs: [
      "If you are in the UK, the EU or another jurisdiction with equivalent law, you have the right to access the personal data held about you, to have it corrected or erased, to restrict or object to its processing, to receive it in a portable form, and to withdraw consent at any time. You also have the right to complain to your data protection authority.",
      "If you live in California or another US state with a consumer privacy law, you have the right to know what personal information is collected and why, to have it deleted or corrected, to opt out of its sale or sharing for cross-context behavioural advertising, and not to be discriminated against for exercising these rights. We do not sell personal information.",
      `Because we operate no accounts and keep no records, we hold nothing to produce, correct or delete — everything ${app.shortName} stores is on your device. Rights over data held by the third parties named above are exercised with them directly. If you are unsure, write to ${site.email} and we will help.`,
    ],
  });

  sections.push({
    heading: "Legal bases (UK and EU users)",
    bullets: [
      {
        term: "Performing the service you asked for",
        text: "Article 6(1)(b) GDPR. Running the tool, connecting the device, loading the page or playing the file you chose is the service you installed the app for.",
      },
      ...(app.data.ads
        ? [{ term: "Your consent", text: "Article 6(1)(a). Personalised advertising runs only where you have given consent. You can withdraw it at any time in the app's settings, with no effect on the app's features." }]
        : []),
      ...(app.data.billing
        ? [{ term: "Performing a contract", text: "Article 6(1)(b). Verifying a purchase is necessary to give you what you paid for." }]
        : []),
    ],
  });

  sections.push({
    heading: "International transfers",
    paragraphs: [
      app.data.onDeviceOnly
        ? "None. No data leaves your device, so no international transfer takes place."
        : "MEBS operates from Sierra Leone. The third parties named above are international services and process data outside your country, including in the United States and the European Union. Each maintains its own transfer safeguards, described in its privacy policy.",
    ],
  });

  sections.push({
    heading: "Children",
    paragraphs: [
      `${app.shortName} is a general-audience app. It is not directed to children, it is not enrolled in Google Play's Families programme, and we do not knowingly collect personal information from anyone under 13 (or under 16 where local law sets that age). If you believe a child has provided us with personal information, write to ${site.email} and we will act on it.`,
    ],
  });

  sections.push({
    heading: "Changes to this policy",
    paragraphs: [
      `If this policy changes in substance, the effective date at the top of this page changes with it, and where the change matters we will also mention it in the app or its Google Play listing. We will not quietly broaden what ${app.shortName} does with your data.`,
    ],
  });

  sections.push({
    heading: "Contact",
    paragraphs: [
      `Questions, requests or complaints about this policy: ${site.email}. ${site.legalName}, ${site.location}. We answer from Freetown (GMT), so allow for the time difference.`,
    ],
  });

  return sections;
}
