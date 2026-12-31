import { CONTENT_LIMITS } from "./content-limits";
import { researchStudies } from "./research-studies";

export const caseStudyLimits = CONTENT_LIMITS;

export type StudyMedia = {
  kind: "image" | "video";
  src: string;
  width: number;
  height: number;
  alt: string;
  poster?: string;
};

type StudySection = {
  id: string;
  label: string;
  title: string;
  paragraphs: string[];
  media: StudyMedia[];
  /** Portrait closeups shown two-up after the wide boards. */
  pairs?: StudyMedia[][];
};

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  meta: { label: string; value: string }[];
  numbers: { value: string; unit?: string; detail: string }[];
  hero: StudyMedia;
  heroNote: string;
  /** Optional line under the title. */
  subtitle?: string;
  /** Square companions shown beside the hero, two-up. */
  heroPair?: StudyMedia[];
  /** Optional external reference link (e.g. companion Figma file). */
  externalLink?: { label: string; href: string };
  sections: StudySection[];
};

const mediavaultBoards = {
  signUp: "/case-studies/medivault/01-03-sign-up.webp",
  setup: "/case-studies/medivault/04-06-setup-vault.webp",
  first: "/case-studies/medivault/07-09-first-value.webp",
  find: "/case-studies/medivault/10-12-find-and-share.webp",
  share: "/case-studies/medivault/13-15-sharing-success.webp",
  inform: "/case-studies/medivault/16-18-stay-informed.webp",
  account: "/case-studies/medivault/19-21-manage-account.webp",
} as const;

const tijarahBoards = {
  account: "/case-studies/tijarah/01-create-account.webp",
  preferences: "/case-studies/tijarah/02-trading-preferences.webp",
  fund: "/case-studies/tijarah/03-fund-account.webp",
  overview: "/case-studies/tijarah/04-overview.webp",
  terminal: "/case-studies/tijarah/05-trade-terminal.webp",
  review: "/case-studies/tijarah/06-review-order.webp",
  filled: "/case-studies/tijarah/07-order-filled.webp",
  wallet: "/case-studies/tijarah/08-wallet.webp",
  performance: "/case-studies/tijarah/09-performance.webp",
  settings: "/case-studies/tijarah/10-settings.webp",
} as const;

const board = {
  mediavault: { width: 3200, height: 2280 },
} as const;

