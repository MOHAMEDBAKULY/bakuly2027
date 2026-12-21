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
};
