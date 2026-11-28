import type { LegalDoc } from "./legal";
import type { PolicySection } from "./privacy";
import { site } from "./site";

/**
 * Terms of Service for the live apps. Each app shares the common structure
 * below and adds its own product rules and purchase terms.
 *
 * Purchase sections follow Google Play's Subscriptions policy: what is sold,
 * that prices are shown before purchase, how renewal works, how to cancel
 * (with a link to the Play subscription centre), what happens with free
 * trials, and where refunds are handled.
 */
const effective = "28 November 2026";
const operator = site.legalName;
const contact = site.email;
const SUBSCRIPTIONS_URL = "https://play.google.com/store/account/subscriptions";
const REFUNDS_URL = "https://support.google.com/googleplay/answer/2479637";

type Purchases = {
  /** What is sold, in one or two sentences. */
  offer: string;
  /** Whether a recurring subscription is (or may be) offered. */
  subscription: boolean;
  extra?: string[];
};

function purchaseSection(appName: string, purchases: Purchases): PolicySection {
  const paragraphs = [
    purchases.offer,
    `Purchases are made through Google Play and processed by Google, not by MEBS. The price, in your local currency, and what is included are shown in Google Play before you confirm. Taxes are applied by Google Play where required.`,
  ];
  const bullets: { term?: string; text: string }[] = [];
  if (purchases.subscription) {
    bullets.push(
      { term: "Automatic renewal", text: "a subscription renews automatically at the end of each billing period (for example monthly or yearly) and is charged to your Google Play payment method, at the price then in effect, until you cancel. Google Play tells you before a price increase takes effect." },
      { term: "How to cancel", text: `open Google Play, tap your profile picture, then Payments & subscriptions › Subscriptions, choose ${appName} and tap Cancel — or go to ${SUBSCRIPTIONS_URL}. Cancelling stops future renewals; you keep the paid features until the end of the period you have already paid for. Uninstalling the app does not cancel a subscription.` },
      { term: "Free trials and introductory prices", text: "if one is offered, its length, the price you will pay afterwards and what it includes are shown before you start. Unless you cancel before the trial ends, the subscription starts and you are charged automatically at the end of the trial." },
    );
  }
  bullets.push(
    { term: "Refunds", text: `refunds are handled by Google Play under its refund policies (${REFUNDS_URL}). You can also write to ${contact} and we will help where we can. Nothing in these Terms limits refund or cancellation rights you have under the law where you live.` },
    { term: "Restoring purchases", text: "purchases are linked to the Google account used to buy them. Sign in to Google Play with the same account on a new device and the app restores them." },
  );
  for (const text of purchases.extra ?? []) bullets.push({ text });
  return { heading: "Purchases, subscriptions and cancellation", paragraphs, bullets };
}

