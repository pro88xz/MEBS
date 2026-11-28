import type { LegalDoc } from "./legal";
import type { PolicySection } from "./privacy";
import { site } from "./site";

const effective = "28 November 2026";
const operator = site.legalName;
const contact = site.email;

function common(appName: string, productRules: PolicySection[]): LegalDoc {
  return {
    title: `${appName} Terms of Service`,
    lede: `Terms governing your use of ${appName}, published by ${operator}.`,
    effective,
    sections: [
      {
        heading: "Agreement and operator",
        paragraphs: [
          `These Terms of Service (“Terms”) govern your use of ${appName} for Android (“the app”). The app is provided by ${operator} (“MEBS”, “we”, “us”), an independent software studio based in ${site.location}. By installing, opening or using the app, you agree to these Terms. If you do not agree, do not use the app.`,
          `You must be legally able to agree to these Terms. If you are below the age of majority where you live, use the app only with the involvement and permission of a parent or legal guardian.`,
        ],
      },
      ...productRules,
      {
        heading: "Your responsibilities",
        bullets: [
          { text: "Use the app only for lawful purposes and in compliance with the laws that apply where you are." },
          { text: "Do not reverse engineer, decompile, interfere with, disrupt, or attempt to gain unauthorised access to the app or its underlying services, except to the extent that applicable law does not permit that restriction." },
          { text: "Do not use the app to infringe another person's rights, distribute unlawful material, or harm another person or system." },
          { text: "You are responsible for maintaining the security of your Android device and any files, credentials or content you choose to use with the app." },
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          `The app, including its software, design, branding and original materials, is owned by or licensed to ${operator} and is protected by applicable intellectual-property laws. We grant you a personal, limited, non-exclusive, non-transferable and revocable licence to install and use the app for its intended purpose, subject to these Terms and the Google Play terms that apply to your installation.`,
          "These Terms do not transfer ownership of the app or grant rights to MEBS trademarks or other branding. Third-party software and services remain subject to their respective licences and terms.",
        ],
      },
      {
        heading: "Availability, updates and changes",
        paragraphs: [
          "We may maintain, update, change or discontinue features when reasonably necessary for security, legal, technical or operational reasons. Some functions depend on Android, device hardware, network access, Google Play or third-party services outside our control.",
          "We do not promise that every feature will be available on every device or that the app will operate without interruption. We will not remove or limit any statutory consumer rights you have under applicable law.",
        ],
      },
      {
        heading: "Disclaimers and liability",
        paragraphs: [
          "To the extent permitted by applicable law, the app is provided without warranties beyond those that cannot lawfully be excluded. We do not warrant that the app will meet every individual requirement, be compatible with every device or remain uninterrupted or error-free.",
          "Nothing in these Terms excludes or limits liability where doing so would be unlawful, including liability for fraud, fraudulent misrepresentation, or death or personal injury caused by negligence. Where the law permits a limitation, MEBS is not liable for indirect or consequential loss, loss of profits, or loss of data arising from use of the app. This does not affect mandatory consumer remedies.",
        ],
      },
      {
        heading: "Suspension and termination",
        paragraphs: [
          "You may stop using the app and uninstall it at any time. We may suspend or discontinue access to all or part of the app where reasonably necessary to address misuse, security risks, legal requirements, or the retirement of a service. Provisions which by their nature should continue after use ends will survive, including intellectual-property, disclaimer, liability and governing-law provisions.",
        ],
      },
      {
        heading: "Third-party terms",
        paragraphs: [
          "The app is distributed through Google Play. Your use and installation are also subject to applicable Google Play terms. Where the app uses an external provider, that provider's own terms and privacy policy apply to the service it supplies. MEBS does not control third-party services or websites.",
        ],
      },
      {
        heading: "Changes to these Terms",
        paragraphs: [
          "We may revise these Terms to reflect changes to the app, our services or applicable law. The effective date at the top identifies the version currently published. If a change materially affects your rights or obligations, we will take reasonable steps to provide notice through the app or its Google Play listing where practicable. Continued use after revised Terms take effect means you accept them, to the extent permitted by law.",
        ],
      },
      {
        heading: "Governing law and consumer rights",
        paragraphs: [
          "These Terms are governed by the laws of Sierra Leone, without depriving you of mandatory consumer protections that apply in your country of residence. If you are a consumer in the EEA, United Kingdom or another jurisdiction with mandatory consumer-protection rules, those rules continue to apply where required. Nothing here removes your right to bring a claim before a court that has jurisdiction under mandatory law.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Questions about these Terms: ${contact}. MEBS is based in ${site.location}.`,
        ],
      },
    ],
  };
}

