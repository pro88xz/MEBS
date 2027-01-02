import { nalipo } from "./nalipo";
import { nalipoGuidelines } from "./nalipo-guidelines";
import { site } from "./site";

/*
 * Nalipo's Privacy Policy and Terms of Service. The Community Guidelines are in nalipo-guidelines.ts.
 *
 * Every statement about what Nalipo collects, shows, keeps or deletes describes the Nalipo app and its
 * server as built. When the app changes, change the text here too, and raise the version and dates in
 * lib/nalipo.ts. Section ids are public addresses (Google Play links to #account-deletion and
 * #child-safety), so don't rename them.
 */

export type NalipoTone = "neutral" | "signal" | "warn";

export type NalipoBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: { term?: string; text: string }[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; tone?: NalipoTone; title: string; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] };

export type NalipoSection = {
  id: string;
  heading: string;
  blocks: NalipoBlock[];
};

export type NalipoSummaryCard = {
  title: string;
  text: string;
};

export type NalipoDoc = {
  kind: "privacy" | "terms" | "guidelines";
  title: string;
  lede: string;
  summary: NalipoSummaryCard[];
  sections: NalipoSection[];
};

const operator = site.legalName;
const email = site.email;
const location = site.location;
const playName = site.playDeveloper;
const privacyUrl = `${site.url}${nalipo.privacyPath}`;
const termsUrl = `${site.url}${nalipo.termsPath}`;
const guidelinesUrl = `${site.url}${nalipo.guidelinesPath}`;
const deletionUrl = `${site.url}${nalipo.deletionPath}`;
const childSafetyUrl = `${site.url}${nalipo.childSafetyPath}`;
const intimateImagesUrl = `${site.url}${nalipo.intimateImagesPath}`;

