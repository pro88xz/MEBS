import { orbit } from "./orbit";
import { site } from "./site";

export type OrbitTone = "neutral" | "signal" | "warn";

export type OrbitBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: { term?: string; text: string }[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; tone?: OrbitTone; title: string; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] };

export type OrbitSection = {
  id: string;
  heading: string;
  blocks: OrbitBlock[];
};

export type OrbitSummaryCard = {
  title: string;
  text: string;
};

export type OrbitDoc = {
  kind: "privacy" | "terms";
  title: string;
  lede: string;
  summary: OrbitSummaryCard[];
  sections: OrbitSection[];
};

const operator = site.legalName;
const email = site.email;
const location = site.location;
const playName = site.playDeveloper;
const privacyUrl = `${site.url}${orbit.privacyPath}`;
const termsUrl = `${site.url}${orbit.termsPath}`;
const deletionUrl = `${site.url}${orbit.deletionPath}`;

export const orbitPrivacy: OrbitDoc = {
  kind: "privacy",
  title: "Orbit Privacy Policy",
  lede: `How ${orbit.name} for ${orbit.platform} collects, uses, shares and deletes personal data. Written for people who use the app, and for Google Play’s Data safety, Account deletion and Child safety requirements.`,
  summary: [
    {
      title: "What Orbit collects",
      text: "An account if you create one, the videos and messages you choose to post, approximate location only if you turn Nearby on, and basic view and device information needed to run the service.",
    },
    {
      title: "How it is protected",
      text: "Traffic uses TLS. Database access is limited by row-level rules and signed-in sessions. Camera, microphone and location stay off until you allow them.",
    },
    {
      title: "We do not sell your data",
      text: "Orbit does not sell personal data, does not run advertising, and does not use an analytics or crash-reporting SDK.",
    },
    {
      title: "You can delete your account",
      text: "Delete it in the app, or email us. In-app deletion is immediate. Email requests are completed within 30 days. Full steps are in Account deletion.",
    },
  ],
  sections: [
    {
      id: "scope-controller-trader",
      heading: "Scope, controller and trader information",
      blocks: [
        {
          type: "p",
          text: `This Privacy Policy applies to the ${orbit.name} mobile application for ${orbit.platform} (application ID ${orbit.packageId}), and to the related pages on ${site.url.replace("https://", "")} that describe ${orbit.name}. It does not apply to BeamPad, Morpho, Search, Via or any other MEBS app; each of those has its own policy.`,
        },
        {
          type: "p",
          text: `${orbit.name} is a short-video and live entertainment app. You can watch videos without an account. Creating an account lets you publish original videos, follow people, comment, save videos, send direct messages and host or join a live broadcast.`,
        },
        {
          type: "p",
          text: `${operator} (“MEBS”, “we”, “us”) of ${location} is the data controller for ${orbit.name}. ${orbit.name} is operated through ${site.url.replace("https://", "")}. On Google Play the developer name is ${playName}.`,
        },
        {
          type: "table",
          caption: "Trader and controller details published for Orbit",
          headers: ["Item", "Detail"],
          rows: [
            ["Product", `${orbit.name} for ${orbit.platform}`],
            ["Application ID", orbit.packageId],
            ["Controller and trader", `${operator} (MEBS)`],
            ["Google Play developer name", playName],
            ["Place of operation", location],
            ["Website", site.url],
            ["Legal and privacy email", email],
            ["Privacy Policy URL", privacyUrl],
            ["Terms of Service URL", termsUrl],
            ["Account deletion URL", deletionUrl],
          ],
        },
        {
          type: "callout",
          tone: "neutral",
          title: "Contact details we publish today",
          text: `The studio records a city and country (${location}) and the email address ${email}. A street address, telephone number and company registration number are not published on this site. Write to ${email} if you need a further trader particular for Google Play or for a legal notice.`,
        },
        {
          type: "p",
          text: `Questions about this policy, a privacy request, or a report about child safety: ${email}. We answer from Freetown (GMT).`,
        },
      ],
    },
    {
      id: "information-we-collect",
      heading: "Information we collect",
      blocks: [
        {
          type: "p",
          text: "We collect only what Orbit needs to run the features described below. If you watch without an account, we do not create a profile for you. The table matches the categories Google Play asks developers to declare.",
        },
        {
          type: "table",
          caption: "Data categories, examples, and why Orbit uses them",
          headers: ["Category", "Examples", "Why we use it", "Required?"],
          rows: [
            [
              "Account and profile",
              "Email address; username (handle); display name; bio; profile link; profile photo and cover; password or Google sign-in identifier; authentication tokens issued by Supabase Auth",
              "Create and secure your account, show your profile, and keep you signed in",
              "Only if you create an account",
            ],
            [
              "User-generated content",
              "Vertical videos and text posts you publish; captions and hashtags; comments; likes; saved videos; follows; direct messages; live video, audio, chat, polls, guest appearances and sparks",
              "Host, display and moderate the service you asked for",
              "Only if you post, interact or go live",
            ],
            [
              "Approximate location",
              "A coarse area of about 5 km, stored as a short geohash and an optional city or area name. Exact coordinates are not stored or shown on your videos",
              "The Nearby feed, and only after you turn Nearby on",
              "Optional and off by default",
            ],
            [
              "Views and session telemetry",
              "A view counted after a video has played for a short time; a random session key kept on the phone so the same watch is not counted twice; like, save and comment counts",
              "Show real view counts and keep the feed honest",
              "Needed to count views",
            ],
            [
              "Device and app information",
              "App version, Android version as presented by the platform, and technical records created when the app talks to our servers (including IP address in ordinary server logs)",
              "Deliver the service, keep sessions secure, and diagnose faults",
              "Needed to run the app online",
            ],
            [
              "Safety and moderation",
              "Reports you send; a snapshot of the reported words; blocks; moderation decisions, reasons and appeals",
              "Review reports, enforce the Terms, and keep a record of safety decisions",
              "Only if a report or enforcement action occurs",
            ],
            [
              "On-device processing",
              "Frames of a video you are about to upload, read on the phone by Google ML Kit text recognition; a local quality check for resolution and sharpness",
              "Refuse videos that carry another app’s watermark, or that are below Orbit’s quality bar, before upload",
              "Runs on your device when you publish",
            ],
            [
              "Permissions",
              "Camera, microphone, coarse location, internet, network state, and storage on older Android versions",
              "Record and go live, hear a live, run Nearby, and save a copy of a video",
              "Asked only when a feature needs them",
            ],
          ],
        },
        {
          type: "h3",
          text: "Account and profile data",
        },
        {
          type: "p",
          text: "You can create an account with an email address and password, or with Continue with Google. Google Sign-In and Google Play services confirm who you are; Supabase Auth issues the session tokens the app uses afterwards. We store the email address on the account. Your username, display name, bio, link, photo and cover are shown on your profile. A private account still shows your name, photo and bio; it limits who can follow you and who can watch your videos.",
        },
        {
          type: "h3",
          text: "User-generated content",
        },
        {
          type: "p",
          text: "When you publish, Orbit stores the video file, caption, hashtags, duration, dimensions and audience (public, friends, or only you). Comments, likes, saves, follows and direct messages are stored so the other people involved can see them according to your privacy settings. A live broadcast sends camera and microphone audio and video through LiveKit for as long as the live is running, and stores live chat, polls and guest lists on our database. Orbit does not currently keep live replays.",
        },
        {
          type: "h3",
          text: "Location data",
        },
        {
          type: "p",
          text: "Nearby is off until you turn it on in Settings › Location, and until you allow Android’s approximate location permission. Orbit asks only for coarse location. The app turns that reading into an area of about 5 km and an optional city or area name. Exact location is never stored and is never shown on your videos. You can turn Nearby off at any time; Nearby then stops using location.",
        },
        {
          type: "h3",
          text: "Device, diagnostics and usage data",
        },
        {
          type: "p",
          text: "Orbit does not include an advertising SDK, an analytics SDK or a crash-reporting SDK. View counts are recorded on our server. A random session key on the phone stops one watch being counted many times. Our hosting providers keep ordinary technical logs, which can include an IP address, for security and to operate the service.",
        },
        {
          type: "h3",
          text: "On-device watermark and quality checks",
        },
        {
          type: "callout",
          tone: "signal",
          title: "Google ML Kit runs on your phone",
          text: "Before a video is uploaded, Orbit reads text in frames of that video on the device, using Google ML Kit, to look for another app’s watermark. A separate on-device check looks at resolution and sharpness. Those checks are not sold to third parties. The publish service receives the video you chose to upload and a confirmation that the checks were run; it does not receive a running transcript of everything on your phone.",
        },
        {
          type: "h3",
          text: "What we do not collect",
        },
        {
          type: "ul",
          items: [
            { text: "We do not collect precise GPS location." },
            { text: "We do not read your contacts, call logs, SMS messages or other apps." },
            { text: "We do not ask for the whole photo gallery. You pick the video or photo you want to use." },
            { text: "We do not collect payment card details. Orbit does not currently sell subscriptions or in-app purchases." },
            { text: "We do not use your data for advertising." },
          ],
        },
      ],
    },
    {
      id: "how-we-use-information",
      heading: "How we use your information",
      blocks: [
        {
          type: "p",
          text: "We use personal data only for the purposes below. We do not use it to build advertising profiles, and we do not sell it.",
        },
        {
          type: "ul",
          items: [
            { term: "Provide Orbit", text: "sign you in, show Your Orbit, Nearby, Discover and Friends, play videos, deliver comments, saves, follows and direct messages, and run live broadcasts." },
            { term: "Keep the quality bar", text: "check originality and quality before a video is published, and refuse re-uploads that carry another app’s watermark." },
            { term: "Safety and moderation", text: "receive reports, hide or remove content, warn, suspend or close accounts, and handle appeals." },
            { term: "Security and fraud prevention", text: "protect accounts and sessions, enforce blocks, and stop abuse of the service." },
            { term: "Legal compliance", text: "respond to lawful requests, protect people from child sexual abuse and exploitation, and meet Google Play’s developer policies." },
            { term: "Communicate with you", text: "answer support, privacy and deletion requests sent to our email address. Orbit does not yet send push alerts to your phone." },
          ],
        },
        {
          type: "p",
          text: "Where UK GDPR or EU GDPR applies, the legal bases are: performing the contract when we provide the account and the features you use; legitimate interests for security, moderation and view counts, balanced against your rights; consent for optional Nearby location and for camera or microphone access; and legal obligation where the law requires us to keep or disclose information.",
        },
      ],
    },
    {
      id: "sharing-and-subprocessors",
      heading: "How we share information and subprocessors",
      blocks: [
        {
          type: "callout",
          tone: "signal",
          title: "Orbit does not sell personal data",
          text: "We do not sell, rent or trade personal data. We do not share it for cross-context behavioural advertising. Other people on Orbit see what you choose to make visible: a public profile, a public video, a comment, a message you send them, or a live you host or join.",
        },
        {
          type: "p",
          text: "We use the processors below. Each receives only what it needs to provide its part of the service, and handles that data under its own terms and our instructions.",
        },
        {
          type: "table",
          caption: "Subprocessors and infrastructure",
          headers: ["Provider", "Role", "What it receives"],
          rows: [
            [
              "Supabase",
              "Authentication, database and file storage",
              "Account records, profiles, videos, comments, messages, privacy settings, reports and the other data described in this policy",
            ],
            [
              "LiveKit",
              "Real-time live streaming",
              "Live audio and video, and the connection data needed to host or watch a live, for the duration of the broadcast",
            ],
            [
              "Google LLC — Google Sign-In and Google Play services",
              "Optional sign-in, and Android platform services",
              "If you choose Continue with Google: your Google account identifier, email address and basic profile information Google returns to the app. Google Play services also support Credential Manager on the device",
            ],
            [
              "Google LLC — Google ML Kit",
              "On-device text recognition",
              "Frames of a video you are about to upload, processed on the phone to look for another app’s watermark. This is not a sale of personal data",
            ],
          ],
        },
        {
          type: "p",
          text: "We may disclose information if the law requires it, if we reasonably believe disclosure is needed to protect someone’s safety, or to investigate child sexual abuse material. If MEBS is involved in a merger, financing or sale of the Orbit service, personal data may transfer to the successor, who must honour this policy or give notice of a change.",
        },
        {
          type: "p",
          text: "Privacy policies of the processors: Supabase at https://supabase.com/privacy, LiveKit at https://livekit.io/privacy, and Google at https://policies.google.com/privacy.",
        },
      ],
    },
    {
      id: "account-deletion",
      heading: "Data retention and account deletion",
      blocks: [
        {
          type: "p",
          text: "We keep account data for as long as the account exists, so Orbit can provide the service. When you delete your account, we delete the account and the personal data associated with it, except the limited records described below.",
        },
        {
          type: "table",
          caption: "How long Orbit keeps each kind of data",
          headers: ["Data", "Kept for"],
          rows: [
            ["Account, profile, privacy settings", "Until you delete the account"],
            ["Videos, comments, likes, saves, follows", "Until you delete them, or until the account is deleted"],
            ["Direct messages", "Until the account of a participant is deleted; deleting an account removes the conversation for the other person as well"],
            ["Nearby area", "While Nearby is on; cleared from use when you turn Nearby off, and deleted with the account"],
            ["Live chat and live records", "With the live and the host account; deleted when the account is deleted. Replays are not kept"],
            ["View records tied to your account", "Deleted with the account"],
            ["Reports and moderation records", "For as long as needed for safety, appeals and legal claims. A report keeps a snapshot of the reported words so deleting the original does not hide what happened"],
            ["Server logs", "For a short operational period set by the hosting provider"],
          ],
        },
        {
          type: "h3",
          text: "Delete your account in the app",
        },
        {
          type: "p",
          text: "Google Play requires a way to delete an Orbit account and the data associated with it. You can do that in the app, without writing to us:",
        },
        {
          type: "ol",
          items: [
            "Open Orbit and sign in.",
            "Tap You on the bottom bar to open your profile.",
            "Tap Settings (the menu on your profile).",
            "Tap Account, then Delete account.",
            "Read what will be removed. Type your username to confirm.",
            "Tap Delete my account.",
          ],
        },
        {
          type: "p",
          text: "Deletion in the app starts at once. There is no waiting period, and the account cannot be restored afterwards. Logging out is not deletion: your videos and messages stay on Orbit until you delete the account.",
        },
        {
          type: "h3",
          text: "Delete your account by email",
        },
        {
          type: "p",
          text: `If you cannot use the app, email ${email} from the address on the Orbit account, with the subject “Delete my Orbit account” and your username. We verify the request and complete deletion within 30 days, then reply to confirm.`,
        },
        {
          type: "h3",
          text: "What is deleted",
        },
        {
          type: "ul",
          items: [
            { text: "Your login, email address, profile, photo, cover, username, bio and link." },
            { text: "Every video and text post you published, and the comments on those posts." },
            { text: "Your comments, likes, saves, follows and follow requests." },
            { text: "Your direct-message conversations, including for the other person." },
            { text: "Your Nearby area, privacy settings, blocks and notifications." },
            { text: "Lives you hosted, and your live chat messages, polls and guest records." },
            { text: "Video and profile files in storage." },
          ],
        },
        {
          type: "h3",
          text: "What may be kept",
        },
        {
          type: "ul",
          items: [
            { text: "Safety records: reports and moderation decisions may be kept, with your account identifier removed from the reporter field where the record must remain, for child safety, appeals and legal claims." },
            { text: "Copies other people already saved to their own phones are outside Orbit’s servers." },
            { text: "Backup copies held by our processors are overwritten in the ordinary backup cycle." },
            { text: "Information we must keep to comply with the law, or to establish or defend legal claims." },
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: "Account deletion URL for Google Play",
          text: `This section is the public account-deletion page for ${orbit.name} (${orbit.packageId}): ${deletionUrl}`,
        },
      ],
    },
    {
      id: "child-safety",
      heading: "Child safety, minimum age and CSAE policy",
      blocks: [
        {
          type: "p",
          text: `${orbit.name} is not directed to children. You must be at least 13 years old to create an account, or older if the digital consent age in your country is higher. If you are under the age of majority where you live, a parent or legal guardian must agree to these terms and to this policy.`,
        },
        {
          type: "callout",
          tone: "warn",
          title: "Zero tolerance for child sexual abuse and exploitation",
          text: "Orbit has zero tolerance for Child Sexual Abuse and Exploitation (CSAE) and for Child Sexual Abuse Material (CSAM). This includes grooming, sexualisation of minors, and any content that exploits or endangers a child. We remove such content, close the accounts involved, and report to the competent authorities, including the National Center for Missing & Exploited Children (NCMEC) where that is the appropriate channel.",
        },
        {
          type: "ul",
          items: [
            { term: "Report in the app", text: "use Report on a person, video, comment or message, and choose the child-safety reason where it applies." },
            { term: "Report by email", text: `write to ${email} with the username, a link or description of the content, and why you believe a child is at risk.` },
            { term: "What we do", text: "we review child-safety reports as a priority, preserve the relevant records, remove the content, and cooperate with law enforcement." },
            { term: "Do not download or share", text: "if you encounter CSAM, report it. Do not copy or forward it." },
          ],
        },
        {
          type: "p",
          text: `If you believe a child under the minimum age has created an account, write to ${email} and we will delete the account and its personal data.`,
        },
      ],
    },
    {
      id: "security",
      heading: "Security measures",
      blocks: [
        {
          type: "p",
          text: "We use technical and organisational measures appropriate to a small studio operating a social app. No method of transmission or storage is completely secure, and we do not claim otherwise.",
        },
        {
          type: "ul",
          items: [
            { text: "Connections between the app and our servers use TLS encryption in transit." },
            { text: "The database uses row-level security so a signed-in person can write only their own records, and publishing a video goes through a server function rather than a direct client insert." },
            { text: "Sessions use signed authentication tokens (JWT) issued by Supabase Auth." },
            { text: "Access to production systems follows the principle of least privilege. Service keys are not shipped in the app." },
            { text: "Private videos are stored so that only people allowed to watch them can open the file." },
            { text: "Blocks are enforced on the server: people who have blocked each other cannot follow, message or comment on each other." },
            { text: "You can protect the account with a password, or with Google Sign-In. Keep your email account and phone secure." },
          ],
        },
      ],
    },
    {
      id: "international-transfers-and-rights",
      heading: "International transfers and regional privacy rights",
      blocks: [
        {
          type: "p",
          text: `MEBS operates from ${location}. Supabase, LiveKit and Google are international services and may process data outside your country, including in the United States and the European Union. Each maintains transfer safeguards described in its own privacy policy.`,
        },
        {
          type: "h3",
          text: "UK and EU rights",
        },
        {
          type: "p",
          text: "If you are in the United Kingdom, the European Economic Area or another place with equivalent law, you have the right to access the personal data we hold about you, to have it corrected, to have it erased, to restrict or object to processing, to receive a portable copy, and to withdraw consent where processing is based on consent. You may complain to your data protection authority. In the UK that is the Information Commissioner’s Office.",
        },
        {
          type: "h3",
          text: "California and other US state rights",
        },
        {
          type: "p",
          text: "If you live in California, the CCPA as amended by the CPRA gives you the right to know what personal information is collected and why, to have it deleted or corrected, to opt out of sale or sharing for cross-context behavioural advertising, and not to be discriminated against for exercising these rights. We do not sell personal information and we do not share it for cross-context behavioural advertising. Other US states with similar laws give comparable rights.",
        },
        {
          type: "h3",
          text: "How to exercise your rights",
        },
        {
          type: "p",
          text: `Email ${email} from the address on your Orbit account, and say which right you want to use. We may need to confirm that the request comes from you. We reply within the period the applicable law requires, and in any event within 30 days unless the law allows longer. You can also correct profile details in the app, and delete the account as described above.`,
        },
      ],
    },
    {
      id: "changes-and-contact",
      heading: "Changes to this policy and contact us",
      blocks: [
        {
          type: "p",
          text: "If this policy changes in substance, the effective date and version at the top of this page change with it. Where a change matters, we will also say so in the app or on the Google Play listing. We will not quietly broaden what Orbit does with your data.",
        },
        {
          type: "table",
          caption: "Legal and privacy contact",
          headers: ["Item", "Detail"],
          rows: [
            ["Controller", `${operator} (MEBS)`],
            ["Product", `${orbit.name} · ${orbit.packageId}`],
            ["Email", email],
            ["Place of operation", location],
            ["Website", site.url],
            ["This policy", privacyUrl],
            ["Terms of Service", termsUrl],
          ],
        },
        {
          type: "p",
          text: `Write to ${email} for privacy requests, account deletion, child-safety reports and legal notices. We answer from Freetown, Sierra Leone (GMT).`,
        },
      ],
    },
  ],
};

export const orbitTerms: OrbitDoc = {
  kind: "terms",
  title: "Orbit Terms of Service",
  lede: `The agreement for using ${orbit.name} for ${orbit.platform}. These Terms sit alongside the Orbit Privacy Policy and the community rules in this document.`,
  summary: [
    {
      title: "Original videos only",
      text: "You keep ownership of what you create. Orbit refuses re-uploads that carry another app’s watermark, and you may not post stolen or copied work.",
    },
    {
      title: "You are responsible for what you post",
      text: "Videos, comments, messages and lives must follow these Terms. Child sexual abuse and exploitation is forbidden without exception.",
    },
    {
      title: "We can remove content and close accounts",
      text: "Reports are reviewed by a person. Decisions carry a reason and can be appealed. Serious or repeated breaches lead to suspension or termination.",
    },
    {
      title: "You can leave at any time",
      text: "Stop using Orbit, log out, or delete your account. Deletion steps are in the Privacy Policy.",
    },
  ],
  sections: [
    {
      id: "acceptance-and-eligibility",
      heading: "Acceptance of Terms and eligibility",
      blocks: [
        {
          type: "p",
          text: `These Terms of Service (“Terms”) are an agreement between you and ${operator} (“MEBS”, “we”, “us”) of ${location}, which operates ${orbit.name} through ${site.url.replace("https://", "")} and publishes on Google Play as ${playName}.`,
        },
        {
          type: "p",
          text: `By installing, opening or using ${orbit.name} (application ID ${orbit.packageId}) you agree to these Terms and to the Orbit Privacy Policy at ${privacyUrl}. If you do not agree, do not use Orbit.`,
        },
        {
          type: "ul",
          items: [
            { text: "You must be at least 13 years old, or older if the law where you live sets a higher digital consent age." },
            { text: "If you are under the age of majority, a parent or legal guardian must agree to these Terms and supervise your use." },
            { text: "You must be able to form a binding contract, or have that parent or guardian do so for you." },
            { text: "You must not use Orbit if we have previously closed your account for a serious breach, unless we have agreed in writing that you may return." },
          ],
        },
      ],
    },
    {
      id: "account-registration",
      heading: "Account registration and security",
      blocks: [
        {
          type: "p",
          text: "You can watch videos without an account. An account is required to publish, comment, save, follow, message or go live. You may register with an email address and password, or with Continue with Google.",
        },
        {
          type: "ul",
          items: [
            { text: "Give accurate account information and keep it up to date." },
            { text: "Keep your password, Google account and phone secure. You are responsible for activity under your account." },
            { text: "Usernames must be unique. Do not impersonate another person or brand, and do not use a name that is offensive or misleading." },
            { text: "One person is accountable for each account. Do not sell, rent or share an account." },
            { text: "Tell us promptly at the contact email if you believe someone else has used your account." },
            { text: "We may reclaim a username, or close an account that is inactive for a long period, or that is used for abuse, after reasonable notice where it is practical to give it." },
          ],
        },
      ],
    },
    {
      id: "user-generated-content",
      heading: "User-generated content and originality",
      blocks: [
        {
          type: "p",
          text: "You keep ownership of the videos, text, comments and other content you create and post on Orbit. These Terms do not transfer that ownership to MEBS.",
        },
        {
          type: "p",
          text: "To operate Orbit you grant MEBS a limited, worldwide, non-exclusive, royalty-free licence to host, store, transcode, reproduce, stream and display your content on Orbit, and to show your username, profile photo and caption next to it, for as long as the content remains on the service. The licence ends when the content is deleted, except for copies kept for a short backup cycle, for safety records, or where the law requires us to keep them. You also allow other people to view and interact with content you make available to them, according to your audience settings.",
        },
        {
          type: "callout",
          tone: "signal",
          title: "Original videos only",
          text: "Orbit is for original videos. Do not upload a video you did not make, a re-upload of someone else’s work, or a video that carries another app’s watermark. Orbit checks for watermarks and for a minimum quality bar before publishing. Trying to crop, blur or hide a watermark is still a breach of these Terms.",
        },
        {
          type: "ul",
          items: [
            { text: "You must have the rights to every video, image, sound and piece of text you post, including any sound you add from your phone." },
            { text: "Do not post content that infringes copyright, trade mark or privacy." },
            { text: "Copies saved from Orbit may carry the Orbit mark and the creator’s name, so the maker is credited." },
            { text: "If you send us feedback, we may use it to improve Orbit without obligation to you." },
          ],
        },
      ],
    },
    {
      id: "community-guidelines",
      heading: "Community guidelines and prohibited conduct",
      blocks: [
        {
          type: "p",
          text: "Orbit is a public entertainment service. The following are not allowed, in videos, profiles, comments, messages or lives.",
        },
        {
          type: "ul",
          items: [
            { term: "Child safety", text: "any Child Sexual Abuse Material (CSAM), grooming, sexualisation of a minor, or other Child Sexual Abuse and Exploitation (CSAE). Zero tolerance applies." },
            { term: "Sexual content", text: "pornography, non-consensual intimate imagery, and sexual solicitation." },
            { term: "Harassment and hate", text: "bullying, threats, stalking, and attacks on people for who they are, including race, ethnicity, religion, disability, sex, gender or sexual orientation." },
            { term: "Violence and dangerous acts", text: "graphic violence, credible threats, and content that encourages suicide, self-harm or dangerous challenges." },
            { term: "Illegal activity", text: "crime, fraud, sale of illegal goods, and instructions for serious harm." },
            { term: "Impersonation and deception", text: "pretending to be someone else, fake engagement, and scams." },
            { term: "Spam and platform abuse", text: "spam, bots, scraping, automated account creation, and attempts to overload or reverse engineer the service except where the law allows it." },
            { term: "Privacy of others", text: "posting someone’s private information, or recording people without a lawful basis." },
            { term: "Integrity of Orbit", text: "bypassing watermark, quality, privacy or moderation controls, or using a modified app to do so." },
          ],
        },
      ],
    },
    {
      id: "live-streaming",
      heading: "Orbit live streaming rules",
      blocks: [
        {
          type: "p",
          text: "Live is a real-time broadcast. If you host, you are responsible for what the camera, microphone, screen share and chat show while the live is running. If you join as a guest on stage, you are responsible for what you say and show.",
        },
        {
          type: "ul",
          items: [
            { text: "Camera and microphone are used only when you allow those permissions and start a feature that needs them." },
            { text: "Hosts may limit a live to followers, slow chat, pin a message, invite guests, and ban a person from that live." },
            { text: "The same community guidelines apply in live chat, polls, questions and sparks." },
            { text: "Do not broadcast illegal activity, sexual content, child exploitation, graphic violence, or a dangerous act." },
            { text: "Do not stream another person’s private life, or copyrighted television, film or sport, without the rights to do so." },
            { text: "We may end a live immediately if it breaks these Terms or puts someone at risk." },
            { text: "Orbit does not currently offer paid rankings, gifts or live replays." },
          ],
        },
      ],
    },
    {
      id: "moderation-reporting-enforcement",
      heading: "Content moderation, reporting and enforcement",
      blocks: [
        {
          type: "p",
          text: "We may review, refuse, hide or remove content, and we may warn, suspend or close an account, when we reasonably believe these Terms or the law have been broken, or when we need to protect people or the service.",
        },
        {
          type: "ul",
          items: [
            { term: "Report", text: "in the app, report a person, video, comment or message. Choose the reason that fits, including child safety." },
            { term: "Review", text: "reports are reviewed by people on Orbit’s reviewers list. A decision records the rule and a reason." },
            { term: "Account standing", text: "warnings, removals and suspensions appear in Settings › Account standing." },
            { term: "Appeal", text: "you can appeal a decision in the app. A person reviews the appeal. Orbit aims to answer within 48 hours." },
            { term: "Blocks", text: "you can block another account. Blocks are enforced on the server." },
          ],
        },
        {
          type: "p",
          text: `You can also write to ${email}. Child-safety reports are treated as a priority.`,
        },
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property and copyright takedown",
      blocks: [
        {
          type: "p",
          text: `Orbit, including its software, design, wordmark, icon and the ${orbit.name} name, is owned by or licensed to MEBS and protected by copyright and trade mark law. These Terms do not give you any right to use the Orbit or MEBS names or logos, except to refer to the app truthfully.`,
        },
        {
          type: "h3",
          text: "Notice of copyright infringement",
        },
        {
          type: "p",
          text: `If you believe content on Orbit infringes your copyright, email ${email} with the subject “Copyright notice” and include:`,
        },
        {
          type: "ol",
          items: [
            "Your name and contact email.",
            "Identification of the copyrighted work.",
            "The Orbit username, video or other location of the material you say is infringing.",
            "A statement that you have a good-faith belief that the use is not authorised by the rights holder, its agent, or the law.",
            "A statement that the information in the notice is accurate, and that you are the rights holder or authorised to act for them.",
            "Your physical or electronic signature.",
          ],
        },
        {
          type: "p",
          text: "We may remove the material and notify the person who posted it. That person may send a counter-notice if they believe the removal was a mistake. We may restore the material where the law allows, unless the complainant starts proceedings.",
        },
        {
          type: "p",
          text: "Repeat infringers: we close accounts that repeatedly post infringing content.",
        },
      ],
    },
    {
      id: "third-party-services",
      heading: "Third-party services and app store terms",
      blocks: [
        {
          type: "p",
          text: "Orbit is distributed through Google Play, or as an Android package the developer provides. Your use of Google Play is also governed by Google’s terms. Google Play and the Google Play logo are trademarks of Google LLC.",
        },
        {
          type: "p",
          text: "Orbit relies on Supabase for accounts, database and storage, LiveKit for live streaming, and Google for optional sign-in, Play services and on-device ML Kit. Those providers have their own terms. MEBS does not control their services and is not responsible for them beyond the duties the law places on us as controller.",
        },
        {
          type: "p",
          text: "If you open a link on someone’s profile, that site is not Orbit. We do not control third-party websites.",
        },
      ],
    },
    {
      id: "availability-and-termination",
      heading: "Service availability, modifications and termination",
      blocks: [
        {
          type: "p",
          text: "We may update, change or remove features, or discontinue Orbit, where reasonably necessary for security, legal, technical or product reasons. Some features depend on Android, your device, network access, Google Play or third-party services outside our control. We do not promise that every feature will work on every phone, or without interruption.",
        },
        {
          type: "p",
          text: "You may stop using Orbit at any time, log out, or delete your account as described in the Privacy Policy. Logging out leaves your content on Orbit. Deleting the account removes it.",
        },
        {
          type: "p",
          text: "We may suspend or end your access if you seriously or repeatedly break these Terms, or where needed for safety, security or the law. Sections that should continue — including content licences already relied on, intellectual property, disclaimers, limitation of liability and governing law — continue after use ends.",
        },
      ],
    },
    {
      id: "disclaimers-and-liability",
      heading: "Disclaimers, limitation of liability and indemnification",
      blocks: [
        {
          type: "p",
          text: "To the extent the law allows, Orbit is provided “as is” and “as available”. We do not warrant that it will meet every requirement, be compatible with every device, or be uninterrupted or error-free. User content is the responsibility of the person who posted it. We do not endorse user content.",
        },
        {
          type: "p",
          text: "Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including liability for death or personal injury caused by negligence, or for fraud or fraudulent misrepresentation. If you are a consumer in the United Kingdom or the European Union, you keep the mandatory protections of the law where you live, including rights relating to digital content and services.",
        },
        {
          type: "p",
          text: `Subject to that, MEBS is not liable for indirect or consequential loss, loss of profits, or loss of data arising from your use of Orbit, and our total liability to you in connection with Orbit is limited to fifty pounds sterling (£50) or the amount you paid us for Orbit in the twelve months before the claim, whichever is greater. Orbit does not currently charge a fee.`,
        },
        {
          type: "p",
          text: "You will indemnify MEBS against claims, losses and reasonable costs arising from your content, your live broadcasts, or your breach of these Terms, except to the extent caused by our own breach or negligence. If you are a consumer, this indemnity applies only to the extent the law allows.",
        },
      ],
    },
    {
      id: "disputes-and-law",
      heading: "Dispute resolution, governing law and severability",
      blocks: [
        {
          type: "p",
          text: `Please contact us first at ${email}. Most problems can be solved quickly.`,
        },
        {
          type: "p",
          text: "These Terms are governed by the laws of Sierra Leone. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live, and you may bring proceedings in the courts that have jurisdiction under those laws, including in the United Kingdom and the EEA.",
        },
        {
          type: "p",
          text: "If any part of these Terms is found unenforceable, the rest remains in effect. Not enforcing a term straight away is not a waiver. You may not transfer your rights under these Terms. We may transfer ours to a successor of the Orbit service, without reducing your rights. These Terms and the Privacy Policy are the whole agreement between you and MEBS about Orbit.",
        },
      ],
    },
    {
      id: "contact-and-trader",
      heading: "Contact, legal notices and trader information",
      blocks: [
        {
          type: "table",
          caption: "Trader information for Orbit",
          headers: ["Item", "Detail"],
          rows: [
            ["Trader", `${operator} (MEBS)`],
            ["Google Play developer name", playName],
            ["Product", `${orbit.name} for ${orbit.platform}`],
            ["Application ID", orbit.packageId],
            ["Place of operation", location],
            ["Email for legal notices", email],
            ["Website", site.url],
            ["Privacy Policy", privacyUrl],
            ["These Terms", termsUrl],
            ["Account deletion", deletionUrl],
          ],
        },
        {
          type: "p",
          text: `Send legal notices, copyright notices, privacy requests and child-safety reports to ${email}. A street address, telephone number and registration number are not published on this site; write to that email if you need a further trader particular.`,
        },
        {
          type: "p",
          text: `These Terms are effective ${orbit.effective}. Version ${orbit.version}.`,
        },
      ],
    },
  ],
};

export const orbitDocs = {
  privacy: orbitPrivacy,
  terms: orbitTerms,
} as const;