const morphoRules: PolicySection[] = [
  {
    heading: "Using Morpho and file processing",
    paragraphs: [
      "Morpho provides document and media utilities, including on-device tools and selected cloud conversion and AI features. You choose the files and operations you submit. You remain responsible for checking that the result is accurate, complete and suitable for your purpose before relying on it.",
      "On-device tools process supported files locally. When you choose a cloud conversion or AI feature, the selected file or text is transmitted to the service providers required to perform that operation. Do not submit confidential, sensitive or third-party material unless you are authorised to do so and accept the processing described in the Morpho Privacy Policy.",
      "You retain your rights in files you provide. You grant only the limited permission necessary to process the selected material and return the result. You are responsible for having all permissions and rights required to use, convert, edit or share that material.",
    ],
  },
  {
    heading: "Morpho Plus and payments",
    paragraphs: [
      "Some cloud conversion and AI capabilities may require Morpho Plus or another paid entitlement shown in the app. Prices, billing periods, trial terms (if any) and renewal details are presented by Google Play before purchase. Purchases are processed by Google Play, not by MEBS.",
      "Subscriptions, renewals, cancellation and refund requests are managed under the applicable Google Play purchase terms and processes. You can manage an eligible subscription through your Google Play account. Uninstalling Morpho does not itself cancel a subscription.",
    ],
  },
];

const searchRules: PolicySection[] = [
  {
    heading: "Using Search",
    paragraphs: [
      "Search is an Android web browser. You choose the search queries, websites and content you access. Websites are operated by their respective publishers, not by MEBS, and may have separate terms, privacy notices, cookies, downloads or other practices.",
      "You are responsible for assessing third-party websites and content, complying with their terms and applicable law, and checking downloads before opening them. Offline pages and browsing data are stored locally on your device; you are responsible for protecting access to that device.",
      "Search does not provide or guarantee the accuracy, availability, legality or safety of third-party search results, websites, downloads or other content.",
    ],
  },
  {
    heading: "Advertising",
    paragraphs: [
      "The free version may display advertising supplied by Google AdMob. Ads may be selected and measured under the applicable consent choices and the advertising provider's policies. Advertising does not constitute an endorsement by MEBS of the advertised product or service.",
    ],
  },
];

const viaRules: PolicySection[] = [
  {
    heading: "Using Via and media rights",
    paragraphs: [
      "Via is a local audio and video player for media available on your Android device. It does not provide a music or video catalogue, streaming service, or licence to third-party media.",
      "You are responsible for obtaining media lawfully and ensuring that you have the rights or permissions required to access, play, copy or otherwise use it. You must not use Via to infringe copyright or other rights.",
      "Playback depends on the media format, file integrity, available device resources and Android capabilities. MEBS does not guarantee that every file or codec will be supported.",
    ],
  },
  {
    heading: "Advertising and ad-free purchase",
    paragraphs: [
      "The free version may display advertising supplied by Google AdMob. An optional one-time purchase may be offered through Google Play to remove ads. The purchase is associated with the Google account used for the transaction and is subject to Google Play's payment and refund processes.",
    ],
  },
];

const beampadRules: PolicySection[] = [
  {
    heading: "Using BeamPad and device compatibility",
    paragraphs: [
      "BeamPad uses Bluetooth Human Interface Device (HID) functionality to let a compatible Android phone act as a keyboard and trackpad for a TV or other receiving device. The receiving device must support standard Bluetooth keyboard input. Bluetooth audio support alone is not sufficient.",
      "Compatibility depends on the receiving device's hardware, firmware, operating system and Bluetooth input implementation. MEBS does not guarantee compatibility with every television, streaming device or Android phone. You are responsible for checking the receiving device's supported input features and following its pairing instructions.",
      "You are responsible for securing the Bluetooth connection and for the text, commands and navigation actions you send to the receiving device. Do not use BeamPad to access systems or accounts without permission.",
    ],
  },
  {
    heading: "Advertising and ad-free purchase",
    paragraphs: [
      "The free version may display advertising supplied by Google AdMob. An optional one-time purchase may be offered through Google Play to remove ads. The purchase is subject to Google Play's payment and refund processes.",
    ],
  },
];

export const appTerms: Record<string, LegalDoc> = {
  morpho: common("Morpho", morphoRules),
  search: common("Search", searchRules),
  via: common("Via", viaRules),
  beampad: common("BeamPad", beampadRules),
};