export const caseStudies: Record<string, CaseStudy> = {
  "product-ui-01": {
    slug: "product-ui-01",
    eyebrow: "Hospital System",
    title: "MediVault — Hospital & Patient Records",
    description:
      "A phone vault for patients in Kenya. Twenty-one screens, seven flows, and a doctor link that needs no app.",
    meta: [
      { label: "Role", value: "Lead Product Designer" },
      { label: "Scope", value: "Mobile App · Doctor Web Share · Motion" },
      { label: "Flows", value: "21 Screens · 7 End-to-End Flows" },
      { label: "Market", value: "Kenya (+254)" },
    ],
    numbers: [
      { value: "21", detail: "Screens across 7 core patient flows" },
      {
        value: "2",
        unit: "steps",
        detail: "To share records. Windows are 24h, 7d, 30d, or until you stop",
      },
      { value: "0", detail: "Apps for the doctor. The link is medivault.co.ke/s/…" },
      { value: "1", unit: "min", detail: "Face ID auto-lock, with a log of every view" },
    ],
    hero: {
      kind: "video",
      src: "/case-studies/medivault/medivault-demo.mp4",
      poster: "/case-studies/medivault/medivault-poster.webp",
      width: 1280,
      height: 1280,
      alt: "MediVault motion prototype. Hemoglobin counts up to 13.8 g/dL, six months of trend bars draw in, and a provider share ends on Secure link sent.",
    },
    heroNote: "Motion prototype: lab result readout, 6-month trend, and secure link share.",
    sections: [
      {
        id: "problem",
        label: "01 Problem & Context",
        title: "Paper slips, chat PDFs, clinic-locked charts",
        paragraphs: [
          "A patient in Kenya still walks in with a paper lab slip, a PDF in WhatsApp, or a history that never left the last clinic. Savannah Health Clinic, Lakeview Imaging, and Kilifi Health Centre each keep their own file. Allergies and past tests get explained again at the desk.",
          "MediVault puts that history on the patient’s phone. A doctor reads only the records the patient picks, from a link, without installing anything.",
        ],
        media: [],
      },
      {
        id: "onboarding",
        label: "02 Onboarding & Privacy",
        title: "Phone first, then the vault",
        paragraphs: [
          "Sign-up starts on a +254 number. A Safaricom line validates before the 6-digit code goes out, and a passkey is the other way in. The name stored is the one the clinic already has on file, so later records can match.",
          "Blood group and allergies wait. The name step says they can be added from the profile, or the clinic can fill them in. Face ID opens the vault. On a shared phone it locks after 1 minute away. The first home screen offers a clinic connection, a paper scan, or a PDF, and tells the patient that nobody else can see a record until they share it.",
        ],
        media: [
          {
            kind: "image",
            src: mediavaultBoards.signUp,
            ...board.mediavault,
            alt: "MediVault welcome, a +254 phone field marked as a valid Safaricom number, and a 6-digit code.",
          },
          {
            kind: "image",
            src: mediavaultBoards.setup,
            ...board.mediavault,
            alt: "Name and date of birth with blood group deferred, Face ID with a 1-minute lock, and an empty vault.",
          },
        ],
      },
      {
        id: "labs",
        label: "03 Plain-Language Labs",
        title: "Twenty-four records, then a number you can read",
        paragraphs: [
          "Connecting Savannah Health Clinic brings in 24 records from 3 clinics: Savannah, Lakeview Imaging, and Kilifi Health Centre. The split is Labs 9, Visits 7, Prescriptions 5, Imaging 3. The list filters on those four, and search covers tests, doctors, and clinics.",
          "A complete blood count is written out. Hemoglobin 13.8 g/dL sits on a bar from 13.5 to 17.5 and is marked Normal, next to the last four tests. White cells 6.2 and platelets 248 carry their own ranges. Share with a doctor is on that same screen.",
        ],
        media: [
          {
            kind: "image",
            src: mediavaultBoards.first,
            ...board.mediavault,
            alt: "24 records found from 3 clinics, the vault home, and a records list filtered into labs, visits, prescriptions, and imaging.",
          },
          {
            kind: "image",
            src: mediavaultBoards.find,
            ...board.mediavault,
            alt: "Hemoglobin 13.8 g/dL on its normal range, then the two-step share with Dr. Grace Achieng.",
          },
        ],
      },
      {
        id: "sharing",
        label: "04 Time-Boxed Sharing",
        title: "Two steps, then a link with an end date",
        paragraphs: [
          "Sharing is two steps. The first picks the person: Dr. Grace Achieng, Dr. Brian Otieno, Amina Hassan at Kilifi Pharmacy, or a doctor who is not in the list. Someone unlisted gets an SMS. The screen says no app is needed on their side.",
          "The second step picks the records and the window: 24 hours, 7 days, 30 days, or until the patient stops it. Two records shared with Dr. Achieng end Mon 23 Nov, 9:41 am. She opens medivault.co.ke/s/7KX2-Q9 in a browser, sees the sulfa-drug allergy at the top, and can download the blood count and the amoxicillin note. Every open or download is logged. Stop, on the access list, ends it immediately.",
        ],
        media: [
          {
            kind: "image",
            src: mediavaultBoards.share,
            ...board.mediavault,
            alt: "Share confirmation for Dr. Grace Achieng, people with access and a Stop control, and the doctor page at medivault.co.ke/s/7KX2-Q9.",
          },
        ],
      },
      {
        id: "recovery",
        label: "05 Lost-Phone Recovery",
        title: "What the doctor opened, and a lost phone",
        paragraphs: [
          "Notifications say when Dr. Achieng opened the blood count, when a lipid result arrived above range, and when Kilifi Pharmacy’s access ended on its own. An appointment at Nyali Family Practice can carry the two records already shared until 23 Nov, so the visit does not start from a blank chart.",
          "Health basics stay on the profile: blood group O+, an allergy to sulfa drugs, and an emergency contact. They show at the top of a record only when the patient includes them in a share. If the phone is gone, recovery is three steps. Verify the new number, confirm the date of birth and Patient ID, then Savannah Health Clinic confirms the account within one working day.",
        ],
        media: [
          {
            kind: "image",
            src: mediavaultBoards.inform,
            ...board.mediavault,
            alt: "Notifications that a doctor opened a record, an appointment with two records attached, and health basics on the profile.",
          },
          {
            kind: "image",
            src: mediavaultBoards.account,
            ...board.mediavault,
            alt: "Blood group and allergies, a 1-minute auto-lock, and the three-step flow for a lost number.",
          },
        ],
      },
    ],
  },
  "fotoally-visuals": {
    slug: "fotoally-visuals",
    eyebrow: "Tijarah Hub",
    title: "TijaraHub — Retail Trading Platform",
    description:
      "A retail terminal for Kenya. Ten desktop views, shilling funding at a locked rate, and dollar risk on the ticket before the order is sent.",
    meta: [
      { label: "Role", value: "Lead Product Designer" },
      { label: "Scope", value: "Web Terminal · Onboarding · Wallet · Analytics" },
      { label: "Surfaces", value: "10 Core Views · Interactive Order Guardrail" },
      { label: "Market", value: "Kenya (KES → USD)" },
    ],
    numbers: [
      { value: "10", detail: "Core desktop surfaces, from the account form to performance" },
      {
        value: "5",
        unit: "steps",
        detail: "To fund and trade. About 5 minutes, with a demo balance before verification",
      },
      { value: "0", unit: "KES", detail: "Mobile-money deposit fee. The FX rate locks on screen" },
      {
        value: "48",
        unit: "ms",
        detail: "Fill confirmation, with the Balanced check under 2% of equity",
      },
    ],
    hero: {
      kind: "image",
      src: tijarahBoards.overview,
      width: 2880,
      height: 2360,
      alt: "TijaraHub overview. Portfolio value, buying power labeled as equity minus margin, a four-class allocation, and the London–New York overlap in East Africa Time.",
    },
    heroNote: "Overview: portfolio value, buying power, four asset classes, and EAT market overlap.",
    sections: [
      {
        id: "problem",
        label: "01 Problem & Context",
        title: "The rate and the risk show up too late",
        paragraphs: [
          "Retail traders in Kenya often work in a terminal built for somewhere else. The KES-to-USD conversion is a fee discovered at the deposit, and the order ticket shows the dollar risk only after the trade is filled.",
          "TijaraHub takes the deposit in shillings, locks the rate on the funding screen, and puts margin, pip value, and risk on the ticket before the order is sent.",
        ],
        media: [],
      },
      {
        id: "onboarding",
        label: "02 Onboarding & Risk",
        title: "Shillings in, and a risk default that configures the ticket",
        paragraphs: [
          "Setup is five steps. The account screen says about 5 minutes, and the account can trade on a demo balance until identity is verified. Step 4 is not a label. Careful caps one trade under 1% of the balance at 1:20. Balanced, the suggested profile, caps it at 1–2% and 1:50. Bold goes up to 5% at 1:100. That choice sets the leverage limit and the default stop.",
          "Step 5 is the deposit. Mobile money is instant and the fee is KES 0. KES 129,400 converts to $1,000.00 at 129.40, and the rate stays locked on a countdown. A bank transfer is free and slower. A card is instant at 1.5%.",
        ],
        media: [
          {
            kind: "image",
            src: tijarahBoards.account,
            width: 2880,
            height: 1800,
            alt: "TijaraHub create-account, step 1 of 5, with a note that a demo balance is available until verification.",
          },
          {
            kind: "image",
            src: tijarahBoards.preferences,
            width: 2880,
            height: 2000,
            alt: "Trading preferences. Careful at 1:20, Balanced at 1:50, and Bold at 1:100, each with a cap on one trade.",
          },
          {
            kind: "image",
            src: tijarahBoards.fund,
            width: 2880,
            height: 2000,
            alt: "Fund the account. KES 129,400 converts to $1,000.00 at a locked rate, with a KES 0 mobile-money fee.",
          },
        ],
      },
      {
        id: "terminal",
        label: "03 Portfolio & Terminal",
        title: "Equity, buying power, and the ticket before you send it",
        paragraphs: [
          "The overview keeps portfolio value separate from buying power, and buying power is labeled equity minus margin in use. Allocation is four classes: forex, commodities, indices, and cash. A markets chip counts down the London–New York overlap in East Africa Time.",
          "The trade ticket shows the book, a 0.6 pip spread, margin required, pip value, risk to the stop, reward to the target, and commission before the button. A line on the ticket warns when US CPI is close to printing and spreads on USD pairs may widen.",
        ],
        media: [
          {
            kind: "image",
            src: tijarahBoards.overview,
            width: 2880,
            height: 2360,
            alt: "TijaraHub overview with portfolio value, buying power, four-class allocation, and the London–New York session overlap.",
          },
          {
            kind: "image",
            src: tijarahBoards.terminal,
            width: 2880,
            height: 2696,
            alt: "EUR/USD trade ticket with order-book depth, margin, pip value, stop risk, target reward, and a US CPI spread note.",
          },
        ],
      },
      {
        id: "guardrails",
        label: "04 Risk Guardrails",
        title: "The review recalculates while the price ticks",
        paragraphs: [
          "The review stays open on a live EUR/USD price. Entry, margin required, risk as a share of equity, and buying power after the order move with each tick. The stop and the target are one bar: 1.0830 against 1.0920, reward-to-risk 1.8:1. The Balanced check reads under 2% of equity at risk. On this ticket the risk is 0.66% of equity, margin is $2,172.40, and buying power left after the order is $27,721.27.",
          "The fill confirms in 48 ms. One lot at 1.0862, no slippage, with an alert if price comes within 5 pips of the stop or the target.",
        ],
        media: [
          {
            kind: "video",
            src: "/case-studies/tijarah/tijarah-demo.mp4",
            poster: "/case-studies/tijarah/tijarah-poster.webp",
            width: 2880,
            height: 1280,
            alt: "TijaraHub motion prototype. The EUR/USD review recalculates entry, margin, risk, and buying power as the price ticks.",
          },
          {
            kind: "image",
            src: tijarahBoards.review,
            width: 2880,
            height: 1800,
            alt: "Review order for EUR/USD. Reward-to-risk 1.8:1 and a Balanced-profile check that risk stays under 2% of equity.",
          },
          {
            kind: "image",
            src: tijarahBoards.filled,
            width: 2880,
            height: 1800,
            alt: "Order filled in 48 ms at 1.0862, with a 5-pip alert on the stop and the target.",
          },
        ],
      },
      {
        id: "wallet",
        label: "05 Wallet & Security",
        title: "Both currencies, the last 12 weeks, and who is signed in",
        paragraphs: [
          "The wallet prints equity twice: $48,215.60 and KES 6,239,098.64 at 129.40. Cards sit in a sleeve — USD trading, travel, virtual, and a KES wallet — and you pull one forward to read it. Mobile money stays the default deposit, still at a KES 0 fee.",
          "Performance is a 12-week grid of trading days, each dot sized to that day’s result, plus profit split by the three East Africa Time sessions: London, New York, and Asia. Settings keep two-factor authentication on, a withdrawal allow-list of two saved destinations, and the devices signed in from Nairobi and Mombasa. A new ticket defaults to 1:50 and a stop 30 pips away.",
        ],
        media: [
          {
            kind: "image",
            src: tijarahBoards.wallet,
            width: 2880,
            height: 2342,
            alt: "Wallet with equity in USD and KES, a pull-out card sleeve, and mobile money as the default funding method.",
          },
          {
            kind: "image",
            src: tijarahBoards.performance,
            width: 2880,
            height: 2360,
            alt: "Performance with a 12-week trading-day grid and profit by London, New York, and Asia sessions in East Africa Time.",
          },
          {
            kind: "image",
            src: tijarahBoards.settings,
            width: 2880,
            height: 3242,
            alt: "Settings with two-factor authentication, a withdrawal allow-list, and active sessions in Nairobi and Mombasa.",
          },
        ],
      },
    ],
  },
  "loose-cut": {
    slug: "loose-cut",
    eyebrow: "Brand Identity",
    title: "Loose Cut — Podcast Brand Identity",
    subtitle: "Unfiltered podcast identity — guidelines, key visual, and merch.",
    description:
      "A brand system for a Nairobi podcast. A 42-page guidelines book, four color pillars, and the LC mark across merch, social, and print.",
    meta: [
      { label: "Role", value: "Brand Identity Designer" },
      { label: "Scope", value: "Identity System · Guidelines · Merch · Social" },
      { label: "System", value: "42-Page Brand Book · Nairobi Podcast" },
      { label: "Category", value: "Brand Identity" },
    ],
    numbers: [
      { value: "42", unit: "+", detail: "Pages in the Brand Guidelines, through the business-card board" },
      { value: "4", detail: "Palette pillars: Splice Red, Black Leader, Jump Cut, Raw Stock" },
      { value: "6", detail: "Print and merch applications: caps, cups, jackets, totes, letterheads, cards" },
      { value: "1", detail: "LC mark, from a stamp to a repeating grid and the halftone key visual" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/loose-cut/03-brand-guidelines-cover.webp",
      width: 3840,
      height: 2160,
      alt: "Loose Cut Brand Guidelines cover on Splice Red. White wordmark, the LC monogram, and the line Unfiltered Uncut Unmuted.",
    },
    heroPair: [
      {
        kind: "image",
        src: "/case-studies/loose-cut/01-hero-mic.webp",
        width: 5336,
        height: 5336,
        alt: "Square lockup. A black condenser microphone between Loose and Cut on Splice Red.",
      },
      {
        kind: "image",
        src: "/case-studies/loose-cut/02-key-visual-poster.webp",
        width: 6004,
        height: 6004,
        alt: "Halftone portrait cutting through a giant red LC mark, with the line Where the unfinished becomes the story.",
      },
    ],
    heroNote: "Guidelines cover, mic lockup, and halftone key visual.",
    sections: [
      {
        id: "voice",
        label: "01 Positioning & Voice",
        title: "Built from the editing room out",
        paragraphs: [
          "Loose Cut is a Nairobi podcast. The conversations are with musicians, creatives, and street voices, and the identity keeps the rough edge instead of sanding it down after the record.",
          "The guidelines cover runs three words down the margin: Unfiltered, Uncut, Unmuted. The key visual finishes the sentence. Where the unfinished becomes the story.",
        ],
        media: [],
      },
      {
        id: "system",
        label: "02 Color & Pattern",
        title: "One cut-frame mark, four locks",
        paragraphs: [
          "The mark is an LC monogram in a cut frame, the C sliced the way a jump cut slices a take. Logo on color locks it for contrast: red on Black Leader, red on Raw Stock, black on Jump Cut, and white on Splice Red. The board’s rule is maximum contrast against the ground.",
          "Secondary colors are tonal ramps of those four pillars. The pattern tiles the monogram into grids. The guidelines call the tiles a rhythm taken from conversation and from audio production: supporting graphics that carry the mark past the logo.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/loose-cut/04-logo-on-color.webp",
            width: 3840,
            height: 2160,
            alt: "Logo on color. The LC mark in red on black, red on white, black on Jump Cut pink, and white on Splice Red.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/05-secondary-colors.webp",
            width: 3840,
            height: 2160,
            alt: "Secondary color ramps for Splice Red, Black Leader, Jump Cut, and Raw Stock.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/06-brand-patterns.webp",
            width: 3840,
            height: 2160,
            alt: "Brand patterns. Modular grids of the LC monogram in Splice Red and Jump Cut.",
          },
        ],
      },
      {
        id: "presence",
        label: "03 Photo & Social",
        title: "The recording room, then the feed",
        paragraphs: [
          "Image style is high-contrast studio portraiture and the Nairobi recording room, shot like the session rather than a campaign still.",
          "Social is a feed system. Posts share the type, the four colors, and the mark, so a grid reads as Loose Cut before the caption does.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/loose-cut/07-image-style.webp",
            width: 3840,
            height: 2160,
            alt: "Image style. Studio portraits and the Nairobi podcast recording room.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/08-social-media-posts.webp",
            width: 3840,
            height: 2160,
            alt: "Social media posts. An Instagram feed system built from the Loose Cut mark and palette.",
          },
        ],
      },
      {
        id: "merch",
        label: "04 Apparel & Merch",
        title: "What leaves the studio",
        paragraphs: [
          "Six physical applications carry the same mark. Caps are white and Splice Red, embroidered. Cups use the LC pattern for the studio and for events. Jackets are puffers in Splice Red, Raw Stock white, and Black Leader. Totes are red and canvas.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/loose-cut/09-baseball-cap.webp",
            width: 3840,
            height: 2160,
            alt: "Baseball caps in white and Splice Red with an embroidered Loose Cut mark.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/10-cups.webp",
            width: 3840,
            height: 2160,
            alt: "Studio and event cups printed with the LC pattern.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/11-jackets.webp",
            width: 3840,
            height: 2160,
            alt: "Puffer jackets in Splice Red, Raw Stock white, and Black Leader.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/12-tote-bags.webp",
            width: 3840,
            height: 2160,
            alt: "Red and canvas tote bags with the Loose Cut mark.",
          },
        ],
      },
      {
        id: "print",
        label: "05 Print Collateral",
        title: "The page you hand someone",
        paragraphs: [
          "The letterhead is the official page for formal communication: partnership proposals, sponsorship requests, contracts, press releases, and internal documents. The folder on the board carries “Where the unfinished becomes the story,” set for Sauti Soul Studio and Loose Cut Nairobi.",
          "Business cards run the four pillars: Jump Cut pink, Black Leader, Splice Red, and Raw Stock. Same mark, small enough to leave on a table.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/loose-cut/13-letterheads.webp",
            width: 3840,
            height: 2160,
            alt: "Letterhead and folder for Sauti Soul Studio and Loose Cut Nairobi, with the line Where the unfinished becomes the story.",
          },
          {
            kind: "image",
            src: "/case-studies/loose-cut/14-business-cards.webp",
            width: 3840,
            height: 2160,
            alt: "Business cards in Jump Cut pink, Black Leader, Splice Red, and Raw Stock.",
          },
        ],
      },
    ],
  },
  "patikana-farm": {
    slug: "patikana-farm",
    eyebrow: "Product",
    title: "Patikana Farm — Direct Farm-to-Shop Marketplace",
    subtitle: "Direct farm-to-shop marketplace with M-Pesa escrow and live delivery.",
    description:
      "A farm-to-shop app for Kenya. Shops order from verified farmers, pay by M-Pesa into escrow, and release the payment on delivery.",
    meta: [
      { label: "Role", value: "Lead Product Designer" },
      { label: "Scope", value: "iOS & Android Product · Escrow Checkout · Live Logistics" },
      { label: "Flows", value: "18 Screens · 6 End-to-End Flows" },
      { label: "Market", value: "Kenya (+254 · M-Pesa)" },
    ],
    numbers: [
      { value: "6", detail: "Flows, from onboarding through the escrow payout" },
      { value: "0", detail: "Brokers between a verified farmer and a neighborhood shop" },
      { value: "1", unit: "%", detail: "Service fee, shown on the ticket. M-Pesa holds the payment until delivery" },
      { value: "2", detail: "Roles in one app: Farmer and Shop. Either can be switched later" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/patikana-farm/01-onboarding-story.webp",
      width: 3200,
      height: 2120,
      alt: "Patikana Farm onboarding. Splash, a Limuru harvest, and Mama Zawadi with plantain in Kakamega.",
    },
    heroNote: "Onboarding splash and harvest story.",
    sections: [
      {
        id: "context",
        label: "01 Context & Problem",
        title: "The crate changes hands too many times",
        paragraphs: [
          "A neighborhood shop buying fresh produce in Kenya still sits at the end of a chain. Brokers sit between the farm and the counter. Prices move, and the harvest date is something you are told, not something you can see.",
          "The farmer waits on the other side of that chain. Patikana Farm is the direct line: a shop orders from a named farm, pays into escrow, and the payment moves only when the delivery is confirmed.",
        ],
        media: [],
      },
      {
        id: "onboarding",
        label: "02 Onboarding & Roles",
        title: "A face, a county, then a role",
        paragraphs: [
          "The story opens on the people. Wanjiru in Limuru has 40 kg of carrots ready. Mama Zawadi grows plantain in Kakamega, and the screen says every farmer is verified. The shop sees the hands and the county before it sees a catalog.",
          "Then the app asks who you are. I’m a farmer, or I run a shop. A shop is set up on a +254 M-Pesa number, confirmed with a 4-digit SMS code. The same app holds both roles, and the choice can be changed later.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/patikana-farm/02-role-verification.webp",
            width: 3200,
            height: 2120,
            alt: "Role picker for farmer or shop, shop setup on a +254 M-Pesa number, and a 4-digit SMS code.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/patikana-farm/07-detail-farmer-trust.webp",
              width: 780,
              height: 1688,
              alt: "Mama Zawadi, plantain in Kakamega, on the screen Know the hands that grow your stock.",
            },
            {
              kind: "image",
              src: "/case-studies/patikana-farm/08-detail-role-picker.webp",
              width: 780,
              height: 1688,
              alt: "Fair prices, paid on delivery. Choose I’m a farmer or I run a shop.",
            },
          ],
        ],
      },
      {
        id: "discovery",
        label: "03 Discovery & Profiles",
        title: "Farms near the shop, with a harvest date",
        paragraphs: [
          "Home opens with distance. 32 farms near you have fresh stock, within 30 km in Kiambu. Produce is listed by crop, and each farm shows how far it is. Wanjiru’s Farm is 12 km away in Limuru. Amina’s Greenhouse is 8 km.",
          "A profile is the trust screen. Wanjiru Kamau is verified: 4.9 from 86 shop orders, 6 years farming, deliveries on Tue · Fri. This week’s harvest is priced in the unit you buy: carrots at KES 60/kg, tomatoes at KES 3,200 a crate, eggs at KES 420 a tray. The order starts from what is actually ready.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/patikana-farm/03-discovery-profile.webp",
            width: 3200,
            height: 2120,
            alt: "Home with 32 farms nearby, find-farmers search, and Wanjiru Kamau’s profile in Limuru, Kiambu.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/patikana-farm/09-detail-farmer-profile.webp",
              width: 780,
              height: 1688,
              alt: "Wanjiru Kamau’s profile. 4.9 rating, 86 shop orders, 6 years farming, deliveries Tue · Fri.",
            },
            {
              kind: "image",
              src: "/case-studies/patikana-farm/10-detail-connection-order.webp",
              width: 780,
              height: 1688,
              alt: "You’re connected. Order builder for carrots, tomatoes, eggs, and avocados.",
            },
          ],
        ],
      },
      {
        id: "checkout",
        label: "04 Chat & Escrow",
        title: "Agree the dawn harvest, then hold the money",
        paragraphs: [
          "Once a shop connects, the order is built from this week’s harvest: 40 kg of carrots, 2 crates of tomatoes, 10 trays of eggs. The chat is the negotiation. The shop asks if Tuesday works. Wanjiru answers that she will harvest at dawn and deliver before 10 AM. The same thread carries an order draft for 3 items, KES 13,000, delivery Tue, Oct 20.",
          "Checkout totals KES 13,580.00. The lines are on the ticket: produce, KES 450 for 12 km, and a service fee of 1% (KES 130). Pay with an M-Pesa STK push, a debit card, or pay on delivery. The app holds the payment and releases it to Wanjiru only after the shop confirms. The prompt says check your phone: PATIKANAFARM, KES 13,580, to +254 712 345 480. When the PIN is in, the receipt is Payment secured, order #PF-2041, M-Pesa ref SJK7Q2M4XP.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/patikana-farm/04-connect-chat-checkout.webp",
            width: 3200,
            height: 2120,
            alt: "Connected order builder, farmer chat with an inline order draft, and checkout at KES 13,580.00.",
          },
          {
            kind: "image",
            src: "/case-studies/patikana-farm/05-mpesa-escrow-tracking.webp",
            width: 3200,
            height: 2120,
            alt: "M-Pesa prompt for KES 13,580, payment secured receipt #PF-2041, and a live map arriving 9:55 AM.",
          },
        ],
      },
      {
        id: "delivery",
        label: "05 Delivery & Release",
        title: "Five stages, then the split",
        paragraphs: [
          "The map runs from Wanjiru’s Farm to Anzar Fresh Mart. Order #PF-2041 is 4 km out, arriving 9:55 AM, with driver David Mwangi in pickup KDA 482Q. The timeline has five stages: payment secured, Wanjiru confirmed, harvested and packed, out for delivery, delivered.",
          "When the shop confirms, one button releases the escrow. KES 13,000 goes to Wanjiru. KES 450 goes to David for the delivery. The rating stays on the harvest — fresh produce, on time, well packed, fair price — and home returns to the farms that still have stock this week.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/patikana-farm/06-delivery-release.webp",
            width: 3200,
            height: 2120,
            alt: "Live delivery timeline, a rating that releases KES 13,000 to the farmer and KES 450 to the driver, and the home loop.",
          },
        ],
      },
    ],
  },
  "synthetic-data": {
    slug: "synthetic-data",
    eyebrow: "Product",
    title: "Synthetic Data — Enterprise AI Training Data Console",
    subtitle: "Enterprise console for licensing and commissioning verified AI datasets.",
    description:
      "An enterprise console for licensing synthetic training data or commissioning a custom run, with eval gates, human review, and SHA-256 provenance.",
    meta: [
      { label: "Role", value: "Lead Product Designer" },
      { label: "Scope", value: "Enterprise Web Console · Data Viz · Governance · API" },
      { label: "Surfaces", value: "14 Core Screens · Full Lifecycle" },
      { label: "Standard", value: "SOC 2 Type II · HIPAA · GDPR" },
    ],
    numbers: [
      { value: "14", detail: "Console surfaces, from onboarding to S3 and GCS shard delivery" },
      { value: "63", detail: "Public eval benchmarks checked. Overlap on the report is 0.00%" },
      { value: "96", detail: "Delivery shards, each with its own SHA-256 and SSE-KMS" },
      { value: "4", detail: "Roles with spend caps: Admin, Buyer, Reviewer, and Legal" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/synthetic-data/01-onboarding.webp",
      width: 2880,
      height: 2000,
      alt: "Synthetic Data onboarding. Orange dithered CRT beside step 3 of 5, choosing modalities.",
    },
    heroNote: "Onboarding step 3: 2.1B rows delivered, 99.2% decontaminated, SOC 2 Type II.",
    sections: [
      {
        id: "overview",
        label: "01 Console Overview",
        title: "The day, and the row that failed",
        paragraphs: [
          "The overview is the operating picture. 1.84M rows today across 23 jobs, each with a live sparkline. A callout sits on the timeline at 11:05: contamination fail, and that job is quarantined.",
          "Active jobs stay on the same screen. Needs you (3) is the short list of approvals that are waiting on a person, answered inline instead of in a separate inbox.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/synthetic-data/02-overview-console.webp",
            width: 2880,
            height: 2000,
            alt: "Overview console. 1.84M rows today across 23 jobs, a contamination-fail quarantine, and three inline approvals.",
          },
        ],
      },
      {
        id: "catalog",
        label: "02 Catalog & Requests",
        title: "Inspect a dataset, or commission one",
        paragraphs: [
          "The catalog opens a set you can read before you license it. Multi-step code reasoning traces v4.2 is 6.2M rows and 41.8 GB, with a table and JSON preview of traces that pass their tests. Beside it: a reasoning-steps histogram, the language split, license tiers, quality at 96.1/100, and the Provenance Passport.",
          "A custom run is a request, not a form that disappears. REQ-0412 is step 3 of 5, for 250,000 rows, with the scenario mix drawn as a bar. The estimate updates on the dark card, from $7,250 to $6,250, and four quality gates are already on.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/synthetic-data/03-dataset-catalog.webp",
            width: 2880,
            height: 2000,
            alt: "Dataset catalog for multi-step code reasoning traces v4.2, with preview, histogram, language split, and a provenance passport.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/04-new-data-request.webp",
            width: 2880,
            height: 2000,
            alt: "Custom data request REQ-0412 for 250,000 rows, a live estimate from $7,250 to $6,250, and four quality gates.",
          },
        ],
      },
      {
        id: "generation",
        label: "03 Generation & QA",
        title: "GPUs, a score, then a person",
        paragraphs: [
          "Generation is a rate, a cost, and a pipeline. 18.2K rows a minute, 1,140 GPU-hours, a 94.6% judge pass rate. Six stages are marked along the job. The schedule is 96 H-class GPUs across 24 hours, and the terminal streams the log as rows land.",
          "JOB-2290 scores 95.3/100. Judge and clinician agree at κ 0.82. Near-duplicates are 0.4%. PII hits are 0. Overlap with public benchmarks is 0.00% across 63 sets. The report draws that as a five-axis radar, fine-tune lift bars, a specialty heatmap, and the automated checks.",
          "What the judge cannot close goes to the queue. 2,140 of 5,000 items, moved with J and K, accepted, rejected, or skipped with A, R, and S. The pane is a Spanish clinical dialogue. The judge says pass at 0.94, next to a four-axis rubric.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/synthetic-data/05-generation-jobs.webp",
            width: 2880,
            height: 2000,
            alt: "Generation jobs at 18.2K rows per minute on 96 H-class GPUs, with a six-stage pipeline and a live terminal.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/06-quality-report.webp",
            width: 2880,
            height: 2000,
            alt: "Quality report JOB-2290 at 95.3 out of 100, with kappa 0.82, zero PII, and 0.00% benchmark overlap.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/07-review-queue.webp",
            width: 2880,
            height: 2000,
            alt: "Human review queue at 2,140 of 5,000, a Spanish clinical dialogue, and a pass verdict of 0.94.",
          },
        ],
      },
      {
        id: "governance",
        label: "04 Governance & Billing",
        title: "Who can spend, and what the license covers",
        paragraphs: [
          "APR-118 is $31,800. The Q4 bar reads $118,400 of $150,000. The approval chain and the active rule toggles sit on that same screen, so a spend decision and the rule that triggered it are not two tools.",
          "Compliance is a list you can point at. SOC 2 Type II, a HIPAA BAA, a GDPR DPA, and the EU AI Act. Under them: the permissions matrix, a SHA-256 Provenance Passport, and an audit log kept for 7 years.",
          "Orders show the annual commitment, $412,600 of $600,000, as monthly bars, a spend breakdown, and the invoices.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/synthetic-data/08-approvals.webp",
            width: 2880,
            height: 2000,
            alt: "Approval APR-118 for $31,800 against a Q4 budget of $118,400 of $150,000.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/09-licensing-compliance.webp",
            width: 2880,
            height: 2000,
            alt: "Licensing and compliance: SOC 2 Type II, HIPAA BAA, GDPR DPA, EU AI Act, and a SHA-256 provenance passport.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/10-orders-billing.webp",
            width: 2880,
            height: 2000,
            alt: "Orders and billing. Annual commitment $412,600 of $600,000, monthly spend, and invoices.",
          },
        ],
      },
      {
        id: "delivery",
        label: "05 Delivery & Access",
        title: "Shards you can hash, keys you can scope",
        paragraphs: [
          "DLV-0931 is 96.4 GB across 96 shards, drawn as a matrix. Throughput on the screen is 312 MB/s. Each shard carries SHA-256 and SSE-KMS. An IAM miss is fixed on the page, and a Python loader is there for the handoff.",
          "The API screen is usage, not a settings afterthought. 3.42M requests this month, a chart of 429s, scoped keys, webhooks, and a quickstart in Python, cURL, and TypeScript.",
          "Access is 12 of 20 seats. Admin, Buyer, Reviewer, and Legal each have a spend limit. Sign-in is SAML SSO with SCIM, and the screen shows 2FA coverage.",
          "Residency is a choice of us-east, eu-central, or ap-south, with a block on anything outside the region. Retention rules, Light, Dark, or System appearance, and a danger zone that takes two admins close the workspace.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/synthetic-data/11-deliveries.webp",
            width: 2880,
            height: 2000,
            alt: "Delivery DLV-0931, 96.4 GB across 96 shards at 312 MB/s, with SHA-256, SSE-KMS, and a Python loader.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/12-api-keys-usage.webp",
            width: 2880,
            height: 2000,
            alt: "API keys and usage. 3.42M requests this month, a 429 chart, scoped keys, webhooks, and a quickstart.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/13-team-access.webp",
            width: 2880,
            height: 2000,
            alt: "Team access. 12 of 20 seats, role spend limits, SAML SSO, SCIM, and 2FA coverage.",
          },
          {
            kind: "image",
            src: "/case-studies/synthetic-data/14-settings.webp",
            width: 2880,
            height: 2000,
            alt: "Workspace settings. Data residency for us-east, eu-central, and ap-south, retention, appearance, and a dual-admin danger zone.",
          },
        ],
      },
    ],
  },
  fitup: {
    slug: "fitup",
    eyebrow: "Product",
    title: "FitUp — Training, Meals & Calories in One Plan",
    subtitle: "Adaptive 8-week training, meal prep, and one-tap calorie tracking.",
    description:
      "An 8-week gym plan from a two-minute fitness check, with Sunday meal prep and one-tap calorie logging.",
    meta: [
      { label: "Role", value: "Lead Product Designer" },
      { label: "Scope", value: "iOS & Android Product · Workout Logger · Meal Prep" },
      { label: "System", value: "20 Screens · 6 Presentation Flows" },
      { label: "Localization", value: "Nairobi · KES Groceries & Local Dishes" },
    ],
    numbers: [
      { value: "2", unit: "min", detail: "From sign-up and a pain check to a custom 8-week plan" },
      { value: "8", unit: "wks", detail: "Adaptive strength cycle, with a fitness retest in week 4" },
      { value: "10", detail: "Weekly meal-prep containers, 3 recipes, cooked in 2h 10m" },
      { value: "1", unit: "tap", detail: "Logs a Sunday prep portion against a 2,150 kcal day" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/fitup/01-cover-overview.webp",
      width: 3840,
      height: 2160,
      alt: "FitUp slide 01 of 07. Welcome, today’s home, and cooking mode under the line Training, meals and calories in one plan.",
    },
    heroNote: "Welcome, daily home, and cooking mode in one product.",
    sections: [
      {
        id: "onboarding",
        label: "01 Onboarding",
        title: "Two minutes, including the knees",
        paragraphs: [
          "Sign-up ends in a plan. Create the account, choose the goal, and the plan is ready: fitness score 64, with the week already adjusted because the knees hurt.",
          "The welcome says the training fits the body you have today. The goal screen asks what the plan should focus on. The fitness check is push-ups, a plank, squats, and the places that hurt — knees, on this one. The week that comes back is 4 days, 60 minutes, in a full gym.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/fitup/02-onboarding-flow.webp",
            width: 3840,
            height: 2160,
            alt: "Onboarding from create account and choose goal to a plan with fitness score 64 and knee-friendly adjustments.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/fitup/07-detail-welcome.webp",
              width: 780,
              height: 1688,
              alt: "FitUp welcome. Training that fits the body you have today.",
            },
            {
              kind: "image",
              src: "/case-studies/fitup/08-detail-goal-picker.webp",
              width: 780,
              height: 1688,
              alt: "Goal picker. What should your plan focus on?",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/fitup/09-detail-fitness-check.webp",
              width: 780,
              height: 1688,
              alt: "Fitness check. Push-ups, plank, squats, and pain at the knees.",
            },
            {
              kind: "image",
              src: "/case-studies/fitup/10-detail-body-week.webp",
              width: 780,
              height: 1688,
              alt: "Body and week. 4 days a week, 60 minutes, full gym.",
            },
          ],
        ],
      },
      {
        id: "training",
        label: "02 Adaptive Training",
        title: "Week 3 is harder on purpose",
        paragraphs: [
          "The cycle is 8 weeks, and week 4 is a fitness retest. Week 3 tells you why the work goes up before you start it.",
          "The session is lower body hypertrophy, 52 minutes, 6 exercises, marked knee-friendly. Logging is the set in front of you, then the rest timer.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/fitup/03-training-adaptive.webp",
            width: 3840,
            height: 2160,
            alt: "Week 3 of 8. Lower body hypertrophy, the workout detail, and a live set with a rest timer.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/fitup/11-detail-week-plan.webp",
              width: 780,
              height: 1688,
              alt: "Week 3 of 8, with the reason this week is harder.",
            },
            {
              kind: "image",
              src: "/case-studies/fitup/12-detail-workout-detail.webp",
              width: 780,
              height: 1688,
              alt: "Lower body hypertrophy. 52 minutes, 6 exercises, knee-friendly.",
            },
          ],
        ],
      },
      {
        id: "meals",
        label: "03 Meals & Calories",
        title: "Sunday’s pots, then one tap",
        paragraphs: [
          "Calories for the day read 910 kcal left of 2,150. Logging does not start from a search box. The portions were decided on Sunday, and one tap records one of them.",
          "Prep is three recipes, 10 containers, 2 hours 10 minutes. A recipe can be swapped. The shopping list is 18 items, KES 4,850. Cooking mode runs more than one pot, each with its own timer — beef and sukuma, rice, chili.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/fitup/04-nutrition-calories.webp",
            width: 3840,
            height: 2160,
            alt: "Calories today, 910 kcal left of 2,150, logging from Sunday prep, and a 10-container meal plan.",
          },
          {
            kind: "image",
            src: "/case-studies/fitup/05-meal-prep-cooking.webp",
            width: 3840,
            height: 2160,
            alt: "Swap a recipe, a shopping list of 18 items at KES 4,850, and cooking mode with several timers.",
          },
        ],
      },
      {
        id: "progress",
        label: "04 Progress",
        title: "What the session actually moved",
        paragraphs: [
          "The summary after training is the weight on the bar: 8,940 kg lifted, and a new best. The trend beside it is body weight, 71.6 kg to 70.4 kg.",
          "Home is the loop. The workout that is left today, the calories still open, and the prep that is already in the fridge.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/fitup/06-progress-tracking.webp",
            width: 3840,
            height: 2160,
            alt: "Workout complete at 8,940 kg with a new best, weight from 71.6 to 70.4 kg, and home today.",
          },
        ],
      },
    ],
  },
  "aws-pwani-2026": {
    slug: "aws-pwani-2026",
    eyebrow: "Event",
    title: "AWS Kenya 2026 — Pwani Edition",
    subtitle: "Event identity and campaign for AWS Community Day at Swahili Pot Hub.",
    description:
      "Event graphics for AWS Community Day Kenya, Pwani Edition, at Swahili Pot Hub on 4 July 2026.",
    meta: [
      { label: "Role", value: "Brand Designer" },
      { label: "Scope", value: "Event Identity · Stage · Schedule · Social" },
      { label: "Pieces", value: "14 Campaign Pieces" },
      { label: "Place", value: "Swahili Pot Hub · 4 July 2026" },
    ],
    numbers: [
      { value: "14", detail: "Pieces in this Pwani set, from the stage welcome to the December card" },
      { value: "3", detail: "Keynote sessions on the schedule, opening at 9:30am" },
      { value: "5", detail: "Days to go on the first closing notice. Tickets close 3 July 2026" },
      { value: "4", detail: "July 2026. Saturday at Swahili Pot Hub, 8 am – 6 pm" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/aws-pwani-2026/01-karibu-pwani-stage.webp",
      width: 4000,
      height: 2000,
      alt: "Karibu Pwani welcome. AWS Community Day Kenya, Pwani Edition, Saturday 4th July 2026, Swahili Pot.",
    },
    heroNote: "Stage welcome. Karibu Pwani. Saturday 4th July 2026, Swahili Pot.",
    sections: [
      {
        id: "stage",
        label: "01 Stage & Wall",
        title: "The room before the first talk",
        paragraphs: [
          "The stage card is the welcome. Karibu Pwani, with the date and the venue under it: Saturday 4th July 2026, Swahili Pot.",
          "The media wall repeats the lockup, AWS Community Day Kenya 2026, Pwani Edition, with SwahiliPot, Codex, and Moringa. The community photograph is the same hall: the group under the AWS Community Day banner, on the red mats at SwahiliPot.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/02-media-wall-backdrop.webp",
            width: 8000,
            height: 4000,
            alt: "Media wall for AWS Community Day Kenya 2026, Pwani Edition, with SwahiliPot, Codex, and Moringa.",
          },
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/03-swahilipot-community-photo.webp",
            width: 3600,
            height: 2400,
            alt: "Community photograph at SwahiliPot, under the AWS Community Day banner.",
          },
        ],
      },
      {
        id: "program",
        label: "02 Schedule & Speakers",
        title: "One day, from registration to the close",
        paragraphs: [
          "The schedule runs 8 am to 6 pm on 4th July 2026 at Swahili Pot Hub. Registration opens at 7:00am. Three keynotes follow the welcoming remarks: Mahmoud Noor Mohamed, Zayyad Alawy said, and Kadima Samuel. The afternoon holds the Women in Tech panel, then sessions, a Q&A, and the close at 4:55pm, with networking until 5:35pm.",
          "Mahmoud Noor Mohamed is Chief Mentor at Swahilipot Hub Foundation, Advisor to the Governor of Mombasa County, and a board member of the Kenya Green Building Society. Zayyad Alawy Said is Chief Group Executive Officer at Hazina Group. Both cards carry the theme: The Builder’s Blueprint, Architecting for Tomorrow.",
          "The panel is Women in Tech: Building Careers, Breaking Patterns And Shaping The Next Generation. Shamayel Karani hosts. Daniel Clement, Pauline Ntinyari, Belinda Ntinyari, and Wendy Karanja are on the card.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/04-event-schedule.webp",
            width: 2196,
            height: 2928,
            alt: "Event schedule for 4th July 2026 at Swahili Pot Hub, 8 am to 6 pm.",
          },
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/07-panel-women-in-tech.webp",
            width: 2160,
            height: 2700,
            alt: "Women in Tech panel. Host Shamayel Karani, with Daniel Clement, Pauline Ntinyari, Belinda Ntinyari, and Wendy Karanja.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/05-keynote-mahmoud-noor.webp",
              width: 2160,
              height: 2700,
              alt: "Keynote speaker Mahmoud Noor Mohamed.",
            },
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/06-keynote-zayyad-said.webp",
              width: 2160,
              height: 2700,
              alt: "Keynote speaker Zayyad Alawy Said.",
            },
          ],
        ],
      },
      {
        id: "tickets",
        label: "03 Sponsors & Tickets",
        title: "Who is in the room, then the door closes",
        paragraphs: [
          "Two sponsor cards welcome SwahiliPot and Codex, each with the same line: Building the community together.",
          "The countdown cards say tickets are closing. Five days to go, then three. The deadline on both is 3rd July 2026. After that, the sale card says tickets are officially closed. Online tickets are closed. Only gate tickets are available on event day, 4th July 2026.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/12-tickets-closed.webp",
            width: 2160,
            height: 2880,
            alt: "Tickets sale now officially closed. Online tickets closed. Event day 4th July 2026.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/08-sponsor-swahilipot.webp",
              width: 2160,
              height: 2700,
              alt: "Sponsor card welcoming SwahiliPot.",
            },
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/09-sponsor-codex.webp",
              width: 2160,
              height: 2700,
              alt: "Sponsor card welcoming Codex.",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/10-countdown-5-days.webp",
              width: 2160,
              height: 2880,
              alt: "Five days to go. Ticket deadline 3rd July 2026.",
            },
            {
              kind: "image",
              src: "/case-studies/aws-pwani-2026/11-countdown-3-days.webp",
              width: 2160,
              height: 2880,
              alt: "Three days to go. Ticket deadline 3rd July 2026.",
            },
          ],
        ],
      },
      {
        id: "community",
        label: "04 Community",
        title: "The months after the day",
        paragraphs: [
          "The community cards keep the group in the feed. November is a new month to learn, build, connect, and create impact, with AWS Pwani Happy Halloween and an 11.",
          "December is a season of joy, gratitude, and new possibilities. Happy holidays, AWS Pwani.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/13-community-november.webp",
            width: 2160,
            height: 2880,
            alt: "Welcome November card for AWS User Groups Pwani, with Happy Halloween.",
          },
          {
            kind: "image",
            src: "/case-studies/aws-pwani-2026/14-community-december.webp",
            width: 2160,
            height: 2880,
            alt: "Happy December card. Happy holidays, AWS Pwani.",
          },
        ],
      },
    ],
  },
  "pycon-africa-2026": {
    slug: "pycon-africa-2026",
    eyebrow: "Event",
    title: "PyCon Africa 2026 — Event Branding",
    subtitle: "Conference branding for PyCon Africa 2026 in Kampala.",
    description:
      "Campaign graphics for PyCon Africa 2026 in Kampala, 7–11 October 2026, at Speke Resort Munyonyo.",
    meta: [
      { label: "Role", value: "Brand Designer" },
      { label: "Scope", value: "Campaign · Tickets · Badges · Keynotes" },
      { label: "Pieces", value: "17 Campaign Deliverables" },
      { label: "Place", value: "Kampala · Speke Resort Munyonyo" },
    ],
    numbers: [
      { value: "17", detail: "Campaign deliverables, from the countdown to the Django Girls workshop" },
      { value: "5", detail: "Conference days, 7–11 October 2026, at Speke Resort Munyonyo" },
      { value: "$54", detail: "Bulk ticket when a group brings 5 or more. The card starts from $79" },
      { value: "$55", detail: "Student ticket, starting price, open to everyone on the campaign card" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/pycon-africa-2026/15-coming-to-kampala-poster.webp",
      width: 2160,
      height: 2880,
      alt: "PyCon Africa is coming to Kampala. Speke Resort Munyonyo, October 7–11, 2026.",
    },
    heroNote: "Poster. PyCon Africa is coming to Kampala. Speke Resort Munyonyo, October 7–11, 2026.",
    sections: [
      {
        id: "arrival",
        label: "01 Countdown & Arrival",
        title: "The city, the dates, the ticket",
        paragraphs: [
          "The countdown cards share one frame. Kampala, October 7th–11th, 2026, Speke Resort Munyonyo. Fourteen days to go, then twelve, until Africa’s Python community comes together. Tickets are at africa.pycon.org.",
          "The square arrival card says the same thing with a QR code: scan to buy a ticket. The poster adds the enquiry line, africa.pycon.org.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/13-coming-to-kampala-qr.webp",
            width: 1024,
            height: 1024,
            alt: "PyCon Africa is coming to Kampala. Scan to buy a ticket.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/02-countdown-14-days.webp",
              width: 1024,
              height: 1024,
              alt: "14 days to go until PyCon Africa 2026 in Kampala.",
            },
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/01-countdown-12-days.webp",
              width: 1024,
              height: 1024,
              alt: "12 days to go until PyCon Africa 2026 in Kampala.",
            },
          ],
        ],
      },
      {
        id: "tickets",
        label: "02 Tickets",
        title: "A group rate, a student rate, a perk",
        paragraphs: [
          "Bulk tickets are for a team, a company, friends, or a community. Bring 5 or more people and every ticket drops to $54, from $79. The card says that is $25 back per person.",
          "Student tickets are now open to absolutely everyone, starting at $55. A later card says student tickets close this Wednesday. The date and venue stay on the card: October 7–11, 2026, Speke Resort Munyonyo, Kampala.",
          "A ticket also comes with a free 30-day O’Reilly membership. The card lists 60,000+ books, live events, and courses, unlocked with the ticket code.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/03-bulk-tickets.webp",
            width: 1024,
            height: 1024,
            alt: "Bulk tickets. Five or more people, every ticket drops to $54 from $79.",
          },
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/04-student-tickets-open.webp",
            width: 1024,
            height: 1024,
            alt: "Student tickets now open, starting at $55.",
          },
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/05-student-tickets-last-chance.webp",
            width: 1024,
            height: 1024,
            alt: "Last chance. Student tickets close this Wednesday.",
          },
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/12-oreilly-perk.webp",
            width: 1024,
            height: 1024,
            alt: "A PyCon Africa 2026 ticket includes a free 30-day O’Reilly membership.",
          },
        ],
      },
      {
        id: "stage",
        label: "03 Badges & Keynotes",
        title: "What you wear, and who closes the week",
        paragraphs: [
          "The attendee badge is for Felix Jumason from Kenya, marked Attendee, for PyCon Africa 2026 Kampala, 7th–11th October. The back carries a QR code for the event schedule and the sponsors: Google for Developers, JetBrains, Posit, O’Reilly, Black Python Devs, and Django.",
          "Chris Orwa and Jade Abbott speak on 7th October 2026. John Kimani’s keynote is Building the agentic future with Google Antigravity, on 9th October 2026, 4–5PM EAT. Guido van Rossum closes on 11th October 2026, 4–5PM EAT, with The Evolution of Python: Lessons from Its Creator.",
        ],
        media: [],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/07-lanyard-badge-front.webp",
              width: 1744,
              height: 2180,
              alt: "Attendee badge for Felix Jumason, Kenya, PyCon Africa 2026 Kampala.",
            },
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/06-lanyard-badge-back.webp",
              width: 1744,
              height: 2180,
              alt: "Badge back. Scan for the event schedule, with the sponsor row.",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/10-keynote-chris-orwa.webp",
              width: 1024,
              height: 1024,
              alt: "Keynote speaker Chris Orwa, 7th October 2026.",
            },
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/11-keynote-jade-abbott.webp",
              width: 1024,
              height: 1024,
              alt: "Keynote speaker Jade Abbott, 7th October 2026.",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/08-keynote-john-kimani.webp",
              width: 1024,
              height: 1024,
              alt: "Keynote speaker John Kimani, 9th October 2026, 4–5PM EAT.",
            },
            {
              kind: "image",
              src: "/case-studies/pycon-africa-2026/09-keynote-guido-van-rossum.webp",
              width: 1024,
              height: 1024,
              alt: "Closing keynote with Guido van Rossum, 11th October 2026, 4–5PM EAT.",
            },
          ],
        ],
      },
      {
        id: "beyond",
        label: "04 Merch, Grant & Workshop",
        title: "The hoodie, the road, the workshop",
        paragraphs: [
          "The merch card is the 2026 hoodie. Wear the movement. Build what’s next. The line on the card is pip install hoodie.",
          "The regional travel grant is for participants from Kenya, Rwanda, Tanzania, South Sudan, and other East African countries. Applications are open.",
          "Django Girls at PyCon Africa 2026 is a free one-day workshop for women who want to learn to build websites with Python and Django, with no prior experience required. The workshop date is 10th October 2026.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/14-hoodie-merch.webp",
            width: 1024,
            height: 1024,
            alt: "PyCon Africa 2026 hoodie collection. Wear the movement.",
          },
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/16-regional-travel-grant.webp",
            width: 1024,
            height: 1024,
            alt: "Regional travel grant for Kenya, Rwanda, Tanzania, South Sudan, and other East African countries.",
          },
          {
            kind: "image",
            src: "/case-studies/pycon-africa-2026/17-django-girls-workshop.webp",
            width: 1024,
            height: 1024,
            alt: "Django Girls at PyCon Africa 2026. Free one-day workshop on 10th October 2026.",
          },
        ],
      },
    ],
  },
  kahawani: {
    slug: "kahawani",
    eyebrow: "Brand Identity",
    title: "Kahawani — Mombasa Coffee Brand",
    subtitle: "Coastal coffee identity built on “Hot Coffee. Coastal Soul.”",
    description:
      "Brand identity for Kahawani, a Mombasa coffee brand. Illustrated Swahili character emblems, a calligraphic wordmark, a rosette medallion, and coastal palm and coffee-cherry artwork across packaging, signage, menu, and merch.",
    meta: [
      { label: "Role", value: "Brand Identity" },
      { label: "Scope", value: "Identity · Packaging · Signage · Merch" },
      { label: "Location", value: "Mombasa, Kenya" },
      { label: "Category", value: "Coffee Brand" },
    ],
    numbers: [
      { value: "2", detail: "Illustrated character emblems: a bearded man in a patterned kofia and a woman in a patterned hijab" },
      { value: "5", detail: "Drinks on the cream menu board: Black, Milk, Cold, Mocha, and Extra" },
      { value: "2", detail: "Core colors: terracotta red #A81C03 and warm cream #FFF1D6" },
      { value: "15", detail: "Brand applications across packaging, signage, posters, menu, seals, and merch" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/kahawani/03-storefront-signage.webp",
      width: 1400,
      height: 933,
      alt: "Kahawani storefront fascia sign with the K rosette medallion, the Kahawani wordmark, and “Hot Coffee. Coastal Soul” above a scalloped terracotta awning.",
    },
    heroPair: [
      {
        kind: "image",
        src: "/case-studies/kahawani/10-hero-poster-terracotta.webp",
        width: 1400,
        height: 1066,
        alt: "Terracotta brand poster with the male emblem, the Kahawani wordmark, “Hot Coffee. Coastal Soul”, a coffee-cherry line-art pattern, and palm trees in the bottom corners.",
      },
      {
        kind: "image",
        src: "/case-studies/kahawani/01-cup-carrier-packaging.webp",
        width: 1400,
        height: 1400,
        alt: "Terracotta two-cup takeaway carrier holding two white Kahawani cups on a pink chair against pink tiles.",
      },
    ],
    heroNote: "Storefront sign, terracotta brand poster, and two-cup carrier.",
    sections: [
      {
        id: "identity",
        label: "01 Identity",
        title: "A coastal coffee voice",
        paragraphs: [
          "Kahawani is a coffee brand based in Mombasa. Its line, “Hot Coffee. Coastal Soul,” sets the tone: warm and rooted in the Swahili coast.",
          "The primary lockup pairs the bearded male emblem with the calligraphic Kahawani wordmark and the tagline on warm cream.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/kahawani/14-primary-horizontal-lockup.webp",
            width: 1400,
            height: 746,
            alt: "Primary horizontal lockup on warm cream: the male emblem, the Kahawani wordmark, and “Hot Coffee. Coastal Soul”.",
          },
        ],
      },
      {
        id: "marks",
        label: "02 Emblems & Marks",
        title: "Two characters, one rosette",
        paragraphs: [
          "Two illustrated characters carry the brand. One is a bearded man in a patterned kofia and sunglasses; the other is a woman in a patterned hijab and sunglasses. Both are drawn in terracotta line-art filled with Swahili lattice patterns.",
          "The wordmark is a custom calligraphic display face, with a diamond-accented swash on the K. An ornate radial rosette medallion frames the male emblem, the female emblem, or a custom K monogram, turning the marks into seals for packaging and badges.",
        ],
        media: [],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/kahawani/08-emblem-male-white.webp",
              width: 1400,
              height: 1455,
              alt: "Male character emblem with patterned kofia and sunglasses above the Kahawani wordmark on white, with coffee bean corner accents.",
            },
            {
              kind: "image",
              src: "/case-studies/kahawani/07-emblem-female-white.webp",
              width: 1400,
              height: 1455,
              alt: "Female character emblem with patterned hijab and sunglasses above the Kahawani wordmark on white, with coffee bean corner accents.",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/kahawani/09-rosette-medallion-lockup.webp",
              width: 1400,
              height: 1455,
              alt: "Ornate radial rosette medallion framing the male emblem above the Kahawani wordmark on white.",
            },
            {
              kind: "image",
              src: "/case-studies/kahawani/15-k-monogram-seal.webp",
              width: 1400,
              height: 1499,
              alt: "Terracotta seal with the ornate cream rosette medallion framing the custom K monogram, with palm trees in the bottom corners.",
            },
          ],
          [
            {
              kind: "image",
              src: "/case-studies/kahawani/13-badge-female-terracotta.webp",
              width: 1400,
              height: 1499,
              alt: "Terracotta badge with the female emblem inside the cream rosette medallion and palm trees in opposite corners.",
            },
            {
              kind: "image",
              src: "/case-studies/kahawani/11-poster-alt-terracotta.webp",
              width: 1400,
              height: 1066,
              alt: "Alternate terracotta poster with palm trees in the top corners, the wordmark and tagline centered, and the male emblem at the bottom.",
            },
          ],
        ],
      },
      {
        id: "packaging",
        label: "03 Packaging",
        title: "From the counter to the water",
        paragraphs: [
          "The two-cup takeaway carrier is terracotta, printed with the Kahawani wordmark, the tagline, and small palm motifs. The cups inside carry the rosette female emblem and the K monogram seal.",
          "The waterside takeaway cup uses the horizontal lockup with the male emblem under a deep red lid.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/kahawani/02-coastal-takeaway-cup.webp",
            width: 1400,
            height: 933,
            alt: "White takeaway cup with a deep red lid, printed with the male emblem, the Kahawani wordmark, and the tagline, held by the water.",
          },
        ],
      },
      {
        id: "signage",
        label: "04 Signage & Menu",
        title: "The shopfront, outside and in",
        paragraphs: [
          "Outside, the fascia sign sets the K rosette medallion beside the wordmark and tagline over a scalloped terracotta awning. Two circular wooden blade signs hang from the wall, one with each character, so the pair reads from the street.",
          "Inside, the cream menu board lists five drinks — Kahawani Black, Milk, Cold, Mocha, and Extra — around the central lockup, with a coastal palm, the male emblem, and a Swahili minaret drawn in terracotta line-art.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/kahawani/12-menu-board-cream.webp",
            width: 1400,
            height: 529,
            alt: "Cream menu board listing Kahawani Black 90, Milk 80, Cold 99, Mocha 95, and Extra 89, with the Kahawani lockup, a palm, the male emblem, and a minaret.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/kahawani/04-wooden-blade-sign-mascot-a.webp",
              width: 1400,
              height: 933,
              alt: "Circular wooden blade sign with the male emblem and the Kahawani wordmark against a blue sky.",
            },
            {
              kind: "image",
              src: "/case-studies/kahawani/05-wooden-blade-sign-mascot-b.webp",
              width: 1400,
              height: 933,
              alt: "Circular wooden blade sign with the female emblem and the Kahawani wordmark against a blue sky.",
            },
          ],
        ],
      },
      {
        id: "merch",
        label: "05 Merchandise",
        title: "What customers carry out",
        paragraphs: [
          "A cream T-shirt carries the horizontal lockup on the chest. The terracotta canvas tote carries the rosette female emblem in the center, with palm motifs in the corners.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/kahawani/06-tee-and-tote-merch.webp",
            width: 1400,
            height: 933,
            alt: "Cream T-shirt with the Kahawani horizontal lockup and a terracotta canvas tote with the rosette female emblem and palm corner motifs.",
          },
        ],
      },
    ],
  },
  "savannah-pay": {
    slug: "savannah-pay",
    eyebrow: "Product Design",
    title: "Savannah Pay — Mobile Money & Credit",
    subtitle: "A Kenyan mobile wallet for payments, micro-loans, and budgeting, with fees shown before you send.",
    description:
      "Product design for Savannah Pay, a Kenyan mobile wallet covering payments, micro-loans, and budgeting. 17 screens across welcome, sign-up, send money, pay, loans, insights, and profile, with upfront fee labels, deferred ID checks, and budget warnings.",
    meta: [
      { label: "Role", value: "Product Design" },
      { label: "Scope", value: "Wallet · Payments · Loans · Budgeting" },
      { label: "Market", value: "Kenya" },
      { label: "Screens", value: "17" },
    ],
    numbers: [
      { value: "17", detail: "Screens across six presentation boards, from welcome to profile" },
      { value: "KES 13", detail: "Fee shown on contacts who use another wallet; Savannah Pay to Savannah Pay reads Free" },
      { value: "6", unit: "%", detail: "Loan interest stated on the limit screen, with total to repay and due date" },
      { value: "92", unit: "%", detail: "Bills budget used, flagged in amber with KES 500 left" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/savannah-pay/01-board-welcome.webp",
      width: 1400,
      height: 1015,
      alt: "Savannah Pay welcome board: Send money in one tap, Borrow in 30 seconds, and See where every shilling goes.",
    },
    heroPair: [
      {
        kind: "image",
        src: "/case-studies/savannah-pay/07-screen-home.webp",
        width: 780,
        height: 1688,
        alt: "Home screen greeting Habari, Lubnah, with wallet balance KES 48,250.40, Send, Scan, Top up, and Withdraw, a Borrow up to KES 30,000 card, and recent activity.",
      },
      {
        kind: "image",
        src: "/case-studies/savannah-pay/09-screen-review-pin.webp",
        width: 780,
        height: 1688,
        alt: "Review screen for KES 2,500.00 to Wanjiru Kamau showing Fee: Free, Arrives: Instantly, and Balance after: KES 45,750.40, with an inline Enter your PIN to send sheet.",
      },
    ],
    heroNote: "Welcome screens, the home dashboard, and review with the inline PIN sheet.",
    sections: [
      {
        id: "welcome",
        label: "01 Welcome",
        title: "Three promises up front",
        paragraphs: [
          "Savannah Pay is a Kenyan mobile wallet for payments, micro-loans, and budgeting. The three welcome screens state what it does: send money in one tap, borrow in 30 seconds, and see where every shilling goes.",
          "The first screen already sets the fee rule: “Free between Savannah Pay wallets, and every fee is shown before you send.” The last screen offers Create account or I already have an account.",
        ],
        media: [],
      },
      {
        id: "signup",
        label: "02 Sign Up & Home",
        title: "Send and pay before any ID check",
        paragraphs: [
          "Sign-up is two steps. Step 1 of 2 verifies a 6-digit code sent by text. A note on that screen reads: “No ID needed yet. You can send and pay straight away. We only ask for your ID when you apply for a loan.” Step 2 of 2 creates a 4-digit PIN, with an Unlock with fingerprint toggle for faster sign-in.",
          "Home opens on the wallet balance, KES 48,250.40, with the net change for the day after salary. Send, Scan, Top up, and Withdraw sit in one row, followed by a Borrow up to KES 30,000 card and recent activity. The tab bar holds Home, Pay, Send, Loans, and Insights.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/savannah-pay/02-board-signup-home.webp",
            width: 1400,
            height: 1015,
            alt: "Sign up and home board: phone code verification with the No ID needed yet note, Create a 4-digit PIN with fingerprint unlock, and the home dashboard.",
          },
        ],
      },
      {
        id: "send",
        label: "03 Send Money",
        title: "The fee is on the contact",
        paragraphs: [
          "The recipient picker splits Person, Bank, and Abroad, with recent contacts and shortcuts for Bank account, Request money, and Split a bill. Each contact carries its cost on the right: Free for Savannah Pay users, KES 13 fee for people on another wallet. The cost is visible before a recipient is chosen.",
          "The amount screen shows the balance, quick chips for 500, 1,000, 2,500, and 5,000, an optional note, and the fee line again above Review. Review lists From, Fee, Arrives, Note, and Balance after: KES 45,750.40, so the sender sees what is left before approving. The PIN sheet slides up inline, with fingerprint as an alternative.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/savannah-pay/03-board-send-money.webp",
            width: 1400,
            height: 1015,
            alt: "Send money board: pick recipient with Free and KES 13 fee tags, enter amount with quick chips, and review with the inline PIN sheet.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/savannah-pay/08-screen-send-money.webp",
              width: 390,
              height: 844,
              alt: "Send money recipient picker with Person, Bank, and Abroad tabs, recent contacts, and Free or KES 13 fee labels on each contact.",
            },
            {
              kind: "image",
              src: "/case-studies/savannah-pay/09-screen-review-pin.webp",
              width: 780,
              height: 1688,
              alt: "Review of KES 2,500.00 to Wanjiru Kamau with Balance after: KES 45,750.40 above the Enter your PIN to send sheet.",
            },
          ],
        ],
      },
      {
        id: "pay",
        label: "04 Pay & History",
        title: "Receipts, saved bills, and a clear ledger",
        paragraphs: [
          "After sending, the receipt confirms Sent to Wanjiru, KES 2,500.00, with the fee, reference SP-7Q4K2X, and Completed status. It offers to add Wanjiru to favourites so she can be sent to in one tap next time, plus Share receipt and Done.",
          "Pay leads with Scan to pay, labelled “Free for the buyer”, then Till number, Paybill, and Airtime. Saved bills keep Power tokens, City Water, and Baraka Junior School with their meter, due date, or term details, each with its own Pay button.",
          "Transactions adds search by name, till, or amount, filters for All, Money in, Money out, Bills, and Loans, and In and Out totals for the last 4 days. Activity is grouped by day.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/savannah-pay/04-board-pay-history.webp",
            width: 1400,
            height: 1015,
            alt: "Pay and history board: money sent receipt, Pay bills and shops with Scan to pay and saved bills, and the transactions ledger.",
          },
        ],
        pairs: [
          [
            {
              kind: "image",
              src: "/case-studies/savannah-pay/10-screen-pay.webp",
              width: 780,
              height: 1688,
              alt: "Pay hub with Scan to pay, Free for the buyer, Till number, Paybill, Airtime, and saved bills for Power tokens, City Water, and Baraka Junior School.",
            },
            {
              kind: "image",
              src: "/case-studies/savannah-pay/11-screen-transactions.webp",
              width: 780,
              height: 1688,
              alt: "Transactions ledger with search, filter pills, In and Out totals for the last 4 days, and activity grouped by day.",
            },
          ],
        ],
      },
      {
        id: "loans",
        label: "05 Loans",
        title: "Full loan cost before the selfie",
        paragraphs: [
          "The Loans screen opens on the available limit, KES 30,000.00, and progress toward a higher one: “4 of 6 on-time repayments to reach a KES 45,000 limit.” A slider sets the amount between KES 500 and KES 30,000, with 1, 2, or 3 month terms. Interest (6%), total to repay, and due date update below, and the button repeats the amount: Borrow KES 10,000.",
          "The ID check comes only before the first loan: “A quick selfie, then your money. We only do this once, before your first loan.” It lists three steps: National ID scanned, Selfie matched to the ID, and Confirm with PIN, then the money lands in the wallet.",
          "Approval confirms KES 10,000.00 is in the wallet with the new balance, the repay amount of KES 10,600.00, the due date, and a Repay automatically toggle from the wallet on the due date.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/savannah-pay/05-board-loans.webp",
            width: 1400,
            height: 1015,
            alt: "Loans board: credit limit with amount slider and 6% interest breakdown, one-time National ID and selfie check, and loan approved with auto-repay toggle.",
          },
        ],
      },
      {
        id: "insights",
        label: "06 Insights & Profile",
        title: "Warnings before you overspend",
        paragraphs: [
          "Insights shows spending for the month, KES 31,840.00, compared with the previous month, and weekly bars with the biggest week explained: it included the KES 12,500.00 rent share.",
          "Budgets track Food and groceries, Transport, and Bills with amount left and percentage used. Bills at 92% used is highlighted in amber with KES 500 left, matching the welcome promise of budgets that warn before you overspend.",
          "Profile shows ID verified and Loan level 2 badges, then account settings, linked bank accounts, language, support, and log out.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/savannah-pay/06-board-insights-profile.webp",
            width: 1400,
            height: 1015,
            alt: "Insights and profile board: October 2026 spending with weekly bars and budgets, Bills at 92% used in amber, and profile with ID verified and Loan level 2.",
          },
        ],
      },
    ],
  },
  "myoneapp-redesign": {
    slug: "myoneapp-redesign",
    eyebrow: "Product Redesign",
    title: "MyOneApp (M-PESA) — Redesign",
    subtitle: "A calmer home that puts the people you pay most right under your balance.",
    description:
      "Product redesign of the MyOneApp (M-PESA) home, activity, and discover screens. A 22-pin audit of the Home screen led to swipeable M-PESA, Airtime, and Bonga wallet cards, Frequents moved under the balance, a 1-tap Do it again list, and a 4-tab bar.",
    meta: [
      { label: "Role", value: "Product Redesign" },
      { label: "Scope", value: "Home · Activity · Discover · Send" },
      { label: "Product", value: "MyOneApp (M-PESA)" },
      { label: "Audit", value: "22 pins on Home" },
    ],
    numbers: [
      { value: "22", detail: "Issues pinned on the Home screen audit: 7 High, 10 Medium, 5 Low" },
      { value: "12", detail: "Break-UI findings, alongside 6 Journey and 4 Craft/Emil findings" },
      { value: "2.7:1", detail: "Contrast of the #2CB34A “M-PESA balance” label on white; AA needs 4.5:1" },
      { value: "4", detail: "Tabs in the redesigned bar: Home, Activity, Discover, Zuri" },
    ],
    hero: {
      kind: "image",
      src: "/case-studies/myoneapp-redesign/07-redesigned-home-mpesa-airtime.webp",
      width: 1400,
      height: 1400,
      alt: "Redesigned MyOneApp home with dark swipeable M-PESA and Airtime wallet cards, Frequents directly below, and a Do it again list with Repeat buttons.",
    },
    heroPair: [
      {
        kind: "image",
        src: "/case-studies/myoneapp-redesign/08-redesigned-home-bonga-hidden.webp",
        width: 1400,
        height: 1400,
        alt: "Redesigned home showing the Bonga points card and the masked balance state, Ksh ••••••, with a Show toggle.",
      },
      {
        kind: "image",
        src: "/case-studies/myoneapp-redesign/09-redesigned-activity-discover-light.webp",
        width: 1400,
        height: 1400,
        alt: "Redesigned Activity with All / M-PESA / Airtime / Bonga filters and November 2026 money in and out, beside Discover with the Lipa na M-PESA banner.",
      },
    ],
    heroNote: "Redesigned home with the M-PESA and Airtime cards, the Bonga card and hidden balance, and Activity and Discover.",
    sections: [
      {
        id: "exploration",
        label: "01 First Exploration",
        title: "Home as a hub for everything",
        paragraphs: [
          "The first pass opened with two onboarding screens: “Tills, bills and Paybills in one search”, with a Paid Mama Mboga · Till · Ksh 640.00 receipt, and “Send money in seconds”, with Ksh 1,000.00 sent to Mum and the fee shown before you confirm.",
          "Home put a white balance card (Ksh 12,480, Fuliza available · Ksh 2,150) above an Explore rail and an 8-tile grid. Frequents sat underneath, and a 5-tab bar ran Home, Activity, Discover, Search, Zuri. Finance opened a sheet of 9 services, from Fuliza and Ziidi Trader to M-Shwari and Ziidi Sharia, and both light and dark modes were drawn.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/01-onboarding-screens.webp",
            width: 1400,
            height: 1400,
            alt: "Two onboarding screens: Tills, bills and Paybills in one search, and Send money in seconds.",
          },
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/02-home-explore-light.webp",
            width: 1400,
            height: 1400,
            alt: "First exploration home in light mode with the Explore grid, Frequents at the bottom, and the Finance bottom sheet with 9 services.",
          },
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/03-home-explore-dark.webp",
            width: 1400,
            height: 1400,
            alt: "First exploration home and Finance sheet in dark mode.",
          },
        ],
      },
      {
        id: "states",
        label: "02 States & Flows",
        title: "Overdue, checkout, and statements",
        paragraphs: [
          "An overdue Fuliza balance turned the line under the balance red: “Fuliza overdue · Ksh 1,050 · repay by 8 Dec”, with a red-tinted Repay pill on the card.",
          "Buy airtime offered a Pay with choice of M-PESA Ksh 12,480, Bonga Points Ksh 248, or Fuliza Ksh 2,150. Statement & activity added a Download statement row (PDF or Excel), December money out of −Ksh 18,240 and money in of +Ksh 24,500, and transactions grouped by day. Discover listed services by category.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/04-fuliza-overdue-airtime.webp",
            width: 1400,
            height: 1400,
            alt: "Home with the Fuliza overdue banner and Repay pill, beside Buy airtime with M-PESA, Bonga Points, and Fuliza as payment options.",
          },
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/05-statement-discover-dark.webp",
            width: 1400,
            height: 1400,
            alt: "Statement & activity with download statement and December inflow and outflow, beside the Discover directory, in dark mode.",
          },
        ],
      },
      {
        id: "audit",
        label: "03 22-Pin Audit",
        title: "The loop that matters was last",
        paragraphs: [
          "The Home screen audit pinned 22 issues: 7 High, 10 Medium, and 5 Low, split across Break-UI (12), Journey (6), and Craft/Emil (4). Its verdict: Home is calm and on-brand, but it does not protect the loop that matters, checking your balance and then sending to someone you know.",
          "Frequents, the send-to-someone row, was the 3rd block on the page, below the fold, and the tab bar cut its labels mid-glyph. The hide-balance eye showed a slashed eye while the balance was visible, and no masked state was drawn. The “M-PESA balance” label in #2CB34A measured 2.7:1 on white, and tab items at 72×41 fell under 44pt.",
          "Explore repeated the Discover tab, and Home had no loading, offline, or error state. Grades were C for first value, C for the core loop, D for failure paths, and C for discoverability.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/06-screen-audit-22-pins.webp",
            width: 1600,
            height: 1839,
            alt: "Screen audit board of the MyOneApp home with 22 numbered pins and findings, a journey summary, and counts: 22 issues, High 7, Med 10, Low 5.",
          },
        ],
      },
      {
        id: "redesigned-home",
        label: "04 Redesigned Home",
        title: "Balance, then the people you pay",
        paragraphs: [
          "The redesigned home opens on dark, high-contrast swipeable wallet cards: M-PESA (Ksh 12,480, Fuliza available · Ksh 2,150), Airtime (Ksh 75, Data 1.2 GB · ends 2 Dec), and Bonga (1,240 pts · Worth about Ksh 248). Each card carries its own actions, and a Hide toggle sits on the card.",
          "Frequents moved directly under the balance card. Below it, a new Do it again list offers 1-tap Repeat on recent sends, such as Sent to Mum (Ksh 13,000) and Sent to Joseph (20 Nov · Ksh 500). The tab bar dropped to 4 tabs: Home, Activity, Discover, Zuri, with Search moved to the header.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/07-redesigned-home-mpesa-airtime.webp",
            width: 1400,
            height: 1400,
            alt: "Redesigned home with the M-PESA card and the Airtime card, Frequents under the card, Do it again with Repeat buttons, and the 4-tab bar.",
          },
        ],
      },
      {
        id: "privacy",
        label: "05 Hidden Balance",
        title: "A real masked state",
        paragraphs: [
          "Hiding the balance now masks it: the card reads Ksh ••••••, Fuliza available is masked too, and the toggle switches to Show. The Bonga card shows points alongside their approximate value in shillings.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/08-redesigned-home-bonga-hidden.webp",
            width: 1400,
            height: 1400,
            alt: "Redesigned home with the Bonga points card (1,240 pts, worth about Ksh 248) and the M-PESA card with the balance masked as Ksh ••••••.",
          },
        ],
      },
      {
        id: "activity-discover",
        label: "06 Activity & Discover",
        title: "Filter by wallet, pay a till by name",
        paragraphs: [
          "Activity filters by All, M-PESA, Airtime, and Bonga, and shows November 2026 money in (+Ksh 48,200.00) and money out (−Ksh 31,950.75) with a Get statement link.",
          "Discover leads with Lipa na M-PESA, “Pay any till by name. No number to remember.”, then Pay and send (Airtime, Pay bill, Buy goods, Withdraw) and Mini-apps (Bus tickets, Water, School fees, Health). Both screens are drawn in light and dark mode.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/09-redesigned-activity-discover-light.webp",
            width: 1400,
            height: 1400,
            alt: "Redesigned Activity with wallet filters and November 2026 money in and out, beside Discover with the Lipa na M-PESA banner, in light mode.",
          },
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/10-redesigned-activity-bonga-dark.webp",
            width: 1400,
            height: 1400,
            alt: "Redesigned Activity and the Bonga home card in dark mode.",
          },
        ],
      },
      {
        id: "confirm",
        label: "07 Confirm Send",
        title: "The Fuliza split, spelled out",
        paragraphs: [
          "When a send is larger than the M-PESA balance, the Confirm send sheet shows the split before the PIN: To Mum · 0712 345 318, Amount Ksh 13,000, From M-PESA Ksh 12,480, From Fuliza Ksh 620, Charge Ksh 100, and Balance after Ksh 0. The button repeats the total, Send Ksh 13,000.",
        ],
        media: [
          {
            kind: "image",
            src: "/case-studies/myoneapp-redesign/11-confirm-send-fuliza-split.webp",
            width: 896,
            height: 1816,
            alt: "Send money screen with the Confirm send sheet showing the M-PESA and Fuliza split, charge, balance after, PIN boxes, and Send Ksh 13,000.",
          },
        ],
      },
    ],
  },
  ...researchStudies,
};