function common(appName: string, playTitle: string, slug: string, productRules: PolicySection[], purchases: Purchases): LegalDoc {
  return {
    title: `${appName} Terms of Service`,
    lede: `The terms for using ${appName} for Android, published on Google Play by ${site.playDeveloper}.`,
    effective,
    sections: [
      {
        heading: "Summary",
        paragraphs: [
          `This summary is for convenience; the full terms below apply. You may use ${appName} for your own lawful purposes. Paid features are bought through Google Play, subscriptions renew until you cancel in Google Play, and refunds follow Google Play's policies. Use the app responsibly, respect other people's rights, and do not copy or misuse the app or the MEBS brand. Your legal rights as a consumer are not affected.`,
        ],
      },
      {
        heading: "Agreement and who we are",
        paragraphs: [
          `These Terms of Service (“Terms”) govern your use of ${playTitle} for Android (“${appName}” or “the app”). The app is provided by ${operator} (“MEBS”, “we”, “us”), an independent software studio in ${site.location}, which publishes on Google Play as ${site.playDeveloper}.`,
          "By installing, opening or using the app you agree to these Terms. If you do not agree, do not use the app. You must be able to enter into a binding agreement where you live; if you are under the age of majority, use the app only with the permission and involvement of a parent or legal guardian.",
        ],
      },
      {
        heading: "Your licence to use the app",
        paragraphs: [
          `We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use ${appName} on Android devices you own or control, for its intended purpose, subject to these Terms and to the Google Play Terms of Service. The app is licensed, not sold.`,
        ],
      },
      ...productRules,
      purchaseSection(appName, purchases),
      {
        heading: "Acceptable use",
        bullets: [
          { text: "Use the app only lawfully and in line with the rules that apply where you are." },
          { text: "Do not use the app to infringe anyone's rights, to access devices, systems or accounts without permission, or to harass, deceive or harm anyone." },
          { text: "Do not copy, modify, decompile, reverse engineer or redistribute the app, or create derivative or “modded” versions, except where the law expressly allows it." },
          { text: "Do not interfere with or attempt to bypass the app's security, licensing, purchase verification or advertising." },
          { text: "Do not use automated means to access the app or any service it relies on in a way that overloads or disrupts it." },
        ],
      },
      {
        heading: "Your data and privacy",
        paragraphs: [
          `How ${appName} handles data is explained in its privacy policy at ${site.url}/privacy/${slug}, which forms part of these Terms. You are responsible for the security of your device, its screen lock and anything you choose to store or send with the app.`,
        ],
      },
      {
        heading: "Third-party services and websites",
        paragraphs: [
          "The app is distributed through Google Play, and your use of Google Play, including purchases, is also governed by Google's terms. Where the app relies on another provider — for example Google AdMob for ads — that provider's own terms and privacy policy apply to the service it supplies. MEBS does not control third-party services, devices or websites and is not responsible for them.",
          "Google Play and the Google Play logo are trademarks of Google LLC. Other product and brand names mentioned in the app or on its store listing belong to their owners and are used only to describe compatibility; MEBS is not affiliated with or endorsed by them.",
        ],
      },
      {
        heading: "Intellectual property and brand assets",
        paragraphs: [
          `The app, including its code, design, text, graphics and the ${appName} name and icon, is owned by or licensed to MEBS and protected by copyright and trademark law. These Terms do not give you any right to use the MEBS name or logo, the app names or the app icons. Any use of MEBS brand assets is prohibited without our prior written permission, as described at ${site.url}/image-use.`,
          "If you send us feedback or suggestions, we may use them to improve our products without any obligation to you.",
        ],
      },
      {
        heading: "Availability, updates and changes to the app",
        paragraphs: [
          "We may update, change or remove features, or discontinue the app, where reasonably necessary — for example for security, legal, technical or commercial reasons. Some features depend on Android, your device's hardware, network access, Google Play or third-party services outside our control, so we cannot promise that every feature will be available on every device or will work without interruption.",
          "If we discontinue a paid feature you are subscribed to, you can cancel in Google Play and request a refund for the unused period. For a lifetime or one-time purchase, we will keep the purchased features working for as long as the app remains available on Google Play, and will not remove them from an existing installation without good reason.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          "To the extent the law allows, the app is provided “as is” and “as available”, without warranties beyond those that cannot lawfully be excluded. We do not warrant that the app will meet every requirement, be compatible with every device, or be uninterrupted or error-free. Keep your own copies of important files and information.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including liability for death or personal injury caused by negligence, or for fraud or fraudulent misrepresentation.",
          `Subject to that, MEBS is not liable for indirect or consequential loss, loss of profits, revenue or business opportunity, or loss or corruption of data arising from your use of the app, and our total liability to you in connection with ${appName} is limited to the amount you paid for it in the twelve months before the claim. If you are a consumer, this does not affect the remedies the law gives you.`,
        ],
      },
      {
        heading: "Suspension and termination",
        paragraphs: [
          "You can stop using the app and uninstall it at any time. We may suspend or end your access to all or part of the app if you seriously or repeatedly break these Terms, or where needed to deal with security risks or legal requirements. Sections that by their nature should continue — including intellectual property, disclaimer, limitation of liability and governing law — continue after use ends.",
        ],
      },
      {
        heading: "Changes to these Terms",
        paragraphs: [
          "We may update these Terms to reflect changes to the app, our business or the law. The effective date at the top shows the current version. If a change materially affects your rights, we will give reasonable notice in the app or on its Google Play listing before it takes effect. If you do not agree to the updated Terms, stop using the app and cancel any subscription; continuing to use it means you accept them, to the extent the law allows.",
        ],
      },
      {
        heading: "Governing law, disputes and consumer rights",
        paragraphs: [
          `Please contact us first at ${contact} — most problems can be solved quickly. These Terms are governed by the laws of Sierra Leone. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live, and you may bring proceedings in the courts that have jurisdiction under those laws, including in the EEA and the United Kingdom.`,
        ],
      },
      {
        heading: "General",
        paragraphs: [
          "If any part of these Terms is found unenforceable, the rest remains in effect. Not enforcing a term straight away is not a waiver of it. You may not transfer your rights under these Terms; we may transfer ours to a successor to the app, without reducing your rights. These Terms, together with the privacy policy, are the whole agreement between you and MEBS about the app.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`${operator} (${site.playDeveloper}), ${site.location}. Email: ${contact}.`],
      },
    ],
  };
}

const beampadRules: PolicySection[] = [
  {
    heading: "Using BeamPad and device compatibility",
    paragraphs: [
      "BeamPad uses Android's Bluetooth Human Interface Device (HID) profile to let your phone act as a keyboard, mouse, remote and, with Pro, a gamepad for a TV, computer or other receiving device. The receiving device must accept standard Bluetooth keyboard and mouse input; Bluetooth audio support alone is not enough.",
      "Compatibility depends on the receiving device's hardware, software and Bluetooth implementation, and can change with its updates. We describe known compatibility in good faith on the store listing and on this site, but we do not guarantee that BeamPad will work with any particular TV, streaming device, computer or phone. Check your device before buying a paid feature.",
      "BeamPad is an independent app. It is not affiliated with, endorsed by or sponsored by Google, Amazon, Samsung, LG, Sony, TCL, Hisense, Philips, NVIDIA, Apple, Roku or any other device maker named on its listing.",
    ],
  },
  {
    heading: "Your responsibilities with BeamPad",
    bullets: [
      { text: "Pair BeamPad only with devices you own or are allowed to control, and do not use it to access accounts, systems or devices without permission." },
      { text: "You are responsible for the text, commands and input you send. Check what you type into payment, password and settings screens before you confirm." },
      { text: "Saved snippets are encrypted on your phone, but you are responsible for what you store in them and for protecting your phone with a screen lock." },
    ],
  },
];

const morphoRules: PolicySection[] = [
  {
    heading: "Using Morpho and your files",
    paragraphs: [
      "Morpho provides document, image, audio and video tools. Most run on your device; some online tools send the file or text you choose to a processing service, as each tool states before you pick a file and as described in the Morpho privacy policy.",
      "You keep all rights in the files you use with Morpho. You give us only the limited permission needed to process the file you submit and return the result. You must have the rights and permissions needed to use, convert, edit, sign or share that material, and you are responsible for checking that results are accurate and complete before relying on them.",
      "Do not use Morpho to remove protection from documents you are not entitled to unlock, to forge signatures or documents, or to process material you are not authorised to handle.",
    ],
  },
  {
    heading: "AI tools",
    paragraphs: [
      "Morpho's AI writing tools generate text automatically. AI output can be inaccurate, incomplete or inappropriate. Review it before you use or share it, and do not rely on it for legal, medical, financial or other professional advice.",
      "You must not use the AI tools to create content that is unlawful, sexually explicit, exploitative of children, non-consensual, hateful, harassing, deceptive or intended to impersonate someone or facilitate fraud. You are responsible for how you use the output.",
      `If the AI tools produce something offensive or harmful, report it using the report option in the app where it is available, or email ${contact} with what you entered and what was produced. We use reports to improve our safeguards.`,
    ],
  },
];

const searchRules: PolicySection[] = [
  {
    heading: "Using Search and third-party websites",
    paragraphs: [
      "Search is a web browser. The websites, search results, news stories and videos you see are provided by their publishers, not by MEBS, and have their own terms, privacy practices and cookies. MEBS does not control, endorse or guarantee the accuracy, legality or safety of third-party content.",
      "The ad, tracker and pop-up blocker and the safety warnings reduce but cannot eliminate unwanted content, phishing or harmful downloads. Some websites may not work fully with blocking turned on; you can allow ads or pop-ups on sites you choose.",
    ],
  },
  {
    heading: "Downloads and installing files",
    bullets: [
      { text: "Download only content you have the right to download. Do not use the download manager or video downloader to infringe copyright or to break a website's terms." },
      { text: "Search can open downloaded files and install APK files. Only install apps from sources you trust; an app installed from a download is not reviewed by Google Play or MEBS." },
      { text: "Private browsing stops Search saving history, cookies and form data on your device. It does not hide your activity from the websites you visit, your network provider or your employer." },
    ],
  },
];

const viaRules: PolicySection[] = [
  {
    heading: "Using Via and media rights",
    paragraphs: [
      "Via plays audio and video files already on your device. It does not provide a music, video or podcast catalogue, a streaming service or any licence to third-party media. You are responsible for obtaining your media lawfully and for having the rights needed to play, cast or copy it.",
      "Playback depends on the file format, file integrity and what your device can decode; we do not guarantee that every file or codec is supported.",
      "Optional online artwork and lyric lookups return material from third-party sources, which may be inaccurate and remains the property of its owners; use it for your personal playback only. Via Share casts media to devices on your local network; make sure you are allowed to play the media on the device you cast to.",
    ],
  },
];

export const appTerms: Record<string, LegalDoc> = {
  beampad: common("BeamPad", "BeamPad: TV Keyboard & Mouse", "beampad", beampadRules, {
    offer:
      "BeamPad's keyboard, mouse and TV remote are free with ads. BeamPad Pro unlocks additional features — including the gamepad, PC keyboard shortcuts, presentation remote and an ad-free experience — and is offered as monthly and yearly subscriptions and as a one-time lifetime purchase.",
    subscription: true,
    extra: [
      "Lifetime purchase: a one-time payment that unlocks Pro for the Google account that bought it, for as long as BeamPad remains available on Google Play. It does not renew.",
      "Rewarded access: you can choose to watch an ad to unlock Pro features for 24 hours. This access is free, has no cash value, cannot be transferred and ends automatically.",
    ],
  }),
  morpho: common("Morpho", "Morpho: PDF Scan & Compress", "morpho", morphoRules, {
    offer:
      "Morpho's offline tools are free with ads. Morpho Plus removes ads and unlocks the internet-powered tools, including Office conversions, video compression, audio transcription and the AI writing tools, on the plan shown in Google Play before purchase.",
    subscription: true,
  }),
  search: common("Search", "Search: Private Web Browser", "search", searchRules, {
    offer:
      "Search is free and shows ads, never in private browsing. Supporters can turn ads off with an in-app purchase through Google Play, on the terms shown before purchase.",
    subscription: true,
  }),
  via: common("Via", "Via: Offline Music Player", "via", viaRules, {
    offer:
      "Via is free and shows one small banner in Settings, never during playback. A one-time in-app purchase through Google Play removes it. It does not renew.",
    subscription: false,
  }),
};
