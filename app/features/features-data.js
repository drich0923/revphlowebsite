export const FEATURES_DATA = [
  {
    slug: "ai-call-notes",
    title: "AI Post-Call Notes for High-Ticket Sales Teams | RevPhlo",
    h1: "AI Post-Call Notes That Replace Manual EOD Reports",
    description:
      "Automatically generate structured post-call notes from Fathom and Zoom recordings, write summaries back to GoHighLevel or HubSpot, and tie every call to closer revenue.",
    eyebrow: "Feature · AI Post-Call Notes",
    visual: {
      src: "/visuals/fathom-to-ghl-workflow.svg",
      alt: "Workflow showing Fathom call recordings processed by RevPhlo AI into structured GoHighLevel notes and closer revenue dashboards",
      caption: "Every Fathom or Zoom recording turns into structured post-call notes written directly to your CRM.",
    },
    intro:
      "High-ticket closers should be selling, not typing 11 PM Slack updates from memory. RevPhlo listens to every recorded sales call via Fathom or Zoom, extracts the exact call outcome, objections, prospect commitments, and next steps, and lets reps review and confirm in seconds — replacing manual EOD forms completely.",
    problemHeading: "Why Manual Call Notes and EOD Forms Fail at Scale",
    problems: [
      "Closers spend 20+ minutes every night typing summaries from memory — burning 30+ hours per month on a 10-rep team.",
      "Free-text CRM notes ('great call, following up Friday') cannot be filtered, aggregated, or tied to close rate by objection.",
      "Self-reported EOD forms inflate close rates by 10–25% and hide failed charges or unworked follow-ups.",
    ],
    capabilitiesHeading: "What RevPhlo AI Post-Call Notes Capture Automatically",
    capabilities: [
      {
        title: "Structured Call Outcomes & Dispositions",
        body: "Automatically classifies closed, follow-up, unqualified, and no-show calls so pipeline data stays clean without rep guesswork.",
      },
      {
        title: "Objection & Commitment Extraction",
        body: "Tags exact objections raised on the call (cash flow, spouse/partner, timing, trust) alongside promised next steps and follow-up dates.",
      },
      {
        title: "Automatic Write-Back to GoHighLevel & HubSpot",
        body: "Writes structured summaries directly onto the GoHighLevel or HubSpot contact record so setters, closers, and managers work off the same context.",
      },
      {
        title: "One-Click Recording Link Tied to Cash Collected",
        body: "Every AI call note links straight to the Fathom or Zoom recording and connects to the resulting Stripe or Whop payment.",
      },
    ],
    faqs: [
      {
        question: "Do closers still need to fill out end-of-day (EOD) forms?",
        answer:
          "No. RevPhlo drafts structured post-call notes automatically from Fathom or Zoom recordings. Closers simply review and confirm pending PCNs in their rep portal in seconds.",
      },
      {
        question: "Does RevPhlo write AI call notes back into GoHighLevel?",
        answer:
          "Yes. RevPhlo writes structured call notes directly back to the matching GoHighLevel contact while also feeding team analytics and coaching views.",
      },
      {
        question: "How long does setup take?",
        answer:
          "Setup takes 48 hours via OAuth with GoHighLevel or HubSpot, Fathom or Zoom, and Stripe — with zero CRM migration required.",
      },
    ],
    relatedLinks: [
      { href: "/integrations/fathom", tag: "Integration", label: "Fathom AI Call Notes Integration" },
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching & QA" },
      { href: "/blog/fathom-call-notes-to-gohighlevel", tag: "Guide", label: "3 Ways to Get Fathom Notes into GHL" },
      { href: "/blog/eod-reports-killing-sales-performance", tag: "Guide", label: "Why EOD Reports Hurt Sales Performance" },
    ],
  },
  {
    slug: "revenue-attribution",
    title: "High-Ticket Sales & Revenue Attribution Software | RevPhlo",
    h1: "Call-to-Cash Revenue Attribution for High-Ticket Sales Teams",
    description:
      "Trace every dollar of collected cash from ad click and funnel through setter booking, closer call, and Stripe or Whop payment without spreadsheets.",
    eyebrow: "Feature · Revenue Attribution",
    visual: {
      src: "/visuals/call-to-cash-attribution.svg",
      alt: "Five-stage call-to-cash attribution pipeline connecting traffic source, setter booking, held call, AI notes, and collected cash",
      caption: "RevPhlo maps the complete call-to-cash chain by traffic source, funnel, setter, and closer.",
    },
    intro:
      "Knowing which campaign generated a cheap booked call is worthless if those leads no-show or never clear a Stripe payment. RevPhlo delivers Level 3 revenue attribution built specifically for setter-closer high-ticket teams — tying actual cash collected directly back to the ad source, funnel, setter, and closer.",
    problemHeading: "Where High-Ticket Attribution Breaks Today",
    problems: [
      "CRM reports stop at 'Closed Won' pipeline stages that include declined cards, unpaid deposits, and refunded deals.",
      "Ad trackers show campaign ROAS, but leave you blind to whether one closer is closing at 40% while another burns warm leads at 14%.",
      "Setter quality and closer skill get blended together when no-shows distort close-rate denominators.",
    ],
    capabilitiesHeading: "Full-Path Attribution Built for Setter-Closer Floors",
    capabilities: [
      {
        title: "Revenue by Closer × Source × Funnel",
        body: "See immediately whether your top rep is genuinely out-closing the floor or simply receiving the highest-intent traffic sources.",
      },
      {
        title: "True Close Rate & Blended Show Rate",
        body: "Calculates close rate strictly as confirmed payments divided by held calls — isolating setter show rates from closer conversion.",
      },
      {
        title: "Native GHL & HubSpot Source Mapping",
        body: "Maps lead sources cleanly from GoHighLevel tags, custom fields, and UTMs without asking marketing to rebuild funnels.",
      },
      {
        title: "Cash-Collected Source of Truth",
        body: "Pulls verified transactions from Stripe, ThriveCart, and Whop so marketing and sales share one reconciled revenue number.",
      },
    ],
    faqs: [
      {
        question: "How is RevPhlo revenue attribution different from Hyros or Cometly?",
        answer:
          "Hyros and Cometly focus primarily on front-end ad click tracking and CAPI optimization for media buyers. RevPhlo focuses on post-booking sales intelligence: attributing cleared Stripe/Whop cash across traffic sources, setters, closers, held calls, and AI call outcomes.",
      },
      {
        question: "Can RevPhlo track both setter and closer attribution on the same deal?",
        answer:
          "Yes. Every collected payment preserves credit for the original traffic source, the appointment setter who booked the call, and the closer who closed it.",
      },
    ],
    relatedLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Stripe Payment Matching" },
      { href: "/compare/revphlo-vs-hyros", tag: "Comparison", label: "RevPhlo vs Hyros Attribution" },
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
      { href: "/blog/best-revenue-attribution-software-high-ticket-sales", tag: "Buyer Guide", label: "5 Best Revenue Attribution Tools" },
    ],
  },
  {
    slug: "stripe-payment-matching",
    title: "Stripe Payment Matching & Commission Tracking | RevPhlo",
    h1: "Automated Stripe Payment Matching for High-Ticket Sales Teams",
    description:
      "Match Stripe, ThriveCart, and Whop payments to the exact sales call, closer, setter, and ad source — even when booking and checkout emails never match.",
    eyebrow: "Feature · Payment Matching",
    visual: {
      src: "/visuals/stripe-payment-matching.svg",
      alt: "Automated Stripe payment matching workflow linking mismatched checkout emails to the booked sales call, closer, setter, and lead source",
      caption: "Resolve mismatched booking and checkout emails in seconds and keep commissions aligned with bank deposits.",
    },
    intro:
      "Prospects book a call with a personal Gmail address and pay with a corporate Stripe card or spouse's email. Manual Friday reconciliation burns hours and causes commission disputes. RevPhlo syncs Stripe, ThriveCart, and Whop automatically, matches every payment to the exact call and rep, and adjusts revenue instantly on failed charges or refunds.",
    problemHeading: "Why Your CRM Numbers Never Match Your Bank Account",
    problems: [
      "Mismatched booking vs. checkout emails leave 15–30% of high-ticket payments unattributed in standard CRM integrations.",
      "Payment plans, failed recurring charges, and refunds quietly drift out of sync with closer spreadsheets.",
      "Reassigned follow-up deals erase original closer/setter history when CRM owner fields get overwritten.",
    ],
    capabilitiesHeading: "Zero-Spreadsheet Reconciliation Across Processors",
    capabilities: [
      {
        title: "Instant Mismatched-Email Resolution",
        body: "Auto-matches on email where possible and lets ops link exceptions by prospect name, email, or date in seconds — automatically syncing closer, setter, and source.",
      },
      {
        title: "Failed-Charge Alerts & Refund Adjustments",
        body: "Receive immediate alerts on failed cards while deals are still warm, and automatically adjust closer totals and leaderboards on refunds.",
      },
      {
        title: "Split Commissions & Reassignment History",
        body: "Supports custom closer/setter commission splits and preserves full ownership history whenever a payment is reassigned.",
      },
      {
        title: "Multi-Processor Support",
        body: "Reconcile transactions seamlessly across Stripe, ThriveCart, Whop, and additional payment processors in one ledger.",
      },
    ],
    faqs: [
      {
        question: "What happens when a prospect pays with a different email than they booked with?",
        answer:
          "RevPhlo flags unmatched payments in one queue where you can search by name, email, or call date and link the payment to the exact call in seconds — syncing closer, setter, and ad source automatically.",
      },
      {
        question: "Does RevPhlo work with Whop and ThriveCart in addition to Stripe?",
        answer:
          "Yes. RevPhlo reconciles cash collected across Stripe, ThriveCart, Whop, and other payment processors.",
      },
    ],
    relatedLinks: [
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Integration for Sales Teams" },
      { href: "/integrations/whop", tag: "Integration", label: "Whop Payment Matching Integration" },
      { href: "/blog/stripe-payment-attribution-to-sales-rep", tag: "Guide", label: "Stripe Payment Attribution to Sales Reps" },
      { href: "/blog/stripe-payment-matching-sales-teams", tag: "Guide", label: "Why CRM Numbers Don't Match Your Bank Account" },
    ],
  },
  {
    slug: "sales-leaderboards",
    title: "Live Sales Leaderboards & Rep Portals for Closers | RevPhlo",
    h1: "Live Closer Leaderboards & Personal Rep Portals",
    description:
      "Replace stale Google Sheets with real-time high-ticket sales leaderboards ranked by verified cash collected, true close rate, show rate, and revenue per call.",
    eyebrow: "Feature · Sales Leaderboards",
    visual: {
      src: "/visuals/closer-leaderboard-metrics.svg",
      alt: "Comparison between vanity activity sales leaderboards and RevPhlo real-time leaderboards ranked by verified cash collected and close rate",
      caption: "Rank high-ticket closers on verified cash collected and true close rate — updated live as Stripe payments land.",
    },
    intro:
      "A sorted Google Sheet updated once a day is not a sales leaderboard. RevPhlo gives your floor real-time rankings powered by verified Stripe cash and held calls, plus a dedicated personal rep portal where every closer sees their live KPIs, pending post-call notes, recordings, and one-click shareable wins.",
    problemHeading: "Why Most Sales Leaderboards Backfire",
    problems: [
      "Ranking raw call volume or self-reported closes rewards inflated EOD numbers and unqualified deals that later refund.",
      "Manual spreadsheet boards go stale within hours, killing momentum on remote high-ticket sales floors.",
      "Managers have dashboards, but reps have no personal workspace showing their verified close rate, cash collected, and follow-ups.",
    ],
    capabilitiesHeading: "Built for Competitive Remote High-Ticket Floors",
    capabilities: [
      {
        title: "Real-Time Outcome Rankings",
        body: "Rank closers by verified cash collected, true close rate, revenue per held call, and show rate — with refunds automatically adjusted.",
      },
      {
        title: "Dedicated Closer & Setter Portals",
        body: "Every rep logs into their own clean portal with personal KPIs, pending post-call notes, call recordings, and rank progression.",
      },
      {
        title: "One-Click Shareable Wins to Slack",
        body: "Celebrate verified cash collected instantly across remote teams with shareable win cards that keep culture sharp.",
      },
      {
        title: "Zero Spreadsheet Maintenance",
        body: "Updates automatically as Fathom calls finish and Stripe or Whop payments clear — no ops VA required.",
      },
    ],
    faqs: [
      {
        question: "What happens to the leaderboard when a deal refunds?",
        answer:
          "RevPhlo automatically adjusts the closer's verified cash collected on refunds so rankings always reflect kept revenue.",
      },
      {
        question: "Can setters and closers track different KPIs?",
        answer:
          "Yes. Setters are measured on qualified bookings, blended show rate, and booked cash collected, while closers are ranked on verified cash collected, true close rate, and cash per held call.",
      },
    ],
    relatedLinks: [
      { href: "/blog/sales-leaderboard-for-closers", tag: "Guide", label: "Sales Leaderboard for Closers: What to Rank" },
      { href: "/blog/sales-dashboard-closers-actually-use", tag: "Guide", label: "How to Build a Closer Dashboard Reps Use" },
      { href: "/compare/revphlo-vs-databox", tag: "Comparison", label: "RevPhlo vs Databox Dashboards" },
      { href: "/compare/revphlo-vs-spreadsheets", tag: "Comparison", label: "RevPhlo vs Spreadsheets" },
    ],
  },
  {
    slug: "ai-call-coaching",
    title: "AI Sales Call Coaching & Objection Analytics | RevPhlo",
    h1: "Data-Driven AI Sales Call Coaching for High-Ticket Closers",
    description:
      "Turn every Fathom and Zoom sales call into structured objection analytics, coaching priorities, and side-by-side close-rate insights for sales managers.",
    eyebrow: "Feature · AI Call Coaching",
    visual: {
      src: "/visuals/ai-call-coaching-loop.svg",
      alt: "Four-step AI sales call coaching loop connecting call recordings, objection tagging, Stripe revenue outcomes, and manager review",
      caption: "Pinpoint the exact objection patterns leaking revenue instead of listening to random recordings.",
    },
    intro:
      "Sales managers don't have 15 hours a week to scrub through random 45-minute call recordings. RevPhlo analyzes 100% of your team's Fathom and Zoom sales calls, extracts recurring objections and call outcomes, and ties coaching priorities directly to verified close rate and cash collected.",
    problemHeading: "Why Anecdotal Call Reviews Stall Close Rates",
    problems: [
      "Managers listen to 2–3 random calls a week and miss systemic objection breakdowns happening across 100+ calls.",
      "Without linking call recordings to Stripe outcomes, you can't see which rep phrases actually convert versus sound good.",
      "New closers ramp slowly when top-closer objection handling isn't searchable in one place.",
    ],
    capabilitiesHeading: "Coach Directly From Real Call & Revenue Data",
    capabilities: [
      {
        title: "Filter Calls by Objection & Outcome",
        body: "Pull every lost call where 'cash flow' or 'spouse' came up and compare directly against how your #1 closer closed the same objection.",
      },
      {
        title: "One-Click Access to Full Recordings",
        body: "Jump straight from a rep's KPI drop or flagged AI post-call note into the exact Fathom or Zoom recording.",
      },
      {
        title: "Tie Coaching Directly to Cash Per Show",
        body: "Track whether coaching changes actually lift true close rate and cash collected over trailing 30/60/90-day windows.",
      },
    ],
    faqs: [
      {
        question: "Which call recording tools work with RevPhlo AI call coaching?",
        answer:
          "RevPhlo integrates directly with Fathom and Zoom recordings so every held sales call is transcribed, summarized, and linked to the CRM contact and payment outcome.",
      },
      {
        question: "How does AI call coaching connect to rep KPIs?",
        answer:
          "Because every analyzed call is tied to the closer, setter, ad source, and confirmed Stripe payment, managers can see which objections directly correlate with lower close rates.",
      },
    ],
    relatedLinks: [
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/blog/coaching-closers-with-call-data", tag: "Guide", label: "How to Coach Closers Using Call Data" },
      { href: "/integrations/fathom", tag: "Integration", label: "Fathom Call Integration" },
      { href: "/integrations/zoom", tag: "Integration", label: "Zoom Call Tracking Integration" },
    ],
  },
];