export const nalipoPrivacy: NalipoDoc = {
  kind: "privacy",
  title: "Nalipo Privacy Policy",
  lede: `What ${nalipo.name} for ${nalipo.platform}, formerly ${nalipo.formerName}, collects, why, who else is involved, how long it is kept, and how to see it, change it or delete it.`,
  summary: [
    {
      title: "We do not sell your data",
      text: "Nalipo has no paid advertising, no advertising ID, and no analytics tool that follows you to other apps or websites. People can promote their own videos free of charge, and those always say Promoted.",
    },
    {
      title: "You decide who sees what",
      text: "Your date of birth and your area are never shown to other people. You choose who can watch each video.",
    },
    {
      title: "Off until you say yes",
      text: "Camera, microphone, approximate location and phone alerts stay off until you turn them on.",
    },
    {
      title: "Deleting means deleting",
      text: "You can delete a video or your whole account in the app. It starts at once. You can also ask by email.",
    },
  ],
  sections: [
    {
      id: "scope-controller-trader",
      heading: "Who we are and what this policy covers",
      blocks: [
        {
          type: "p",
          text: `This Privacy Policy covers the ${nalipo.name} app for ${nalipo.platform} (application ID ${nalipo.packageId}) and the Nalipo pages on ${site.url.replace("https://", "")}. ${nalipo.name} is a short-video and live-streaming app. You can watch public videos without an account. An account lets you post videos, follow people, comment, save videos, send messages and take part in lives.`,
        },
        {
          type: "p",
          text: `${nalipo.name} was called ${nalipo.formerName} until January 2027. It is the same app, run by the same people, and your account carries on as before. Some screens and older versions of the app still say ${nalipo.formerName}.`,
        },
        {
          type: "p",
          text: `${nalipo.name} is made and run by ${operator} (“MEBS”, “we”, “us”) in ${location}. On Google Play our developer name is ${playName}. We decide how your personal data is used and we answer for it, which makes us the data controller.`,
        },
        {
          type: "p",
          text: `Other MEBS apps have their own policies. This one works together with the Terms of Service (${termsUrl}) and the Community Guidelines (${guidelinesUrl}).`,
        },
      ],
    },
    {
      id: "information-we-collect",
      heading: "Information we collect",
      blocks: [
        {
          type: "h3",
          text: "What you give us",
        },
        {
          type: "table",
          caption: "Information you provide",
          headers: ["Category", "What it includes", "Needed?"],
          rows: [
            ["Sign-in", "Your email address and password. Passwords are stored only in a scrambled (hashed) form. With Continue with Google: your email address, the name and photo on your Google account, and Google’s identifier for you", "To have an account"],
            ["Date of birth", "Used to work out which age rules apply. Nobody else on Nalipo can see it. If you ask us to correct it, a reviewer sees the two ages, not the dates", "To have an account"],
            ["Profile", "Username, display name, photo, cover, bio and link", "Only the username"],
            ["Videos and text posts", "The video itself, caption, typed captions, cover, topic, the label for AI-made videos and who can watch, together with its size, length, format and the time you posted it", "Only if you post"],
            ["Activity with others", "Comments, likes, saves, follows, follow requests, blocks and the people you add to your orbit", "Only if you use them"],
            ["Direct messages", "The text you send and receive, who it is with, and when it was sent and read", "Only if you message"],
            ["Lives", "Live picture and sound, your screen if you share it, title, cover and rules, comments, questions, poll votes, requests to join the stage with any note you add, quiet feedback to the host, lives you plan, reminders you ask for, messages to friends who watch with you, and moderation such as mutes and removals", "Only if you take part"],
            ["Settings and Discover choices", "Privacy, alert, Nearby and Gravity settings, and what you asked Discover to show more, less or never", "Optional"],
            ["Reports, appeals and emails", "What you write when you report something, appeal a decision or contact us, and a copy of the words that were reported", "Only if you send them"],
          ],
        },
        {
          type: "h3",
          text: "What Nalipo records when you use it",
        },
        {
          type: "ul",
          items: [
            { term: "Viewing", text: "which videos you watched and when. This counts views and lets Discover show you new videos before ones you have seen. Without an account, it is linked to a random number made on your phone, not to your name." },
            { term: "Gravity", text: "if you are signed in and Gravity is on, how long you watched each video and whether you shared it. Gravity is described under Recommendations and automated decisions." },
            { term: "Sharing", text: "which public videos you sent to someone, so each person counts once. Others see only the number, never who shared. Without an account, this uses the same random number as viewing." },
            { term: "Promoted videos", text: "if you are signed in and 18 or over: the last day you opened Discover, which promoted videos you watched, and whether you then opened the creator’s profile. This lets Nalipo show you each promotion once and tell its creator how many people it could reach and did reach, including how many followed them or liked the video. Creators see numbers, never names." },
            { term: "Country", text: "worked out from your internet address when you open Discover or watch a promoted video. It is added to a daily total and to that promotion’s total, without noting which country you were in. A creator sees a country only when at least three people were reached there. If you promote a video in your own country only, that country is saved with your promotion." },
            { term: "Pace of activity", text: "how often you comment, follow, like, save, message or start new chats, so we can stop spam and scripts." },
            { term: "Alert address", text: "if you turn alerts on, a code from Google that lets alerts reach your phone. It is not your phone number." },
            { term: "Technical records", text: "our hosting providers log details such as IP address, time and the request the app made, to deliver the service, keep it secure and find faults." },
          ],
        },
        {
          type: "h3",
          text: "Approximate location",
        },
        {
          type: "p",
          text: "Nearby is off until you turn it on and allow Android’s approximate location permission. It is only available to people aged 18 and over. Nalipo then keeps an area about 5 km wide and the name of the city or district. While Nearby is on, the videos you post are also linked to that area so people around you can find them. The area is not shown on your videos or your profile. Nalipo never asks Android for your precise location.",
        },
        {
          type: "callout",
          tone: "neutral",
          title: "Details inside your own files",
          text: "A gallery video that you post without editing is uploaded as your camera made it. The file can contain details your camera wrote into it, such as the date, the phone model or a place. To avoid this, turn off location in your camera app before you film.",
        },
        {
          type: "h3",
          text: "What stays on your phone",
        },
        {
          type: "ul",
          items: [
            { text: "Drafts, camera previews and your recent searches." },
            { text: "Your face, if you choose a camera look that follows it. Nalipo finds the position of your eyes and the outline of your face or body in the camera picture, to put the look in the right place. This is not used to recognise anyone, and it is not kept or sent to us or anyone else. A Google tool (MediaPipe) does this on your phone. It can send Google technical details, such as your phone model, but never a picture." },
            { text: "The list of songs and recordings on your phone, if you let Nalipo see it when you add a sound. We do not receive the list or what you search for in it. A sound you choose is copied into Nalipo on your phone while you edit or keep a draft. Only the part you use is uploaded, as the sound of your video. On Android 12 and earlier, your phone asks about all your files because it has no separate question for music. Nalipo looks only at sound files." },
            { text: "Some videos, photos and lists, so Nalipo works without a connection. Logging out removes what belongs to your account." },
            { text: "The originality check. Before a video is uploaded, a Google tool (ML Kit) looks on your phone for another app’s watermark. The video is not sent to Google for this. The tool can send Google technical details, such as your phone model and how the check performed." },
            { text: "If your phone makes backups, they can include Nalipo’s settings, drafts and sign-in. Backups are controlled by you and your phone’s maker." },
          ],
        },
        {
          type: "h3",
          text: "What we do not collect",
        },
        {
          type: "ul",
          items: [
            { text: "Your precise location from Android." },
            { text: "Your contacts, call history, text messages or activity in other apps." },
            { text: "Your whole gallery. You choose a video or photo and Nalipo receives only that one." },
            { text: "Payment details. Nothing is sold in Nalipo at present." },
            { text: "Your advertising ID, face prints or voice prints." },
          ],
        },
        {
          type: "p",
          text: "Nalipo does not ask about your health, religion, politics, ethnicity or sexual life. If you mention these in a video, a profile or a comment, other people can see them, so please think before you post.",
        },
      ],
    },
    {
      id: "how-we-use-information",
      heading: "How and why we use information",
      blocks: [
        {
          type: "p",
          text: "We use personal data only for the purposes below. Laws such as the UK and EU GDPR require a legal basis for each one, and the table names it.",
        },
        {
          type: "table",
          caption: "Purposes and legal bases",
          headers: ["Purpose", "What it involves", "Legal basis"],
          rows: [
            ["Provide Nalipo", "Sign you in, show your profile and videos, deliver comments, messages and lives, and remember your settings", "Our contract with you"],
            ["Choose videos for you", "Rank Discover by topic, how new a video is, who you follow, what you have watched and what you asked for. With Gravity on, also by what you watch longest, comment on, share, save, like or hide", "Legitimate interest in showing you relevant videos. You can object by turning Gravity off. Under 18, Gravity runs only if you choose it"],
            ["Decide how far a video travels", "Add up how signed-in people respond to each video, as described under Reach, and show its creator the totals", "Legitimate interest in giving every video a fair chance. You can keep your watch time out by turning Gravity off"],
            ["Run Promote", "Review promotions, show them to adults in Discover, and count how many people they reach", "Our contract with the person who promotes, and legitimate interest in helping creators find viewers"],
            ["Keep people safe", "Apply age rules, review reports, enforce blocks and the Community Guidelines, and refuse copied videos", "Legitimate interest in a safe service, and legal obligation where a law requires it"],
            ["Keep Nalipo secure and working", "Count views honestly, limit spam, find faults and stop attacks", "Legitimate interest in a secure and reliable service"],
            ["Optional features", "Nearby, phone alerts, camera and microphone", "Your consent, which you can withdraw at any time"],
            ["Answer you", "Support, privacy requests, appeals and complaints", "Contract, legal obligation, or legitimate interest in helping you"],
            ["Comply with the law", "Respond to valid legal requests and establish or defend legal claims", "Legal obligation, or legitimate interest in protecting rights"],
          ],
        },
        {
          type: "callout",
          tone: "signal",
          title: "What we do not do with your data",
          text: "We do not sell it, use it for advertising or build advertising profiles. We do not use your videos, voice, photos or messages to train artificial intelligence.",
        },
      ],
    },
    {
      id: "recommendations-and-automated-decisions",
      heading: "Recommendations and automated decisions",
      blocks: [
        {
          type: "p",
          text: "Some things in Nalipo happen automatically:",
        },
        {
          type: "ul",
          items: [
            { term: "Discover", text: "picks videos by topic, mixes in new creators, puts unwatched videos first and gives a lift to newer videos and people you follow. If a creator does not choose a topic, Nalipo suggests one from the hashtags. When the reason says something about you, such as a topic you asked for, a line on the video says so. Hold any video to see why it is there, to get more or less of a topic, or to hide the video or its creator. You can switch off AI-made videos in Your Discover." },
            { term: "Gravity", text: "lets Discover learn which topics and creators you like from how long you watch, what you comment on, share, save and like, and what you hide. It is on for adults, after a notice in the app, and off for anyone under 18 until they turn it on. What you choose yourself always comes first. In Your Discover you can see the topics it has learned, turn it off or make it forget. It is not used to choose who sees a promoted video." },
            { term: "Reach", text: "decides how far each public video travels in Discover. A video starts with a small group and is shown more widely when people respond well. When they do not, it slows down, but it is not removed. Reach adds up how many signed-in viewers commented, shared, saved, liked or chose Not interested. It also counts how long people with Gravity on watched, once the app has told them. Each person counts once. The creator and people reached through Promote are not counted." },
            { term: "What creators see about Reach", text: "totals and one general reason, such as that people are sharing the video or that several were not interested. They never see who, and see nothing about watch time until at least five people have been counted. If you turn Gravity off or make it forget, your watch time leaves the total the next time the video is counted." },
            { term: "Promoted videos", text: "are videos that their creators send further, free of charge, after a reviewer has looked at them. They always say “Promoted by” and the creator’s name, are shown only to people aged 18 and over, and are no more than about one in ten of the videos you watch in Discover. Topics, creators and videos you turned off stay off here too." },
            { term: "Lives", text: "the live you are offered next depends on who you follow, your Discover choices, the kind of live you opened and how many people are watching. It says why it is there. This is worked out on your phone." },
            { term: "Upload checks", text: "refuse videos that carry another app’s watermark, are blurred throughout, or are too small, too long or too large. If your own original video is refused, write to us and a person will look at it." },
            { term: "Activity limits", text: "ask you to wait if you comment, follow or message unusually fast." },
            { term: "Age rules", text: "follow from your date of birth, as described under Children and teenagers." },
            { term: "A host’s blocked words", text: "hold a live comment until the host or a moderator has read it." },
          ],
        },
        {
          type: "p",
          text: "Decisions on reports, such as removing content, giving a warning or suspending an account, are made by a person, not by software.",
        },
      ],
    },
    {
      id: "what-others-can-see",
      heading: "What other people can see",
      blocks: [
        {
          type: "ul",
          items: [
            { term: "Everyone, including people without an account", text: "your username, display name, photo, cover, bio and link; who you follow and who follows you; your public videos and their counts; and your comments on public videos." },
            { term: "Shared links and saved copies", text: "anyone can share a link to a public video or save a copy to their phone. We cannot recall those copies." },
            { term: "Liked videos", text: "visible to others unless you hide them in Settings › Privacy and safety." },
            { term: "Private accounts", text: "your name, photo and bio stay visible. Only followers you approve can watch your videos." },
            { term: "Friends and Your Orbit", text: "a video for friends is for people you follow who also follow you. A video for Your Orbit is for you alone." },
            { term: "Lives", text: "people in a live can see your name, photo, comments and questions. Do not treat a poll vote as secret. Nalipo does not record lives, but someone watching could." },
            { term: "Quiet feedback in a live", text: "when you tell a host something quietly, such as Slower, the host sees how many people asked, never who. For one or two people, the host does not see the exact number. In a live with very few people watching, the host may still be able to guess." },
            { term: "Watching a live with friends", text: "this is off until you turn it on, for each live. Friends, meaning people you follow who follow you back, can then see that you are watching if they turned it on in the same live, and can read what you write there. The host and moderators cannot. Turning it off hides you again, but what you wrote stays until the live ends. If a friend reports a message, we keep a copy for the review." },
            { term: "Planned lives", text: "the title, topic and time of a live you plan can be seen by the people it is open to, which for a public live includes people without an account. If you ask to be reminded, the host sees how many people asked, never who. You get that reminder even if alerts about lives are off, as long as phone alerts are on." },
            { term: "Shared live links", text: "a host aged 18 or over with an open account who is live, has planned a live or has hosted one before, where that live is open to everyone, has a page at mebs.app/nalipo/live/ followed by their username. Anyone with the link can see their name, username and photo, and the title, cover and number of people watching, or the title and time of the next live. Lives for followers, friends or adults only are never on it. We ask search engines not to list these pages. An app where someone shares the link may make and keep its own preview with the title and picture, which we cannot recall. Making your account private takes the page away." },
            { term: "Only you", text: "your email address, date of birth, area, saved videos, viewing history, block list, Discover choices and what Gravity learned. We do not tell people that you reported or blocked them." },
          ],
        },
        {
          type: "callout",
          tone: "neutral",
          title: "Direct messages are not end-to-end encrypted",
          text: "They are encrypted while they travel and stored on our servers. We do not read them for advertising. A reviewer sees a message only when someone in the conversation reports it. We could be required by law to disclose messages.",
        },
      ],
    },
    {
      id: "sharing-and-subprocessors",
      heading: "Who we share information with",
      blocks: [
        {
          type: "p",
          text: "We use the companies below to run Nalipo. Each receives only what it needs for its part of the service.",
        },
        {
          type: "table",
          caption: "Service providers",
          headers: ["Provider", "What it does", "What it receives", "Its policy"],
          rows: [
            ["Supabase", "Accounts, database and file storage", "The account, content, message, activity and safety data described in this policy", "https://supabase.com/privacy"],
            ["LiveKit", "Carries live broadcasts", "Live audio, video and comments while a live is on, an account identifier and connection details", "https://livekit.com/legal/privacy-policy"],
            ["Google", "Google sign-in, delivery of phone alerts, and the on-device originality check", "Sign-in details if you choose Google. For an alert: that something happened and which account did it, never what was written. Technical details from the originality check", "https://policies.google.com/privacy"],
          ],
        },
        {
          type: "p",
          text: "When Nearby is on, your phone’s own map service, which is often Google’s, turns your approximate position into the name of an area.",
        },
        {
          type: "h3",
          text: "Other times we may share information",
        },
        {
          type: "ul",
          items: [
            { term: "Legal requests", text: "when a law, court or authority validly requires it. We check each request and give no more than it asks for." },
            { term: "Danger to life or serious harm", text: "with the police or emergency services." },
            { term: "Child sexual abuse and exploitation", text: "with the competent authorities, including the National Center for Missing & Exploited Children (NCMEC) where that is the right channel." },
            { term: "Copyright and other rights", text: "if you send a claim, the person who posted the content may see your name and your claim." },
            { term: "A change of ownership", text: "if Nalipo is merged, sold or financed, your data may pass to the new owner, who must keep to this policy or give you notice first." },
            { term: "With your agreement", text: "in any other case, only when you ask us to." },
          ],
        },
        {
          type: "p",
          text: "We do not give or sell personal data to advertisers or data brokers.",
        },
      ],
    },
    {
      id: "retention",
      heading: "How long we keep information",
      blocks: [
        {
          type: "table",
          caption: "Retention periods",
          headers: ["Information", "How long"],
          rows: [
            ["Account, date of birth, profile and settings", "Until you delete the account"],
            ["Videos and comments", "Until you delete them or the account. They leave Nalipo at once and the video file is removed right after. Copies that speed up playback can last up to a day"],
            ["A deleted video that was already reported", "Only reviewers can open it, until they have decided, and never longer than 30 days"],
            ["Direct messages", "Until either person deletes their account. A single message cannot be withdrawn"],
            ["Viewing records", "Until you delete the account or the video is deleted. Records made without an account stay with the video"],
            ["Sharing records", "Until you delete the account or the video is deleted. Records made without an account stay with the video"],
            ["Promoted videos", "Your promotions and their results stay until you delete the video or the account. Records of which promotions you watched, and the last day you opened Discover, stay until you delete the account; those for one promotion also go when its video is deleted. Daily country totals are cleared after 30 days"],
            ["Reach results", "The totals for a video stay until it is deleted. They contain no names"],
            ["What Gravity learned", "Deleted at once when you turn Gravity off, choose Forget what Gravity learned, or delete your account. Otherwise watch times older than 180 days are cleared as you keep using Nalipo"],
            ["Approximate area", "The last area stays with your account after you turn Nearby off, but new videos no longer receive one. Videos you posted while Nearby was on can still appear in Nearby until you delete them or limit who can watch. Write to us to have the area removed sooner"],
            ["Lives", "Picture and sound are not kept. Comments, questions and the record of the live stay until the host, or the person who wrote them, deletes the account. Quiet feedback, who was watching with friends, and what they wrote to each other are deleted when the live ends, except a copy of anything that was reported. A planned live and its list of reminders are deleted when the live starts or is called off, and at the latest about an hour after the planned time. Other people cannot open an ended live after one day"],
            ["Alert address", "Until you turn alerts off, log out or delete the account"],
            ["Reports and decisions about you", "Until you delete the account"],
            ["Reports you sent", "Kept without your name after you delete the account, until no longer needed"],
            ["Technical logs", "A short period set by our hosting providers"],
            ["Emails to us", "As long as needed to handle your request and show that we did"],
          ],
        },
        {
          type: "p",
          text: "If the law requires us to keep something for longer, we keep only that information and only for as long as required. Our storage provider’s backup copies are overwritten in its normal backup cycle.",
        },
      ],
    },
    {
      id: "account-deletion",
      heading: "Deleting your account and data",
      blocks: [
        {
          type: "p",
          text: `You can delete your ${nalipo.name} account, and the data linked to it, in the app or by email.`,
        },
        {
          type: "h3",
          text: "In the app",
        },
        {
          type: "ol",
          items: [
            "Open Nalipo and sign in.",
            "Tap You on the bottom bar, then open Settings.",
            "Tap Account, then Delete account.",
            "Read what will be removed and type your username to confirm.",
            "Tap Delete my account.",
          ],
        },
        {
          type: "p",
          text: "Deletion starts at once. There is no waiting period and it cannot be undone. Logging out or uninstalling the app does not delete your account.",
        },
        {
          type: "h3",
          text: "By email",
        },
        {
          type: "p",
          text: `If you cannot use the app, write to ${email} from the email address on your account, with the subject “Delete my Nalipo account” and your username. We may ask a question to confirm that it is you. We complete the deletion within 30 days and reply when it is done.`,
        },
        {
          type: "h3",
          text: "What is deleted",
        },
        {
          type: "ul",
          items: [
            { text: "Your sign-in, email address, date of birth, profile and settings." },
            { text: "Your videos and their files, comments, likes, saves, follows, promotions, and viewing and sharing records." },
            { text: "Your direct messages. The conversations are removed for the other person too." },
            { text: "Lives you hosted, and what you wrote in other people’s lives." },
            { text: "Reports and decisions about you." },
          ],
        },
        {
          type: "h3",
          text: "What may remain",
        },
        {
          type: "ul",
          items: [
            { text: "Reports you sent about others, without your name." },
            { text: "Copies other people already saved to their own phones." },
            { text: "Backup copies, until they are overwritten." },
            { text: "Emails you sent us, for as long as they are needed." },
            { text: "Information the law requires us to keep." },
          ],
        },
        {
          type: "p",
          text: "You do not have to delete everything. In the app you can delete a single video or comment, or limit a video to yourself, and keep your account.",
        },
        {
          type: "callout",
          tone: "warn",
          title: "Public account deletion address",
          text: `This section is the account deletion page for ${nalipo.name} (${nalipo.packageId}), published by ${playName}: ${deletionUrl}`,
        },
      ],
    },
    {
      id: "child-safety",
      heading: "Children and teenagers",
      blocks: [
        {
          type: "p",
          text: "Nalipo is not for children under 13. We ask for a date of birth before an account is opened. If the law where you live sets a higher minimum age, that age applies. In Australia, for example, it is 16.",
        },
        {
          type: "table",
          caption: "What age changes",
          headers: ["Age", "What applies"],
          rows: [
            ["Under 13", "No account. If an account states that its owner is under 13, other people can no longer see it, and it is deleted after 14 days unless the owner asks us to correct the date"],
            ["13 to 17", "Only friends can send messages. No hosting a live or appearing in one on camera. Nearby stays off. Gravity is off unless they turn it on. Promoted videos are not shown, and Promote is closed. Lives for adults only are closed. Nalipo does not tell other people that the account belongs to someone under 18"],
            ["18 and over", "All features are available"],
          ],
        },
        {
          type: "p",
          text: "From 18 January 2027, an account that has not given a date of birth is treated as under 18 until it does.",
        },
        {
          type: "p",
          text: `Parents and guardians: if you believe a child under the minimum age has an account, report the profile in the app or write to ${email}. We will close the account and delete its data. You may also ask us what information we hold about your child.`,
        },
        {
          type: "callout",
          tone: "warn",
          title: "Zero tolerance for child sexual abuse and exploitation",
          text: `Nalipo prohibits child sexual abuse and exploitation (CSAE) and child sexual abuse material (CSAM) in any form. Our published child safety standards, and how to report a concern, are at ${childSafetyUrl}`,
        },
      ],
    },
    {
      id: "security",
      heading: "How we protect information",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Connections between the app and our servers are encrypted." },
            { text: "Videos that are not public are stored separately and open only for people allowed to watch them." },
            { text: "The server checks every request, so an account can change only its own data, and a modified app cannot get around a block." },
            { text: "Passwords are stored only in hashed form, and server keys are never included in the app." },
            { text: "Access to our systems is limited to people who need it for their work. Reviewers see what was reported, not a whole account." },
          ],
        },
        {
          type: "p",
          text: "No service can guarantee complete security. If a breach puts you at risk, we will tell you and the authorities as the law requires. You can help by using a password you use nowhere else and keeping your phone and email account locked.",
        },
      ],
    },
    {
      id: "international-transfers-and-rights",
      heading: "International transfers and your rights",
      blocks: [
        {
          type: "p",
          text: `We work from ${location}. Our service providers may process data in other countries, including the United States and countries in the European Union, where the law may differ from yours. Each provider describes the safeguards it uses for international transfers in its own policy.`,
        },
        {
          type: "h3",
          text: "Rights you can use wherever you live",
        },
        {
          type: "ul",
          items: [
            { term: "Access and copy", text: "ask what we hold about you and receive a copy you can take elsewhere." },
            { term: "Correct", text: "change your profile in the app, or ask us to correct something. Your date of birth can be corrected in Settings › Account." },
            { term: "Delete", text: "delete a video, a comment or your account, or ask us to delete other data." },
            { term: "Object or limit", text: "turn Gravity off in Your Discover, or ask us to stop or restrict another use that relies on legitimate interest." },
            { term: "Withdraw consent", text: "turn off Nearby, alerts, camera or microphone in Nalipo or in Android’s settings." },
            { term: "Human review", text: "ask a person to look again at something Nalipo decided automatically." },
          ],
        },
        {
          type: "p",
          text: `Write to ${email} from the email address on your account and say what you would like. It is free. We may need to confirm who you are. We reply within 30 days, or sooner where the law requires it. Someone else may ask on your behalf with your written permission. We will not treat you differently for using your rights.`,
        },
        {
          type: "h3",
          text: "UK, European Economic Area and Switzerland",
        },
        {
          type: "p",
          text: "You have all the rights above under data protection law. You may complain to the data protection authority where you live, which in the UK is the Information Commissioner’s Office.",
        },
        {
          type: "h3",
          text: "California and other US states",
        },
        {
          type: "p",
          text: "You have the right to know, access, correct and delete personal information, to receive a copy, to use an authorised agent, and to appeal if we refuse. In the last 12 months we collected identifiers, account and age information, content and messages, activity on Nalipo, approximate location and technical data, for the purposes in this policy. We have not sold personal information or shared it for cross-context behavioural advertising, including that of anyone under 16. We use sensitive information, such as sign-in details and message contents, only to provide Nalipo and keep it safe.",
        },
        {
          type: "h3",
          text: "Other countries",
        },
        {
          type: "p",
          text: "Countries including Brazil, Ghana, India, Kenya, Nigeria and South Africa have data protection laws that give similar rights. You may also complain to the regulator in your country.",
        },
      ],
    },
    {
      id: "changes-and-contact",
      heading: "Changes and contact",
      blocks: [
        {
          type: "p",
          text: "When this policy changes, we update the date and version at the top. If a change matters, we tell you in the app or by email before it takes effect, and ask for your consent where the law requires it.",
        },
        {
          type: "p",
          text: "Links on profiles and pages run by other companies follow their own policies, not this one.",
        },
        {
          type: "table",
          caption: "Privacy contact",
          headers: ["Item", "Detail"],
          rows: [
            ["Data controller", `${operator} (MEBS)`],
            ["Google Play developer name", playName],
            ["App", `${nalipo.name} for ${nalipo.platform} · ${nalipo.packageId}`],
            ["Place of operation", location],
            ["Privacy contact", email],
            ["Website", site.url],
            ["This policy", privacyUrl],
          ],
        },
        {
          type: "p",
          text: "Data protection authorities may use the same address, in English.",
        },
      ],
    },
  ],
};

