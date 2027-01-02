import { nalipo } from "./nalipo";
import type { NalipoDoc } from "./nalipo-legal";
import { site } from "./site";

/*
 * Nalipo's Community Guidelines, including the published child safety standards that Google Play asks
 * social apps for (#child-safety). The headings cover every reason in the app's Report sheet.
 */

const email = site.email;
const termsUrl = `${site.url}${nalipo.termsPath}`;
const intimateImagesUrl = `${site.url}${nalipo.intimateImagesPath}`;

export const nalipoGuidelines: NalipoDoc = {
  kind: "guidelines",
  title: "Nalipo Community Guidelines",
  lede: `What is welcome on ${nalipo.name}, formerly ${nalipo.formerName}, and what is not. These rules apply to videos, comments, messages, profiles and lives, and to everyone.`,
  summary: [
    {
      title: "Protect young people",
      text: "Anything that sexualises, exploits or endangers a child is removed and reported to the authorities.",
    },
    {
      title: "Respect people",
      text: "No threats, hate, bullying or sharing of private details. Disagreeing is fine. Hounding someone is not.",
    },
    {
      title: "Be real",
      text: "Post your own work, label realistic AI, and do not deceive people for money, votes or attention.",
    },
    {
      title: "Speak up",
      text: "Press Report on a video, comment, message, live or person. We do not tell them who reported it.",
    },
  ],
  sections: [
    {
      id: "child-safety",
      heading: "Child safety standards",
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "Zero tolerance",
          text: `${nalipo.name}, published on Google Play by ${site.playDeveloper}, prohibits child sexual abuse and exploitation (CSAE) and child sexual abuse material (CSAM) in every part of the app, including private messages and lives.`,
        },
        {
          type: "p",
          text: "The following are never allowed:",
        },
        {
          type: "ul",
          items: [
            { text: "Sexual content involving anyone under 18, or that makes them look sexual. This includes drawings, AI-made images and text." },
            { text: "Grooming: building trust with a young person in order to abuse them, or asking them for sexual talk, intimate pictures, secrets or a private meeting." },
            { text: "Sextortion, trafficking, or offering, seeking or linking to abuse material." },
            { text: "Physical abuse, neglect, dangerous dares or bullying of a child." },
            { text: "Sharing where a child lives, goes to school or spends time." },
            { text: "Praising, excusing or making light of child abuse." },
          ],
        },
        {
          type: "h3",
          text: "How we prevent it",
        },
        {
          type: "p",
          text: "Accounts are for people aged 13 and over. From 13 to 17, only friends can send messages, hosting or appearing in a live on camera is off, and Nearby is off.",
        },
        {
          type: "h3",
          text: "How to report it",
        },
        {
          type: "ul",
          items: [
            { term: "In the app", text: "press Report and choose “Someone under 18 is at risk”. These reports go to the front of the queue." },
            { term: "By email", text: `write to ${email} with the subject “Child safety”. You do not need an account. This address is also the contact for Google Play, police and child protection bodies.` },
            { term: "Immediate danger", text: "call your local emergency number first." },
            { term: "Never copy or forward the material", text: "even as evidence. Tell us where it is." },
          ],
        },
        {
          type: "h3",
          text: "What we do",
        },
        {
          type: "p",
          text: "We review the report as a priority, remove the material, close the account, preserve what the law requires, and report to the competent authorities, including the National Center for Missing & Exploited Children (NCMEC) where that is the right channel. We cooperate with law enforcement and follow applicable child safety laws.",
        },
      ],
    },
    {
      id: "self-harm",
      heading: "Suicide, self-harm and eating disorders",
      blocks: [
        {
          type: "p",
          text: "Do not show, encourage, praise or explain ways to hurt yourself, end your life or starve yourself, and do not dare others to do so. Talking about hard times, grief and recovery is welcome.",
        },
        {
          type: "callout",
          tone: "neutral",
          title: "If you or someone near you is in danger",
          text: "Call your local emergency number now. You can also find a helpline in your country at https://findahelpline.com",
        },
      ],
    },
    {
      id: "violence",
      heading: "Violence, threats and dangerous acts",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Do not threaten anyone, call for violence or celebrate it." },
            { text: "Do not support or recruit for terrorist, violent extremist, hate or criminal groups." },
            { text: "Do not post gore, cruelty or serious injuries to shock people." },
            { text: "Do not show or encourage cruelty to animals." },
            { text: "Do not promote dares, stunts or challenges that could seriously hurt someone who copies them." },
            { text: "Do not take part in human trafficking, forced labour or people smuggling." },
          ],
        },
      ],
    },
    {
      id: "sexual-content",
      heading: "Nudity and sexual content",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "No nudity, pornography or sexual acts, including in lives for adults only." },
            { text: "No offering, asking for or advertising sexual services." },
            { text: "No unwanted sexual comments or messages." },
            { text: "Never share, or threaten to share, intimate images of someone without their consent. AI-made fakes count too." },
          ],
        },
        {
          type: "p",
          text: `If this has happened to you, we remove the images within 48 hours of a valid request: ${intimateImagesUrl}`,
        },
      ],
    },
    {
      id: "harassment-and-hate",
      heading: "Bullying, hate and harassment",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Do not attack or demean people for who they are, such as their race, ethnicity, tribe, nationality, religion, caste, disability, serious illness, sex, gender identity, sexual orientation or age." },
            { text: "Do not deny or praise genocide, slavery or other atrocities." },
            { text: "Do not bully, stalk, blackmail or humiliate someone, or send others to do it." },
          ],
        },
        {
          type: "p",
          text: "You may criticise ideas, public figures and institutions. Attacking private people is different.",
        },
      ],
    },
    {
      id: "privacy-of-others",
      heading: "Other people’s privacy",
      blocks: [
        {
          type: "p",
          text: "Do not post someone’s address, phone number, documents, bank details, medical information or private messages without their permission. Do not film people where they expect privacy, such as homes, bathrooms, changing rooms and hospitals. If someone asks you to take down a video of them, take the request seriously.",
        },
      ],
    },
    {
      id: "scams-and-spam",
      heading: "Scams, spam and fake activity",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Do not trick people out of money, passwords, codes or accounts." },
            { text: "Do not promise jobs, prizes, loans, investments or cures that are not real." },
            { text: "Do not post or send the same thing over and over." },
            { text: "Do not use bots or groups to fake followers, likes, views or comments, or trade them." },
            { text: "Do not pretend to be another person, brand or authority. Parody and fan accounts must say what they are." },
          ],
        },
      ],
    },
    {
      id: "misinformation",
      heading: "Harmful false information",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Do not spread false claims that could cause serious harm, such as dangerous health advice or false alarms during a disaster, an outbreak or unrest." },
            { text: "Do not mislead people about how, when or where to vote, who may vote, or the result of an election." },
            { text: "Do not edit or present real footage so that it deceives people about something important." },
          ],
        },
        {
          type: "p",
          text: "Being mistaken, sharing an opinion or arguing about politics is not a breach.",
        },
      ],
    },
    {
      id: "ai-made",
      heading: "Videos made with AI",
      blocks: [
        {
          type: "p",
          text: "Turn on the AI label when AI made or changed a person, a voice or a scene that people could take for real. Do not use AI to show a real person saying or doing something they did not, if it could deceive people or harm that person. Do not copy a private person’s face or voice without permission.",
        },
      ],
    },
    {
      id: "original-work",
      heading: "Original work",
      blocks: [
        {
          type: "p",
          text: "Nalipo is for original videos. Do not upload someone else’s work, or a copy that carries another app’s watermark. If you use part of something with permission, credit the person who made it. Use only music that you made or are allowed to use.",
        },
      ],
    },
    {
      id: "illegal-and-regulated-goods",
      heading: "Crime and restricted goods",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "Do not sell, offer or show people how to make or get illegal drugs, weapons, explosives, stolen or counterfeit goods, or fake documents." },
            { text: "Do not sell or promote alcohol, tobacco, vapes, prescription medicine or gambling." },
            { text: "Do not sell protected animals or anything made from them." },
            { text: "Do not teach people how to commit crimes or break into systems and accounts." },
          ],
        },
      ],
    },
    {
      id: "paid-content",
      heading: "Paid and promotional content",
      blocks: [
        {
          type: "p",
          text: "If someone paid you, gave you something or has a business link with you, say so clearly in the caption, for example “Paid partnership with”. Paid political promotion is not allowed. You are responsible for following the advertising laws that apply to you.",
        },
        {
          type: "p",
          text: "Promote, which sends your own video further in Discover, is free and for people aged 18 and over. Every rule here applies to a video you promote, and a reviewer looks at it first. If the answer is no, you are told why. That is not a penalty, and your video stays where it is.",
        },
      ],
    },
    {
      id: "lives-comments-messages",
      heading: "Lives, comments and messages",
      blocks: [
        {
          type: "ul",
          items: [
            { text: "All these rules apply in lives, comments, questions, polls and private messages." },
            { text: "Hosts must be 18 or over. They are responsible for what happens on their stage and should act when someone breaks the rules." },
            { text: "Do not stream while driving, or put yourself or others in danger to get attention." },
            { text: "Hosts and moderators may mute or remove people from a live, but may not use those tools to discriminate or harass." },
            { text: "Do not contact someone again after they blocked you or asked you to stop." },
          ],
        },
      ],
    },
    {
      id: "context",
      heading: "News, education and art",
      blocks: [
        {
          type: "p",
          text: "We consider context. Some things that would otherwise break these rules may stay if they clearly inform, teach, document or criticise, for example news reporting, history, health education or art. Explain the context in the video or caption. This never applies to sexual content involving children, to intimate images shared without consent, or to instructions for serious harm.",
        },
      ],
    },
    {
      id: "enforcement",
      heading: "Reports, decisions and appeals",
      blocks: [
        {
          type: "ol",
          items: [
            "Someone presses Report, or writes to us. Anyone can write, with or without an account.",
            "A person reviews it. Danger to children and danger to life go first.",
            "If a rule was broken, we may remove the content, end the live, give a warning, suspend the account or close it. Serious harm, such as child exploitation, can lead to closure the first time.",
            "The person concerned sees the rule and the reason in Settings › Account standing.",
            "They can appeal once, and a person looks again. We aim to answer within 48 hours.",
          ],
        },
        {
          type: "p",
          text: "Do not get around a decision by opening another account. Do not misuse reports to silence people who have broken no rule.",
        },
        {
          type: "p",
          text: `If you cannot use the app, write to ${email}. These guidelines are part of the Terms of Service: ${termsUrl}`,
        },
      ],
    },
  ],
};
