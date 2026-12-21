import type { CaseStudy } from "./case-studies";

const slide = { width: 1600, height: 900 } as const;

export const researchStudies: Record<string, CaseStudy> = {
  "audread-ux-audit": {
    slug: "audread-ux-audit",
    eyebrow: "UX/UI Research · Audit & Redesign",
    title: "Audread — KCSE Learning App UX/UI Audit",
    subtitle:
      "Making Kenya's KCSE learning app work for Form 4 learners on shared, low-end phones — offline, and in their languages.",
    description:
      "Live adb teardown of Audread 1.2.9 on a Samsung Galaxy A15, 4 Appetize emulators, and labs.neurollect.africa. 24 issues audited across 140 on-device screenshots.",
    meta: [
      { label: "Role", value: "UX/UI Researcher & Designer" },
      { label: "Client", value: "Neurollect (Audread 1.2.9)" },
      { label: "Evidence", value: "140 Phone Screenshots · Live adb" },
      { label: "Date", value: "Nov 2026" },
    ],
    numbers: [
      { value: "24", detail: "Issues audited: 5 Critical, 9 Major, 4 Workaround, 3 Irritant, 3 Cosmetic" },
      { value: "1.89", unit: "GB", detail: "Peak RAM on one Sketchfab 3D model (1.35 GB still held after leaving)" },
      { value: "1.3", unit: "s", detail: "Cold start on a real Galaxy A15, with a 17.7 MB install size" },
      { value: "13", unit: "wks", detail: "Phased roadmap from school validation to signed-off Figma handover" },
    ],
    hero: {
      kind: "image",
      src: "/research/audread/01-cover.webp",
      ...slide,
      alt: "Audread UX/UI Case Study and Redesign cover showing the Home and Learn screens on mobile.",
    },
    heroNote:
      "Prepared for Neurollect in November 2026. Live adb testing ran on a Samsung Galaxy A15 (Helio G99, 6 GB RAM, Android 16) across every tab, a full lesson, books, past papers, 3D models, shorts, a virtual lab, AI chat, and offline toggles.",
    sections: [
      {
        id: "verdict",
        label: "01 Verdict",
        title: "Rich content, scattered structure",
        paragraphs: [
          "Lessons, past papers, 3D models, labs, shorts, and a multilingual AI tutor are all already inside Audread. The problem is structural: they sit across five tabs plus a full-screen menu that repeats them, nothing tells a Form 4 learner what to study next, and bugs in scoring, resume, and data usage break trust where connectivity is weakest.",
          "Four things already hold up well on real hardware: 1.3 s cold start, a 17.7 MB install, an AI tutor that answers in under 2 seconds, and Neurollect's own 3D lab engine at 2.5 MB with smooth frame pacing.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/02-verdict.webp",
            ...slide,
            alt: "Verdict slide showing 24 issues by severity (5 Critical, 9 Major, 4 Workaround, 3 Irritant, 3 Cosmetic), four fix-first items, and four strengths.",
          },
        ],
      },
      {
        id: "context",
        label: "02 Learners & Realities",
        title: "Shared 2 GB phones, paid data, and a second language",
        paragraphs: [
          "The redesign accounts for three roles — Form 4 learners in Garissa and host communities, champion teachers in Kakuma managing shared phone carts, and school heads tracking readiness and safeguarding — grounded in UNHCR Kenya figures (887,526 refugees and asylum-seekers, including 438,964 in Dadaab and 329,652 in Kakuma).",
          "Kenya has 97.9% 4G population coverage (CA Kenya, June 2025) alongside a 51% usage gap (GSMA). Cost and devices, not signal coverage, block use. Every screen has to respect shared 2 GB RAM phones, Somali or Arabic at home with English exams, paid data bundles, and offline as a designed state rather than an error.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/03-who-we-design-for.webp",
            ...slide,
            alt: "Three personas: Form 4 learner in Garissa, champion teacher Mr Deng in Kakuma, and a host-community school head, with UNHCR population context.",
          },
          {
            kind: "image",
            src: "/research/audread/04-four-realities.webp",
            ...slide,
            alt: "Four realities every screen must respect: shared 2 GB phones, a second language, paid data bundles, and intermittent power and signal.",
          },
        ],
      },
      {
        id: "testing",
        label: "03 Testing & Numbers",
        title: "Fast to open. Heavy the moment you go 3D.",
        paragraphs: [
          "Findings combine three sources: live adb telemetry on a real Galaxy A15 (am start -W, meminfo, gfxinfo, network bytes, uiautomator, offline toggles), four Appetize emulators (Pixel 9 Pro on Android 15/16 and Pixel 7 on Android 13/14), and the web portal at labs.neurollect.africa. M-Pesa STK payments were left out for safety.",
          "Telemetry exposed the core memory bottleneck: one Sketchfab 3D model peaked at 1.89 GB RAM (1.65 GB graphics), still held 1.35 GB after leaving, and downloaded 12.3 MB in 15 seconds with 7.67% janky frames. Neurollect's own lab downloaded 2.5 MB with 0.02% janky frames. Autoplaying shorts burned ~5.6 MB per clip (22.4 MB across four swipes in 16 seconds).",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/05-how-we-tested.webp",
            ...slide,
            alt: "Testing methodology across live adb on Galaxy A15, four Appetize emulators, and labs.neurollect.africa, with 140 real phone screenshots.",
          },
          {
            kind: "image",
            src: "/research/audread/06-the-numbers.webp",
            ...slide,
            alt: "Performance numbers comparing 1.3s cold start and 17.7 MB install against 1.89 GB Sketchfab peak RAM, 12.3 MB model download, and own lab vs Sketchfab benchmarks.",
          },
        ],
      },
      {
        id: "bugs",
        label: "04 Critical Bugs & Legal Risk",
        title: "Five trust-breaking bugs and unowned content",
        paragraphs: [
          "Five defects undermine learner trust in an exam year: Resume does nothing while an empty answer can be checked and Accuracy reports 0%; XP and coins are mixed up (+200 coins on a 100 XP lesson, Profile showing '290 XP'); a 5-minute lesson reads '1 Lessons' and '2.0 Hours' with 'Lymbic' misspelt in 3D; an offline error hides the lab URL with a live login token readable by screen readers; and store rewards (2,500–12,000 coins) sit far out of reach.",
          "Content and legal exposure must be cleared before any school pilot: full KLB and Longhorn textbook scans in Books, reposted third-party shorts with burned-in captions, an off-syllabus US AP Psychology 3D model, and Terms still containing '[Dispute Resolution Process]' in brackets.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/07-five-bugs.webp",
            ...slide,
            alt: "Five annotated mobile screenshots showing lesson engine failures, mixed XP and coins, wrong duration data, exposed login token offline, and unreachable rewards.",
          },
          {
            kind: "image",
            src: "/research/audread/08-content-legal-risk.webp",
            ...slide,
            alt: "Content and legal risk evidence: full KLB textbook scan, reposted third-party short, US AP-course 3D model, and placeholder Terms and Conditions.",
          },
        ],
      },
      {
        id: "architecture",
        label: "05 Information Architecture",
        title: "One app, three roles, five tabs each",
        paragraphs: [
          "Today's five tabs (Home, Learn, Library, Videos, Lab) sit alongside an unlabelled hamburger menu that opens a full-screen drawer with no close button, ignores Android Back, and hides Logout inside Profile and Settings.",
          "The proposed architecture sets role at sign-in so Teacher and School Head tabs replace Learner tabs inside the same app. Learners get Path, Revise (merging Library and Videos), Labs, Tutor, and Me (folding in Rewards, Subscription, downloads, and one Logout — while keeping Switch Learner separate from Log Out for shared phones).",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/09-todays-structure.webp",
            ...slide,
            alt: "Today's navigation structure with five tabs, an unlabelled hamburger menu, no close button, and no next-step Continue action.",
          },
          {
            kind: "image",
            src: "/research/audread/10-new-structure.webp",
            ...slide,
            alt: "New role-based five-tab architecture for Form 4 learner, Champion teacher, and School head.",
          },
        ],
      },
      {
        id: "path",
        label: "06 Learning Path & Device Budgets",
        title: "Finish a KCSE unit offline, designed at 360 dp",
        paragraphs: [
          "Each KCSE syllabus unit runs from one offline pack with its file size shown before download: Lesson, Practice (3–5 tap-to-order questions), low-bitrate Media or 2.5D Rive animation, lightweight Lab, real Past paper with marking scheme, and a timed Checkpoint. Onboarding asks three things first — Curriculum (CBC or 8-4-4/KCSE), Grade, and Language — with streak freezes for days without power or data.",
          "Release gates enforce low-end hardware discipline: 360×640 dp base checked at 320 and 412 dp, 48×48 dp targets 8 dp apart, WCAG 2.1 AA contrast, +40% text expansion and RTL mirroring for Arabic, peak RAM under 500 MB (down from 1.89 GB), and explicit M-Pesa STK cancel, timeout, low-balance, and Fuliza states.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/11-learning-path.webp",
            ...slide,
            alt: "Six-step offline KCSE unit flow from Lesson to Checkpoint, plus three-question onboarding and rules for older learners.",
          },
          {
            kind: "image",
            src: "/research/audread/12-low-end-phones.webp",
            ...slide,
            alt: "360 dp layout, WCAG 2.1 AA, under-500 MB memory budget, Kiswahili/Somali/Arabic localization, and M-Pesa payment state rules.",
          },
        ],
      },
      {
        id: "roadmap",
        label: "07 Roadmap & Decisions",
        title: "13 weeks from validation to handover",
        paragraphs: [
          "Seven overlapping phases move from school validation (Weeks 1–2) and tokens/RTL foundations (Weeks 3–4) through learner core, labs and tutor, teacher and head flows, school testing on low-end phones in refugee and host-community schools (Weeks 11–12), to signed-off Figma handover in Week 13.",
          "Nine concrete decisions unlock Phase 0, starting with closing the exposed lab token and fixing the lesson engine before any field pilot.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/audread/13-roadmap.webp",
            ...slide,
            alt: "13-week phased roadmap from Phase 0 Validate through Phase 6 Handover with overlapping timeline bars.",
          },
          {
            kind: "image",
            src: "/research/audread/14-nine-decisions.webp",
            ...slide,
            alt: "Nine sign-off decisions required from Neurollect before Phase 0 begins.",
          },
        ],
      },
    ],
  },

  "ecitizen-ux-audit": {
    slug: "ecitizen-ux-audit",
    eyebrow: "UX/UI Research · Public Sector Audit",
    title: "eCitizen Login & Notice of Marriage — UX/UI Audit",
    subtitle:
      "Six screens to reach the notice of marriage form on the Office of the Attorney General (OAG) portal — and five of them are about signing in.",
    description:
      "Desktop walkthrough audit of the eCitizen to OAG Notice of Marriage sign-in journey. 16 findings across 6 screens, redesigned from six steps down to three.",
    meta: [
      { label: "Role", value: "UX/UI Designer" },
      { label: "Scope", value: "Desktop Web · 6 Pre-Form Screens" },
      { label: "Context", value: "Dentsu UX Exercise · OAG Portal" },
      { label: "Date", value: "Dec 2026" },
    ],
    numbers: [
      { value: "16", detail: "Findings audited across 6 screens: 1 High, 8 Medium, 7 Low" },
      { value: "6 → 3", detail: "Pre-form screens reduced by merging the second OAG login and consent" },
      { value: "4", detail: "Audit lenses applied: polish, clarity, worst-case data, and phone readiness" },
      { value: "5 / 6", detail: "Screens before the form spent purely on authentication and handoff" },
    ],
    hero: {
      kind: "image",
      src: "/research/ecitizen/01-cover.webp",
      ...slide,
      alt: "eCitizen notice of marriage UX/UI audit cover featuring Screen 5 OAG portal login with findings 10 to 13 pinned.",
    },
    heroNote:
      "Prepared in December 2026 as a Dentsu UX exercise. Covers screens 1–6 from the eCitizen homepage tile through One Login, OTP verification, OAG portal login, and consent to sign in. Screens 7–10 (form, uploads, payment, receipt) are explicitly marked out of scope for this pass.",
    sections: [
      {
        id: "verdict",
        label: "01 Verdict & Scope",
        title: "Six screens to reach the form, and five are about signing in",
        paragraphs: [
          "After completing One Login and an SMS verification code, the Office of the Attorney General portal asks the citizen to log in a second time and then asks for consent to a raw domain name (oag.ecitizen.go.ke). Across those six screens, 16 issues slow users down or trigger phishing doubt: 1 High, 8 Medium, and 7 Low.",
          "The redesign compresses those six pre-form screens into three: Getting married → Sign in once → Continue as Mohamed. Every finding is grounded in what is visible in the walkthrough screenshots, noting Kenyan realities around shared devices, SMS delays, language clarity, and scam sensitivity.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/ecitizen/02-verdict.webp",
            ...slide,
            alt: "Verdict slide summarizing 16 findings (1 High, 8 Medium, 7 Low) across 6 screens, top five fixes, and the 6-to-3 screen reduction.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/03-journey-scope.webp",
            ...slide,
            alt: "10-step journey map showing screens 1 to 6 audited and steps 7 to 10 not captured yet, with problem, scope, role, and limits.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/04-kenyan-realities.webp",
            ...slide,
            alt: "Kenyan context and constraints shaping the eCitizen sign-in and OAG portal handoff experience.",
          },
        ],
      },
      {
        id: "method",
        label: "02 Method & Priorities",
        title: "Four lenses, pinned on real screenshots",
        paragraphs: [
          "Every finding is pinned directly on its walkthrough screenshot and tagged with one of four lenses: Polish and craft (7 findings), Clarity and hierarchy (6 findings), Worst-case data (2 findings), and Works on a phone (1 finding). Animation lenses were excluded because static screenshots cannot demonstrate motion.",
          "Five priorities lead the fix list: Finding 10 (High — second login after already signing in), Finding 11 (two unexplained login options), Finding 12 (handoff to a differently branded page), Finding 1 (homepage tile promises a certificate rather than a notice), and Finding 15 (consent destination named only as a raw URL).",
        ],
        media: [
          {
            kind: "image",
            src: "/research/ecitizen/05-method.webp",
            ...slide,
            alt: "Audit method showing four lenses (emil-design-eng, apple-design, break-ui, mobile-native) and High/Medium/Low severity definitions.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/06-screen-by-screen.webp",
            ...slide,
            alt: "All six audited eCitizen and OAG screens laid out with numbered finding pins 1 through 16.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/07-top-priorities.webp",
            ...slide,
            alt: "Top five priority findings ranked with severity badges, lenses, screen numbers, and user impact.",
          },
        ],
      },
      {
        id: "findings",
        label: "03 Screen-by-Screen Findings",
        title: "Where trust drops between eCitizen and OAG",
        paragraphs: [
          "On Screen 1, the tile reads 'Apply for a Marriage Certificate' when the service starts with a notice, and the language globe sits at ~20 px without a label. On Screen 4, a green 'Success!' toast fires just for sending an SMS code, the resend timer waits 3 minutes 20 seconds, and the email fallback sits hidden as small link copy.",
          "Screen 5 is the sharpest drop-off point: after already signing in on eCitizen, the citizen lands on a differently branded OAG header and is asked to choose between 'Login with eCitizen' and 'Login with OTP' with no explanation. Screen 6 then asks consent to 'oag.ecitizen.go.ke' next to a broken 'oo' initials avatar.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/ecitizen/08-screen1-homepage.webp",
            ...slide,
            alt: "Screen 1 eCitizen homepage audit findings detailing the certificate-vs-notice tile label and unlabelled language icon.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/09-screen4-otp.webp",
            ...slide,
            alt: "Screen 4 Enter OTP audit findings covering the premature Success toast, 3:20 resend wait, and buried email fallback.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/10-screen5-oag-login.webp",
            ...slide,
            alt: "Screen 5 OAG portal login audit findings covering the duplicate login gate, unexplained options, and abrupt branding shift.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/11-screen6-consent.webp",
            ...slide,
            alt: "Screen 6 consent screen findings covering the raw oag.ecitizen.go.ke domain name and broken avatar initials.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/12-low-findings-1.webp",
            ...slide,
            alt: "First set of Low-severity polish and consistency findings across the audited screens.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/13-low-findings-2.webp",
            ...slide,
            alt: "Second set of Low-severity edge-case and trust detail findings.",
          },
        ],
      },
      {
        id: "redesign",
        label: "04 Before & After Redesign",
        title: "One verb, plain words, and a single Continue step",
        paragraphs: [
          "The redesign keeps eCitizen's colours while stripping out authentication friction. The entry tile states clearly what the citizen is starting, one verb ('Sign in') replaces shifting vocabulary, and a labelled 'English | Kiswahili' switch replaces the 20 px globe.",
          "The verification step says exactly what happened, shows the masked destination digits, shortens the resend wait, and elevates email verification into a visible button. Finally, the duplicate OAG login and raw-URL consent merge into one 'Continue as Mohamed' bridge under a shared eCitizen header naming 'Office of the Attorney General — Marriages'.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/ecitizen/14-before-after-1.webp",
            ...slide,
            alt: "Before and after redesign comparison 1 showing clarified entry and sign-in hierarchy.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/15-before-after-2.webp",
            ...slide,
            alt: "Before and after redesign comparison 2 showing the improved verification code step and visible email fallback.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/16-before-after-3.webp",
            ...slide,
            alt: "Before and after redesign comparison 3 merging the second OAG login and consent into one Continue step.",
          },
        ],
      },
      {
        id: "outcomes",
        label: "05 Impact vs Effort & Next Steps",
        title: "Quick wins first, SSO handoff as the big bet",
        paragraphs: [
          "Plotting impact against engineering effort separates immediate copy and UI fixes (making 'Continue with eCitizen' the default, removing the false 'Success!' toast, replacing the raw URL, shortening the 3:20 timer) from the backend SSO session pass-through that eliminates Finding 10 completely.",
          "Next steps cover capturing screens 7–10 (notice form, uploads, payment, receipt), testing the redesigned flow on mobile in English and Kiswahili with native speakers, and measuring live contrast and touch targets directly in code.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/ecitizen/17-impact-effort.webp",
            ...slide,
            alt: "Impact vs effort matrix and ranked list of 7 prioritized fixes from Quick wins to Big bets.",
          },
          {
            kind: "image",
            src: "/research/ecitizen/18-outcomes.webp",
            ...slide,
            alt: "Summary of redesign changes (6 to 3 screens before the form) and four concrete next steps.",
          },
        ],
      },
    ],
  },

  "fotoally-ux-audit": {
    slug: "fotoally-ux-audit",
    eyebrow: "UX/UI Research · Marketplace Audit",
    title: "Fotoally — Creative Marketplace UX/UI Audit",
    subtitle:
      "Journeys, wallet safety, and handoff readiness of the 'Ready files' design for a Kenyan creative marketplace.",
    description:
      "Full Figma audit of Fotoally across 68 sections, ~150 desktop frames, and 173 mobile frames. 27 findings (4 P0, 15 P1, 8 P2) benchmarked against M-PESA.",
    meta: [
      { label: "Role", value: "Founding Designer · UX Audit" },
      { label: "Scope", value: "68 Sections · ~150 Desktop · 173 Mobile" },
      { label: "Benchmark", value: "M-PESA & My OneApp Audit" },
      { label: "Date", value: "23 Nov 2026" },
    ],
    numbers: [
      { value: "27", detail: "Findings prioritized: 4 P0 blockers, 15 P1 major, 8 P2 polish" },
      { value: "323", detail: "Total frames inspected (~150 desktop + 173 mobile, 17 screenshotted)" },
      { value: "900", detail: "Hidden layers and 58 Lorem ipsum layers flagged in Figma hygiene" },
      { value: "10", detail: "Prioritized fixes sequenced before engineering handoff" },
    ],
    hero: {
      kind: "image",
      src: "/research/fotoally/01-cover.webp",
      ...slide,
      alt: "Fotoally UX/UI Audit cover dated 23 Nov 2026 showing the Creative Home desktop screen and scope metrics.",
    },
    heroNote:
      "Audited on 23 November 2026 against Fotoally's 'Ready files' Figma workspace. Both marketplace sides are designed end to end and withdraw already covers 6 failure states, but four P0 blockers make the file unsafe to build as-is.",
    sections: [
      {
        id: "verdict",
        label: "01 Verdict & Method",
        title: "Complete flows. Not yet safe or consistent enough to build.",
        paragraphs: [
          "Fotoally's marketplace flows cover both creatives and clients end to end, and the withdrawal flow already includes 6 designed failure states. However, three headline issues block engineering handoff: M-PESA top-up asks users to type their PIN inside Fotoally (P0 · score 100), the same work object has four different names across screens (P0 · score 75), and clients have no search, filter, or reviews to choose a creative (P1 · score 80).",
          "The audit inspected 68 sections (~150 desktop frames and 173 mobile frames), captured 17 representative screens, checked state coverage and Figma layer hygiene, and benchmarked wallet flows against the live M-PESA My OneApp audit.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/02-verdict.webp",
            ...slide,
            alt: "Verdict slide highlighting the top three blockers: M-PESA PIN typed inside Fotoally (P0 100), One object four names (P0 75), and Clients can't search or filter (P1 80).",
          },
          {
            kind: "image",
            src: "/research/fotoally/03-method-limits.webp",
            ...slide,
            alt: "Audit method, frame counts, and explicit limits of auditing static Figma ready files.",
          },
        ],
      },
      {
        id: "ia",
        label: "02 Roles, IA & Journey Heatmap",
        title: "Mapping both sides of the marketplace",
        paragraphs: [
          "Mapping Creative and Client navigation side by side reveals where mental models diverge and where friction clusters along onboarding, discovery, booking, messaging, and wallet flows.",
          "The journey heatmap pinpoints the highest-severity breaks at top-up, discovery, and object naming so engineering and design focus on blockers before cosmetic polish.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/04-roles-ia.webp",
            ...slide,
            alt: "Information architecture comparison across Creative and Client roles on desktop and mobile.",
          },
          {
            kind: "image",
            src: "/research/fotoally/05-journey-heatmap.webp",
            ...slide,
            alt: "End-to-end journey heatmap locating all 27 findings by stage and priority.",
          },
        ],
      },
      {
        id: "blockers",
        label: "03 P0 Blockers",
        title: "Four P0 defects that block build handoff",
        paragraphs: [
          "F1 (score 100) is a trust and security blocker: wallet top-up asks the user to enter their M-PESA PIN inside Fotoally instead of triggering Safaricom's STK push wait screen on the phone. F6 (score 75) splits one core entity into four conflicting labels — gig, job, project, and booking — across adjacent screens.",
          "F7 (score 75) formats currency in 9 different ways and dates in 6 different formats, undermining financial legibility. F12 (score 75) shrinks mobile navigation hit areas to 32×29–32×31 dp, well below Material's 48×48 dp minimum.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/06-mpesa-pin.webp",
            ...slide,
            alt: "F1 P0 finding showing the in-app M-PESA PIN entry screen versus the required STK push wait screen pattern.",
          },
          {
            kind: "image",
            src: "/research/fotoally/07-four-names.webp",
            ...slide,
            alt: "F6 P0 finding showing the same work object labelled gig, job, project, and booking across screens.",
          },
          {
            kind: "image",
            src: "/research/fotoally/08-formats-touch.webp",
            ...slide,
            alt: "F7 and F12 P0 findings detailing 9 money formats, 6 date formats, and 32x29 to 32x31 dp mobile navigation hit targets.",
          },
        ],
      },
      {
        id: "p1",
        label: "04 P1 Findings & Stress Tests",
        title: "Discovery gaps, worst-case UI breaks, and missing states",
        paragraphs: [
          "Fifteen P1 findings are led by F15 (score 80): clients cannot search, filter by category or budget, or read reviews before hiring a creative. Stress-testing screens against long Kenyan names, zero-balance states, and slow networks exposes layout breaks that clean placeholder copy hides.",
          "Auditing screen state coverage across loading, empty, error, offline, and success states shows where withdrawal is strong (6 failure states) and where other core flows still only show the happy path.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/09-p1-findings.webp",
            ...slide,
            alt: "Summary of P1 findings led by F15 (no client search, filter, or reviews, score 80).",
          },
          {
            kind: "image",
            src: "/research/fotoally/10-break-ui-worst-cases.webp",
            ...slide,
            alt: "Break-UI worst-case stress tests for long names, currency lengths, and narrow mobile viewports.",
          },
          {
            kind: "image",
            src: "/research/fotoally/11-screen-state-coverage.webp",
            ...slide,
            alt: "Screen state coverage matrix tracking happy path, loading, empty, error, and offline states across flows.",
          },
        ],
      },
      {
        id: "benchmark",
        label: "05 Wallet Benchmark & Figma Hygiene",
        title: "Benchmarked against M-PESA, cleaned for engineers",
        paragraphs: [
          "Benchmarking Fotoally's wallet against the live M-PESA My OneApp audit aligns PIN safety, STK feedback, receipt clarity, and Kenyan payment expectations with what users already trust daily.",
          "Inspecting the Figma file itself turned up 900 hidden layers and 58 Lorem ipsum layers — handoff noise that slows engineers down and introduces copy bugs if shipped into code uncleaned.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/12-wallet-vs-mpesa.webp",
            ...slide,
            alt: "Wallet flow comparison benchmarking Fotoally against M-PESA and My OneApp patterns.",
          },
          {
            kind: "image",
            src: "/research/fotoally/13-accessibility-kenyan-context.webp",
            ...slide,
            alt: "Accessibility and Kenyan context checklist covering contrast, touch targets, and mobile-first constraints.",
          },
          {
            kind: "image",
            src: "/research/fotoally/14-figma-hygiene.webp",
            ...slide,
            alt: "Figma hygiene audit highlighting 900 hidden layers and 58 Lorem ipsum text layers to clean before dev handoff.",
          },
        ],
      },
      {
        id: "roadmap",
        label: "06 Prioritised Roadmap & Next Steps",
        title: "Ten fixes between ready files and ready to build",
        paragraphs: [
          "Ten prioritized fixes sequence the work: replace in-app PIN entry with STK push first, lock one canonical object vocabulary and currency/date format, bring mobile nav targets to 48×48 dp, add client search/filter/reviews, and strip hidden and placeholder layers before engineering kickoff.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/fotoally/15-prioritised-roadmap.webp",
            ...slide,
            alt: "Prioritised roadmap ordering the 10 fixes by severity score and handoff dependency.",
          },
          {
            kind: "image",
            src: "/research/fotoally/16-next-steps.webp",
            ...slide,
            alt: "Immediate next steps to bring Fotoally's Figma workspace to engineering-ready sign-off.",
          },
        ],
      },
    ],
  },

  "mpesa-ux-audit": {
    slug: "mpesa-ux-audit",
    eyebrow: "UX/UI Research · Live App Teardown",
    title: "MyOneApp (M-PESA) — Live UX/UI Audit",
    subtitle:
      "A live-app teardown of Safaricom's My OneApp (M-PESA) v5.3.1 on a Samsung Galaxy A15. Where everyday money tasks work, and where people get lost.",
    description:
      "Live adb teardown of Safaricom My OneApp v5.3.1 on Galaxy A15: 52 UI-hierarchy dumps, 42 on-phone screenshots, 18 findings (7 Major, 8 Moderate, 3 Minor), Accessibility grade D.",
    meta: [
      { label: "Role", value: "UX/UI Researcher & Designer" },
      { label: "Build", value: "Safaricom My OneApp v5.3.1" },
      { label: "Evidence", value: "52 adb Dumps · 42 Screenshots" },
      { label: "Date", value: "Nov 2026" },
    ],
    numbers: [
      { value: "18", detail: "Findings audited: 7 Major, 8 Moderate, 3 Minor across live flows" },
      { value: "D", detail: "Accessibility grade: 14 unlabelled profile icons and 9 targets under 48 dp" },
      { value: "52", detail: "Live adb UI-hierarchy dumps paired with 42 on-phone screenshots" },
      { value: "6", detail: "Core money patterns that already work well and should be preserved" },
    ],
    hero: {
      kind: "image",
      src: "/research/mpesa/01-cover.webp",
      ...slide,
      alt: "M-PESA UX/UI Audit cover showing Safaricom My OneApp v5.3.1 home and services screens on Samsung Galaxy A15.",
    },
    heroNote:
      "Live-app teardown of Safaricom My OneApp v5.3.1 on a Samsung Galaxy A15 in November 2026. Note: slide 11 of 16 (F9–F11) was omitted from this export; all 15 exported slides and the companion Figma redesign file are included.",
    externalLink: {
      label: "View M-PESA redesign in Figma",
      href: "https://www.figma.com/design/qGsKq5x5lEugHNSmLWG9vk",
    },
    sections: [
      {
        id: "verdict",
        label: "01 Verdict & Method",
        title: "Core money tasks work. The edges lose people.",
        paragraphs: [
          "Send Money, Lipa na M-PESA, Withdraw, Statements, and Airtime are all one tap from home, and their forms are clear. Around that core loop, structural polish breaks down: floating buttons cover home content, Frequents tells a daily user they are new, Search cannot find 'paybill' or 'statement', and balance privacy behaves inconsistently from screen to screen.",
          "Every finding comes from live testing on a Samsung Galaxy A15 using 52 adb UI-hierarchy dumps and 42 on-phone screenshots, mapping today's navigation structure before scoring severity across 7 Major, 8 Moderate, and 3 Minor issues.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/mpesa/02-verdict.webp",
            ...slide,
            alt: "Verdict slide summarizing 18 findings (7 Major, 8 Moderate, 3 Minor), Accessibility grade D, four fix-first items, and four strengths.",
          },
          {
            kind: "image",
            src: "/research/mpesa/03-how-i-tested.webp",
            ...slide,
            alt: "Testing method detailing 52 live adb UI-hierarchy dumps and 42 on-phone screenshots on Samsung Galaxy A15.",
          },
          {
            kind: "image",
            src: "/research/mpesa/04-todays-structure.webp",
            ...slide,
            alt: "Today's information architecture and navigation map of Safaricom My OneApp v5.3.1.",
          },
        ],
      },
      {
        id: "home-search",
        label: "02 Home & Search Friction",
        title: "Covered home content, empty Frequents, and blind Search",
        paragraphs: [
          "F1: Floating 'Scan to pay' and Zuri assistant buttons sit directly over home cards and copy, creating mis-taps at the bottom of the viewport. F2: The Frequents module opens on an empty 'Apps' chip that tells a daily M-PESA user they look fresh here instead of defaulting to their saved contacts.",
          "F3: Global Search fails on the exact words Kenyans type every day — searching 'paybill' or 'statement' returns dead ends instead of routing directly to Lipa na M-PESA Paybill or Statements.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/mpesa/05-home-f1.webp",
            ...slide,
            alt: "F1 finding showing floating Scan to pay and Zuri buttons overlapping home content.",
          },
          {
            kind: "image",
            src: "/research/mpesa/06-home-f2.webp",
            ...slide,
            alt: "F2 finding showing Frequents opening on an empty Apps chip instead of frequent contacts.",
          },
          {
            kind: "image",
            src: "/research/mpesa/07-search-f3.webp",
            ...slide,
            alt: "F3 finding showing Search failing to return results for paybill or statement.",
          },
        ],
      },
      {
        id: "money-nav",
        label: "03 Balance Privacy & Navigation",
        title: "Inconsistent balance masking, Back traps, and lookalike Paybills",
        paragraphs: [
          "F4: Balance privacy changes from screen to screen — hiding balances on home does not reliably hold across sub-screens, exposing amounts in public spaces.",
          "F5: Android Back gets trapped inside Scan to pay → My QR. F6: Saved Paybill favourites look visually identical in the list, raising wrong-account payment risk when paying under time pressure.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/mpesa/08-money-f4.webp",
            ...slide,
            alt: "F4 finding showing balance privacy state behaving inconsistently across screens.",
          },
          {
            kind: "image",
            src: "/research/mpesa/09-navigation-f5-f6.webp",
            ...slide,
            alt: "F5 and F6 findings detailing the Back button trap on Scan to pay My QR and visually identical Paybill favourites.",
          },
        ],
      },
      {
        id: "accessibility",
        label: "04 Accessibility & Secondary Flows",
        title: "Accessibility grade D: unlabelled icons and 20 dp targets",
        paragraphs: [
          "Live adb hierarchy dumps gave My OneApp an Accessibility grade of D. Under F7, icon buttons lack TalkBack labels — 14 profile icons all announce simply as 'menu icon'. Under F8, 9 touch targets fall below the 48×48 dp minimum, with the top bell and search buttons measuring just 20×20 dp.",
          "Secondary flows carry moderate and minor friction across settings, transaction reversal, forms (F12–F14), notifications, carousels, and Zuri (F15–F18).",
        ],
        media: [
          {
            kind: "image",
            src: "/research/mpesa/10-accessibility-f7-f8.webp",
            ...slide,
            alt: "F7 and F8 accessibility findings showing 14 profile icons read as menu icon by TalkBack and 9 targets under 48 dp including 20x20 dp bell and search icons.",
          },
          {
            kind: "image",
            src: "/research/mpesa/12-settings-reversal-forms-f12-f14.webp",
            ...slide,
            alt: "F12 to F14 moderate findings across settings, reversal flows, and form inputs.",
          },
          {
            kind: "image",
            src: "/research/mpesa/13-smaller-cuts-f15-f18.webp",
            ...slide,
            alt: "F15 to F18 minor findings across notifications, carousels, and Zuri assistant.",
          },
        ],
      },
      {
        id: "roadmap",
        label: "05 What Held Up & Fix Priorities",
        title: "Keep the six things that work, ship Now / Next / Later",
        paragraphs: [
          "Six patterns already hold up well and should stay untouched: one-tap access to core money forms, inline phone and till validation, reversal asking for a reason first, date-grouped statements with masked numbers, and clear confirmation flows.",
          "The Now / Next / Later roadmap clears the home bottom zone, fixes Frequents and Search vocabulary, unifies balance privacy, resolves Back traps and Paybill differentiation, and brings TalkBack labels and touch targets to 48 dp — backed by a companion redesign file in Figma.",
        ],
        media: [
          {
            kind: "image",
            src: "/research/mpesa/14-what-held-up.webp",
            ...slide,
            alt: "Six things that already work well in My OneApp v5.3.1.",
          },
          {
            kind: "image",
            src: "/research/mpesa/15-fix-priorities.webp",
            ...slide,
            alt: "Now, Next, and Later fix priorities sequenced by user impact.",
          },
          {
            kind: "image",
            src: "/research/mpesa/16-next-steps.webp",
            ...slide,
            alt: "Next steps and companion Figma redesign reference.",
          },
        ],
      },
    ],
  },
};
