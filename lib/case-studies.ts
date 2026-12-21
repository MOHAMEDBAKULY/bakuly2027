export type StudyMedia = {
  kind: "image" | "video";
  src: string;
  width: number;
  height: number;
  alt: string;
  poster?: string;
};

export type StudySection = {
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
    heroNote:
      "Motion prototype. Hemoglobin counts from 0 to 13.8 g/dL, six months of bars draw in, and the share closes on Secure link sent.",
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
    heroNote:
      "Overview. Portfolio value sits apart from buying power, allocation is four classes, and the London–New York overlap is counted in East Africa Time.",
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
    subtitle: "Unfiltered. Uncut. Unmuted. Where the unfinished becomes the story.",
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
    heroNote:
      "Guidelines cover, then the mic lockup and the halftone key visual. The poster line is “Where the unfinished becomes the story.”",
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
    subtitle: "Farm to shop, direct. Made in Kenya for Kenyan farmers — zero brokers, M-Pesa escrow, and dawn-harvested delivery tracking.",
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
    heroNote:
      "Onboarding. Farm to shop, direct. The splash says it was made in Kenya for Kenyan farmers, and the story puts a verified face on the harvest.",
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
};