export const nalipoTerms: NalipoDoc = {
  kind: "terms",
  title: "Nalipo Terms of Service",
  lede: `The agreement between you and us when you use ${nalipo.name} for ${nalipo.platform}, formerly ${nalipo.formerName}: what you can expect from us, and what we ask of you.`,
  summary: [
    {
      title: "Your videos stay yours",
      text: "You give us permission to host and show them so Nalipo can work. That permission ends when you delete them.",
    },
    {
      title: "Original work only",
      text: "Post only what you made or have the right to use, including the music. Copies with another app’s watermark are refused.",
    },
    {
      title: "Fair decisions",
      text: "If we remove something or suspend an account, you see the rule and the reason, and you can ask a person to look again.",
    },
    {
      title: "Leave whenever you like",
      text: "You can stop using Nalipo or delete your account at any time. Your legal rights as a consumer are not affected.",
    },
  ],
  sections: [
    {
      id: "acceptance-and-eligibility",
      heading: "This agreement and who can use Nalipo",
      blocks: [
        {
          type: "p",
          text: `These Terms of Service (“Terms”) are an agreement between you and ${operator} (“MEBS”, “we”, “us”) of ${location}, which publishes on Google Play as ${playName}. They apply to the ${nalipo.name} app (application ID ${nalipo.packageId}), which was called ${nalipo.formerName} until January 2027.`,
        },
        {
          type: "p",
          text: `By creating an account or using Nalipo you agree to these Terms and to the Community Guidelines (${guidelinesUrl}), which are part of them. The Privacy Policy (${privacyUrl}) explains how we handle personal data. If you do not agree, please do not use Nalipo.`,
        },
        {
          type: "p",
          text: "To have an account:",
        },
        {
          type: "ul",
          items: [
            { text: "You must be at least 13, or older if the law where you live sets a higher minimum age for services like Nalipo. In Australia, for example, it is 16." },
            { text: "If you are under 18, or under the age of majority where you live, a parent or guardian must agree to these Terms with you." },
            { text: "You must give your real date of birth. It decides which features are open to you." },
            { text: "You must not have been convicted of a sexual offence against a child." },
            { text: "You must not have had an account closed by us for a serious breach, unless we agreed in writing that you may return." },
            { text: "The law must not prevent you from using Nalipo, for example under sanctions that apply to you." },
          ],
        },
        {
          type: "p",
          text: "If you use Nalipo for a business or other organisation, you confirm that you may accept these Terms on its behalf.",
        },
      ],
    },
    {
      id: "account-registration",
      heading: "Your account",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Give accurate information and keep it up to date." },
            { text: "Keep your password, email account and phone secure. You are responsible for what happens on your account, unless someone used it without your permission and through no fault of yours." },
            { text: `Tell us quickly at ${email} if you think someone else has used your account.` },
            { text: "Do not sell, rent, lend or share your account or username." },
            { text: "Do not pretend to be another person or organisation. We may change or reclaim a username that misleads people or infringes someone’s rights." },
            { text: "Do not open a new account to get around a suspension, a block or an age rule." },
          ],
        },
      ],
    },
    {
      id: "user-generated-content",
      heading: "Your content",
      blocks: [
        {
          type: "h3",
          text: "You keep your rights",
        },
        {
          type: "p",
          text: "You own what you create. These Terms do not transfer that ownership to us.",
        },
        {
          type: "h3",
          text: "The permission you give us",
        },
        {
          type: "p",
          text: "So that Nalipo can work, you give us a worldwide, non-exclusive, royalty-free licence to host, store, copy, change the size and format of, transmit and display your content on Nalipo, with your username, photo and caption, to the audience you chose. We may let the service providers named in the Privacy Policy do this for us. The licence does not allow us to sell your content or use it in advertising.",
        },
        {
          type: "p",
          text: "The licence ends when you delete the content or your account. It continues only for backup copies until they are overwritten, and for records we need for safety or that the law requires.",
        },
        {
          type: "h3",
          text: "The permission you give other people",
        },
        {
          type: "p",
          text: "People who can see your content may watch it and interact with it in Nalipo. They may share a link to a public video and save a copy for personal use. Copies of your videos that other people save carry the app’s mark and your username. We cannot recall copies that were saved before you deleted a video.",
        },
        {
          type: "h3",
          text: "What you promise when you post",
        },
        {
          type: "ul",
          items: [
            { text: "You made the content, or you have permission to use everything in it, including music, clips and pictures." },
            { text: "People who can be recognised in it agreed to appear where the law requires that, and a parent agreed for any child." },
            { text: "It follows these Terms, the Community Guidelines and the law." },
            { text: "If you were paid, or received something of value, to make it, you say so clearly in the caption." },
            { text: "If AI made or changed it so that people could take it for real, you turn on the AI label." },
          ],
        },
        {
          type: "callout",
          tone: "signal",
          title: "Original videos only",
          text: "Do not re-upload other people’s work or videos that carry another app’s watermark. Cropping, blurring or covering a watermark to get past the check is a breach of these Terms.",
        },
        {
          type: "p",
          text: "Nalipo is not a storage service. Keep your own copy of anything that matters to you. If you send us ideas or feedback, we may use them without owing you anything.",
        },
      ],
    },
    {
      id: "community-guidelines",
      heading: "Using Nalipo responsibly",
      blocks: [
        {
          type: "p",
          text: `The Community Guidelines (${guidelinesUrl}) say what is allowed in videos, profiles, comments, messages and lives. In addition, you must not:`,
        },
        {
          type: "ul",
          items: [
            { text: "break the law, or help or encourage someone else to do so;" },
            { text: "collect data from Nalipo with bots, scrapers or other automated tools, or use Nalipo’s content to train AI, without our written permission and that of the people who made it;" },
            { text: "use scripts to create accounts, follow, like, view, comment or message, or buy, sell or trade followers, likes or views;" },
            { text: "copy, change, sell or reverse engineer Nalipo, except where the law allows this and it cannot be excluded;" },
            { text: "use a modified app, or get around the watermark, quality, age, privacy, block or moderation controls;" },
            { text: "break into, overload, disrupt or test the security of Nalipo, or spread malware;" },
            { text: "collect or publish other people’s personal data;" },
            { text: "use other people’s content outside Nalipo in ways they or the law do not allow;" },
            { text: "send reports, copyright notices or appeals that you know are false." },
          ],
        },
        {
          type: "p",
          text: "In return, we give you a personal, non-exclusive, revocable permission to use the Nalipo app for as long as you follow these Terms.",
        },
      ],
    },
    {
      id: "live-streaming",
      heading: "Lives",
      blocks: [
        {
          type: "ul",
          items: [
            { term: "Age", text: "you must be 18 or over to host a live or appear in one on camera." },
            { term: "Hosts", text: "you are responsible for what your camera, microphone and shared screen show, and for running your live fairly. You can choose moderators, block words, slow or close comments, mute people and remove them." },
            { term: "Guests", text: "you are responsible for what you say and show on stage." },
            { term: "Screen sharing", text: "everything on your screen can be seen, including notifications. Close anything private first." },
            { term: "Adults-only lives", text: "limit who can watch. They do not allow nudity, sexual content or anything else the Community Guidelines forbid." },
            { term: "Other people’s work", text: "do not stream films, television, sport, concerts or games unless you have the right to do so." },
            { term: "Ending a live", text: "we may end a live at once if it breaks the rules or puts someone at risk." },
          ],
        },
        {
          type: "p",
          text: "Nalipo does not record lives or offer replays, but people watching may record them.",
        },
      ],
    },
    {
      id: "costs-and-recommendations",
      heading: "Costs, advertising and how videos are chosen",
      blocks: [
        {
          type: "p",
          text: "Nalipo is free. It has no paid advertising, subscriptions, gifts or purchases at present. If we add paid features, we will show the price and terms before you pay. Your mobile operator may charge you for data.",
        },
        {
          type: "p",
          text: "Discover chooses videos by topic, how new they are, whom you follow, what you have watched and what you asked for. With Gravity on, it also learns from how long you watch and what you comment on, share, save, like or hide. How people respond to a video decides how far it travels, and its creator can see how it is doing. Discover gives new creators a turn. Nobody can pay to be placed there. Hold any video to see why it is there. You can change your choices at any time.",
        },
        {
          type: "p",
          text: "Promote shows one of your public videos to more people in Discover for 1 to 7 days. It is free, and for people aged 18 and over. A reviewer looks at each video first and may refuse it, with a reason. We do not promise how many people it will reach: the number you see beforehand is how many came to Discover, not how many will watch. A promoted video always says so. You can stop at any time, and it stops by itself if the video is hidden or removed, or your account becomes private or is suspended.",
        },
      ],
    },
    {
      id: "moderation-reporting-enforcement",
      heading: "Reports, decisions and appeals",
      blocks: [
        {
          type: "p",
          text: "We do not check every post before it appears. We act on reports and on what we find ourselves.",
        },
        {
          type: "ul",
          items: [
            { term: "Report in the app", text: "use Report on a person, video, comment, message or live. We do not tell the other person who reported them." },
            { term: "Report by email", text: `anyone, with or without an account, can write to ${email}. Say what the content is and where to find it, why you think it is illegal or against the rules, and how to reach you.` },
            { term: "Review", text: "a person decides. Risks to children and to life come first. In the app, we tell the person who reported what we decided." },
            { term: "What we can do", text: "remove content, end a live, give a warning, suspend an account or, in serious or repeated cases, close it. We consider how serious the harm is, the context, and earlier breaches." },
            { term: "What you are told", text: "Settings › Account standing shows the rule and the reason for each decision about you, unless the law prevents us from saying." },
            { term: "Appeal", text: "you can ask a person to look again, in the app or by email. We aim to answer within 48 hours. If we were wrong, we undo the decision." },
          ],
        },
        {
          type: "p",
          text: "We may act first and explain later if someone is in danger, if the law requires it, or to stop an attack on Nalipo. Using our appeal process does not take away your right to go to a court or another body that can hear your complaint.",
        },
      ],
    },
    {
      id: "intimate-images",
      heading: "Intimate images shared without consent",
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "We remove them within 48 hours of a valid request",
          text: "This covers nude or sexual photos and videos of you that were posted without your consent, including fakes made or changed with AI. You do not need an account to ask.",
        },
        {
          type: "p",
          text: `Report the video, comment, message or live in the app, or write to ${email} with the subject “Intimate image removal”. Your request should include:`,
        },
        {
          type: "ol",
          items: [
            "Where the image or video is: a link, or the username and a description. Please do not attach the image itself.",
            "A short statement that you believe in good faith that it was posted without consent, with any detail that helps us confirm this.",
            "Your name and signature. Typing your full name is enough. If you are writing for someone else, say that they authorised you.",
            "How we can reach you.",
          ],
        },
        {
          type: "p",
          text: "Within 48 hours of a valid request we remove the content, and we make reasonable efforts to find and remove identical copies on Nalipo. We then tell you what we did. If the person shown is under 18, tell us, and we will treat it as a child safety emergency.",
        },
        {
          type: "p",
          text: "Free services can help stop images from spreading on other platforms: https://stopncii.org for adults, and https://takeitdown.ncmec.org for images taken before the person was 18.",
        },
      ],
    },
    {
      id: "intellectual-property",
      heading: "Copyright and other rights",
      blocks: [
        {
          type: "h3",
          text: "Reporting an infringement",
        },
        {
          type: "p",
          text: `If something on Nalipo uses your work without permission, write to ${email} with the subject “Copyright notice” and include:`,
        },
        {
          type: "ol",
          items: [
            "Your name, postal address, telephone number and email address.",
            "What the original work is.",
            "Where the copy is on Nalipo: a link, or the username and a description.",
            "A statement that you believe in good faith that the use is not authorised by the owner, its agent or the law.",
            "A statement that the information is accurate and, under penalty of perjury, that you are the owner or may act for the owner.",
            "Your physical or electronic signature.",
          ],
        },
        {
          type: "h3",
          text: "If your content was removed",
        },
        {
          type: "p",
          text: "If you believe this was a mistake, you may send a counter-notice to the same address. Include your name and contact details, what was removed and where it was, a statement under penalty of perjury that you believe in good faith it was removed by mistake, your consent to the jurisdiction of the courts where you live, and your signature. We pass it to the person who complained. We may restore the content after 10 to 14 working days unless they tell us that they have started a court case.",
        },
        {
          type: "p",
          text: "We close the accounts of people who repeatedly infringe. Knowingly false notices can make you liable for damages. Trade mark and other rights complaints can be sent to the same address.",
        },
        {
          type: "h3",
          text: "Our own rights",
        },
        {
          type: "p",
          text: "Nalipo’s software, design, name, wordmark and icon belong to MEBS or its licensors. You may refer to Nalipo truthfully, but may not use the Nalipo or MEBS names or logos in a way that suggests we endorse you. Some parts of the app use open-source software, which is covered by its own licences.",
        },
      ],
    },
    {
      id: "third-party-services",
      heading: "Other companies’ services",
      blocks: [
        {
          type: "p",
          text: "Nalipo relies on Supabase for accounts and storage, LiveKit for lives, and Google for optional sign-in, alerts and an on-device check. If you install Nalipo from Google Play, Google’s terms apply to your use of the store. Google is not a party to these Terms and is not responsible for Nalipo. Google Play is a trademark of Google LLC.",
        },
        {
          type: "p",
          text: "Links on profiles lead to websites we do not control. Be careful with any site that asks for your password or money.",
        },
      ],
    },
    {
      id: "availability-and-termination",
      heading: "Changes to Nalipo, suspension and ending",
      blocks: [
        {
          type: "ul",
          items: [
            { term: "Changes to Nalipo", text: "we may add, change or remove features, and release updates that you need to install to keep using Nalipo. If we close Nalipo, we will give reasonable notice where we can, so you can save your videos." },
            { term: "Ending by you", text: `you can stop using Nalipo at any time. To end this agreement, delete your account: ${deletionUrl}. Logging out or uninstalling leaves your account and content in place.` },
            { term: "Ending by us", text: "we may suspend or close your account if you seriously or repeatedly break these Terms, if the law requires it, or if it is needed to protect people or Nalipo. We tell you why and how to appeal, unless the law or someone’s safety prevents this." },
            { term: "Accounts under 13", text: "if you state that you are under 13, your account is closed and is deleted after 14 days, unless you ask us to correct the date." },
          ],
        },
        {
          type: "p",
          text: "Parts of these Terms that by their nature should continue, such as those on intellectual property, liability and disputes, continue after the agreement ends.",
        },
      ],
    },
    {
      id: "disclaimers-and-liability",
      heading: "Our responsibility to you",
      blocks: [
        {
          type: "callout",
          tone: "neutral",
          title: "Rights the law gives you",
          text: "Nothing in these Terms limits liability that cannot be limited by law, such as liability for death or personal injury caused by negligence, or for fraud. If you are a consumer, you keep all the mandatory rights you have where you live.",
        },
        {
          type: "p",
          text: "We work to keep Nalipo running and safe, with reasonable care. Beyond that, and as far as the law allows, Nalipo is provided “as is” and “as available”. We do not promise that it will always work, be free of errors, suit every device or keep every file.",
        },
        {
          type: "p",
          text: "People are responsible for what they post. We do not endorse user content or guarantee that it is accurate. Videos are not medical, legal, financial or safety advice. Do not rely on Nalipo in an emergency; call your local emergency number.",
        },
        {
          type: "p",
          text: "As far as the law allows, we are not liable for indirect or consequential loss, lost profits, lost data, what other users do, or events outside our reasonable control. Our total liability to you in connection with Nalipo is limited to £50 or what you paid us for Nalipo in the 12 months before the claim, whichever is greater.",
        },
        {
          type: "p",
          text: "If someone makes a claim against us because of your content, your lives or your breach of these Terms, you agree to cover the losses and reasonable costs this causes, except as far as we caused them. If you are a consumer, this applies only as far as the law allows.",
        },
      ],
    },
    {
      id: "disputes-and-law",
      heading: "Law and disputes",
      blocks: [
        {
          type: "p",
          text: `Please contact us first at ${email}. Most problems can be solved quickly.`,
        },
        {
          type: "p",
          text: "These Terms are governed by the laws of Sierra Leone, and its courts can hear disputes about them. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live, and you may bring a case in the courts there. These Terms do not require arbitration and do not ask you to give up any right to join a group claim.",
        },
      ],
    },
    {
      id: "changes-to-terms",
      heading: "Changes to these Terms and general points",
      blocks: [
        {
          type: "ul",
          items: [
            { term: "Changes", text: "we may update these Terms when Nalipo or the law changes. We update the date and version at the top. If a change matters, we tell you in the app or by email before it takes effect. If you do not agree, you can delete your account before then." },
            { term: "Severability", text: "if a court finds part of these Terms invalid, the rest still applies." },
            { term: "No waiver", text: "if we do not enforce a term straight away, we can still do so later." },
            { term: "Transfer", text: "you may not transfer this agreement. We may transfer it to a successor that runs Nalipo, without reducing your rights." },
            { term: "Whole agreement", text: "these Terms and the Community Guidelines are the whole agreement between you and us about Nalipo. Nobody else has rights under them." },
            { term: "Language", text: "if we publish a translation and it differs, the English version applies unless the law where you live says otherwise." },
          ],
        },
      ],
    },
    {
      id: "contact-and-trader",
      heading: "Contact and legal notices",
      blocks: [
        {
          type: "table",
          caption: "Trader information for Nalipo",
          headers: ["Item", "Detail"],
          rows: [
            ["Trader", `${operator} (MEBS)`],
            ["Google Play developer name", playName],
            ["App", `${nalipo.name} for ${nalipo.platform} · ${nalipo.packageId}`],
            ["Place of operation", location],
            ["Email for users, legal notices and authorities", email],
            ["Languages", "English"],
            ["Website", site.url],
            ["Community Guidelines", guidelinesUrl],
            ["Child safety standards", childSafetyUrl],
            ["Intimate image removal", intimateImagesUrl],
            ["Account deletion", deletionUrl],
          ],
        },
        {
          type: "p",
          text: `These Terms are effective ${nalipo.effective}. Version ${nalipo.version}.`,
        },
      ],
    },
  ],
};

export const nalipoDocs = {
  privacy: nalipoPrivacy,
  terms: nalipoTerms,
  guidelines: nalipoGuidelines,
} as const;
