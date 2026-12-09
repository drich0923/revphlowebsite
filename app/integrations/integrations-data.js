export const INTEGRATIONS_DATA = [
  {
    slug: "gohighlevel",
    name: "GoHighLevel",
    category: "CRM & Calendars",
    title: "GoHighLevel Sales Reporting & Attribution Integration | RevPhlo",
    h1: "GoHighLevel Sales Intelligence & Attribution Integration",
    description:
      "Connect GoHighLevel to RevPhlo via OAuth in 48 hours. Add cash-collected closer reporting, AI post-call notes written back to GHL contacts, and live leaderboards without migrating your CRM.",
    visual: {
      src: "/visuals/ghl-reporting-layer.svg",
      alt: "GoHighLevel pre-booking CRM paired with RevPhlo post-booking closer analytics, AI call notes, and Stripe payment matching",
      caption: "Keep GoHighLevel for leads, pipelines, and calendars — add RevPhlo for verified post-booking revenue intelligence.",
    },
    intro:
      "GoHighLevel is the default CRM for high-ticket coaching, consulting, and agency sales floors — but its native reporting stops the moment a call is booked. RevPhlo connects to GoHighLevel via OAuth to turn appointments, tags, UTMs, Fathom recordings, and Stripe payments into real-time closer attribution and leaderboards.",
    highlights: [
      {
        title: "Syncs Calendars, Appointments, Tags & UTMs Automatically",
        body: "Reads booked calls, setter assignments, source tags, custom fields, and pipeline stages straight from GoHighLevel with zero manual exports.",
      },
      {
        title: "Writes AI Post-Call Notes Back to GHL Contacts",
        body: "Every Fathom or Zoom sales call generates structured disposition, objection, and next-step notes written directly onto the matching GoHighLevel contact.",
      },
      {
        title: "True Close Rate & Blended Show Rate on GHL Calendars",
        body: "Separates no-shows, cancellations, and reschedules from held calls so managers see accurate setter show rates and closer conversion rates.",
      },
      {
        title: "Zero CRM Migration Required",
        body: "Your pipelines, automations, and SMS workflows stay completely untouched inside GoHighLevel. Setup takes 48 hours.",
      },
    ],
    faqs: [
      {
        question: "Does RevPhlo replace GoHighLevel?",
        answer:
          "No. GoHighLevel stays your CRM for leads, calendars, and workflows. RevPhlo connects via OAuth and adds the post-booking analytics, AI call notes, payment matching, and leaderboards GHL lacks.",
      },
      {
        question: "How does RevPhlo map lead sources from GoHighLevel?",
        answer:
          "RevPhlo maps traffic sources and funnels cleanly from GoHighLevel UTM parameters, contact tags, and custom fields.",
      },
    ],
    relatedLinks: [
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
      { href: "/blog/fathom-call-notes-to-gohighlevel", tag: "Guide", label: "How to Get Fathom Call Notes into GHL" },
      { href: "/blog/gohighlevel-reporting-gaps-sales-teams", tag: "Guide", label: "GoHighLevel Reporting Gaps Explained" },
    ],
  },
  {
    slug: "fathom",
    name: "Fathom",
    category: "Call Recording & AI Notes",
    title: "Fathom AI Call Notes & GoHighLevel Sync Integration | RevPhlo",
    h1: "Fathom Sales Call Intelligence Integration",
    description:
      "Turn every Fathom recording into structured AI post-call notes written back to GoHighLevel or HubSpot and tied directly to closer close rate and Stripe cash collected.",
    visual: {
      src: "/visuals/fathom-to-ghl-workflow.svg",
      alt: "Fathom call recordings synced through RevPhlo AI post-call notes into GoHighLevel contacts and closer revenue dashboards",
      caption: "Move beyond raw call transcripts — turn every Fathom call into structured CRM notes and coaching analytics.",
    },
    intro:
      "Fathom records your closers' Zoom calls and produces clean transcripts, but transcripts sitting inside Fathom don't update GoHighLevel, don't eliminate manual EOD forms, and don't connect to Stripe cash collected. RevPhlo connects Fathom directly to your CRM and payment ledger.",
    highlights: [
      {
        title: "Structured Post-Call Notes — Not Walls of Text",
        body: "Extracts call disposition, primary objections, prospect commitments, and next steps from every Fathom recording.",
      },
      {
        title: "Automatic Write-Back to GoHighLevel Contacts",
        body: "Posts clean summaries directly to the prospect's CRM contact record without fragile Zapier chains that break on mismatched emails.",
      },
      {
        title: "Replaces Rep EOD Reports Completely",
        body: "Pending post-call notes appear in each rep's portal for one-click confirmation instead of 11 PM Google Forms.",
      },
      {
        title: "Searchable Objection Analytics & Coaching Queue",
        body: "Filter lost vs. closed calls by objection type and click straight into the Fathom recording for faster 1:1 coaching.",
      },
    ],
    faqs: [
      {
        question: "Why use RevPhlo instead of Zapier to connect Fathom and GoHighLevel?",
        answer:
          "Zapier moves raw summary text into a CRM note, breaks when prospect emails differ, and leaves you with unstructured text you cannot report on. RevPhlo turns Fathom calls into structured outcome and objection data tied directly to closer KPIs and Stripe payments.",
      },
    ],
    relatedLinks: [
      { href: "/blog/fathom-call-notes-to-gohighlevel", tag: "Guide", label: "3 Ways to Get Fathom Notes into GHL" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching" },
    ],
  },
  {
    slug: "stripe",
    name: "Stripe",
    category: "Payments & Revenue",
    title: "Stripe Sales Rep Attribution & Payment Matching | RevPhlo",
    h1: "Stripe Revenue Attribution & Payment Matching Integration",
    description:
      "Connect Stripe to RevPhlo to credit every payment, installment, failed charge, and refund to the exact closer, setter, sales call, and ad source automatically.",
    visual: {
      src: "/visuals/stripe-payment-matching.svg",
      alt: "Stripe payment matching architecture resolving mismatched booking and checkout emails to closers, setters, and ad sources",
      caption: "Make Stripe your single source of truth for closer commissions, close rates, and ad attribution.",
    },
    intro:
      "Stripe knows how much cash landed in your bank account, but it doesn't know which closer ran the call, which setter booked it, or which ad campaign produced the lead. RevPhlo connects Stripe directly to GoHighLevel, HubSpot, and Fathom so every dollar collected is attributed accurately.",
    highlights: [
      {
        title: "Automatic Cash-Collected Sync",
        body: "Replaces self-reported CRM deal values with verified Stripe cash collected across full pays, deposits, and recurring payment plans.",
      },
      {
        title: "Solves Mismatched Booking vs. Checkout Emails",
        body: "Match exceptions in seconds by prospect name, email, or call date — carrying closer, setter, and lead source onto the payment automatically.",
      },
      {
        title: "Instant Failed-Charge Alerts & Refund Adjustments",
        body: "Get alerted the moment a payment fails so your team recovers revenue while the deal is warm, and keep closer rankings accurate on refunds.",
      },
      {
        title: "Custom Commission Splits & Audit History",
        body: "Support setter/closer splits, co-closes, and full reassignment history without touching a spreadsheet.",
      },
    ],
    faqs: [
      {
        question: "Does RevPhlo track recurring Stripe payment plan installments?",
        answer:
          "Yes. RevPhlo tracks initial deposits, follow-up payment plan installments, failed charges, and refunds so collected cash stays 100% reconciled.",
      },
    ],
    relatedLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Stripe Payment Matching" },
      { href: "/blog/stripe-payment-attribution-to-sales-rep", tag: "Guide", label: "Stripe Payment Attribution to Sales Reps" },
      { href: "/blog/stripe-payment-matching-sales-teams", tag: "Guide", label: "Why CRM Numbers Don't Match Your Bank" },
    ],
  },
  {
    slug: "hubspot",
    name: "HubSpot",
    category: "CRM & Pipelines",
    title: "HubSpot High-Ticket Sales Intelligence Integration | RevPhlo",
    h1: "HubSpot Post-Booking Sales Intelligence Integration",
    description:
      "Layer RevPhlo on top of HubSpot to add closer-level cash attribution, Fathom AI post-call notes, multi-processor Stripe/Whop payment matching, and live leaderboards.",
    visual: {
      src: "/visuals/compare-crm-reporting.svg",
      alt: "HubSpot CRM layered with RevPhlo post-booking sales intelligence for closer cash attribution and live leaderboards",
      caption: "Keep HubSpot as your CRM while adding setter-closer cash attribution and live leaderboards in 48 hours.",
    },
    intro:
      "HubSpot is an industry-standard CRM, yet high-ticket setter-closer teams on HubSpot still struggle with closer-level cash collected, mismatched Stripe emails, multi-processor payments (ThriveCart, Whop), and real-time leaderboards. RevPhlo connects to HubSpot natively and fills every post-booking reporting gap.",
    highlights: [
      {
        title: "Cash Collected Per Closer — Not Just Closed-Won Deal Stage",
        body: "Reconciles HubSpot deals against cleared Stripe, ThriveCart, and Whop payments so leadership tracks real collected cash.",
      },
      {
        title: "AI Post-Call Summaries From Fathom & Zoom",
        body: "Captures disposition, objections, and follow-up commitments automatically without forcing reps into manual HubSpot note logging.",
      },
      {
        title: "Live Closer Leaderboards & Rep Portals",
        body: "Gives every HubSpot closer a real-time performance dashboard and live floor leaderboard without custom HubSpot report hacks.",
      },
    ],
    faqs: [
      {
        question: "Do we need HubSpot Enterprise to get call-to-cash attribution with RevPhlo?",
        answer:
          "No. RevPhlo connects to your existing HubSpot account and delivers closer-level revenue attribution, AI call notes, and live leaderboards without requiring costly HubSpot Enterprise add-ons.",
      },
    ],
    relatedLinks: [
      { href: "/compare/revphlo-vs-hubspot-reporting", tag: "Comparison", label: "RevPhlo vs HubSpot Reporting" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Payment Attribution" },
    ],
  },
  {
    slug: "zoom",
    name: "Zoom",
    category: "Call Tracking & Attendance",
    title: "Zoom Sales Call Tracking & Show-Rate Analytics | RevPhlo",
    h1: "Zoom Sales Call Tracking & Show-Rate Attribution",
    description:
      "Connect Zoom sales calls with GoHighLevel or HubSpot bookings and Stripe payments to measure true show rates, held calls, and closer conversion automatically.",
    visual: {
      src: "/visuals/no-show-revenue-leak.svg",
      alt: "Breakdown of high-ticket no-show calendar drain and close-rate distortion solved by verified Zoom call tracking",
      caption: "Verify which booked appointments actually happened so no-shows never distort closer close rates.",
    },
    intro:
      "When closers self-report whether a call showed up, no-shows vanish into noisy CRM stages and distort both setter and closer KPIs. RevPhlo connects Zoom call activity directly to your calendar bookings and payment processor so held calls, blended show rates, and true close rates stay 100% objective.",
    highlights: [
      {
        title: "Objective Held-Call Verification",
        body: "Know exactly which scheduled calls took place versus no-showed or rescheduled without relying on manual calendar updates.",
      },
      {
        title: "Clean Separation of Show Rate & Close Rate",
        body: "Keep no-shows out of closer close-rate denominators while giving setters clear visibility into booked-call show rates.",
      },
      {
        title: "AI Call Notes & Coaching Links",
        body: "Pair Zoom recordings with automated call summaries and one-click manager review.",
      },
    ],
    faqs: [
      {
        question: "Can RevPhlo track both Zoom and Fathom recordings?",
        answer:
          "Yes. RevPhlo works seamlessly with Zoom meetings and Fathom recordings to generate structured post-call notes and verify held calls.",
      },
    ],
    relatedLinks: [
      { href: "/blog/hidden-cost-of-no-shows", tag: "Guide", label: "The Hidden Cost of No-Shows" },
      { href: "/blog/close-rate-tracking-software", tag: "Guide", label: "Close Rate & Show Rate Tracking Guide" },
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching" },
    ],
  },
  {
    slug: "whop",
    name: "Whop",
    category: "Payments & High-Ticket Checkout",
    title: "Whop Payment Matching & Closer Attribution | RevPhlo",
    h1: "Whop Payment Matching for High-Ticket Sales Teams",
    description:
      "Automatically attribute Whop payments, payment plans, and renewals to the right closer, setter, and traffic source alongside Stripe and GoHighLevel.",
    visual: {
      src: "/visuals/stripe-payment-matching.svg",
      alt: "Multi-processor payment matching architecture connecting Whop and Stripe payments to booked calls, closers, and ad sources",
      caption: "Unify Whop and Stripe checkouts into one closer attribution and commission ledger.",
    },
    intro:
      "Many modern high-ticket coaching, mastermind, and education offers collect payments across both Stripe and Whop. Without automated reconciliation, Whop transactions sit outside your CRM and closer leaderboards. RevPhlo unifies Whop payments directly with your GoHighLevel or HubSpot appointments and Fathom calls.",
    highlights: [
      {
        title: "Multi-Processor Cash Ledger",
        body: "Combine Whop, Stripe, and ThriveCart collections into one verified cash-collected dashboard per closer, setter, and funnel.",
      },
      {
        title: "Handles Email Mismatches & Payment Plans",
        body: "Links Whop buyers back to the exact sales call even when prospects check out with a different email than they booked with.",
      },
      {
        title: "Real-Time Closer Leaderboards & Commissions",
        body: "Whop closes appear immediately on team leaderboards and rep portals with accurate refund and split-commission tracking.",
      },
    ],
    faqs: [
      {
        question: "Can we connect both Whop and Stripe to the same RevPhlo workspace?",
        answer:
          "Yes. RevPhlo reconciles multi-processor high-ticket stacks so closers and managers see total collected cash across Stripe, Whop, and ThriveCart in one place.",
      },
    ],
    relatedLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Payment Matching" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Integration" },
      { href: "/integrations/fanbasis", tag: "Integration", label: "Fanbasis Integration" },
    ],
  },
  {
    slug: "close",
    name: "Close CRM",
    category: "CRM & Calendars",
    title: "Close CRM Sales Reporting & Attribution Integration | RevPhlo",
    h1: "Close CRM Post-Booking Sales Intelligence Integration",
    description:
      "Connect Close CRM to RevPhlo to import opportunities, pipelines, custom fields, and Meeting activities — adding AI post-call notes, cash-collected closer attribution, and live leaderboards.",
    visual: {
      src: "/visuals/ghl-reporting-layer.svg",
      alt: "Close CRM pipelines and Meeting activities synced into RevPhlo for verified call-to-cash attribution and closer leaderboards",
      caption: "Keep Close CRM for high-velocity outbound and pipelines — add RevPhlo for verified cash collected and AI call notes.",
    },
    intro:
      "Close CRM is built for fast outbound calling and pipeline speed, but native Close reporting stops short of reconciling Stripe, Whop, or Fanbasis cash collected with Fathom, Zoom, or Google Meet call outcomes. RevPhlo connects directly to Close to import contacts, leads, opportunities, pipelines, custom fields, and Meeting activities — with optional opportunity stage write-back when enabled.",
    highlights: [
      {
        title: "Imports Opportunities, Pipelines, Custom Fields & Meeting Activities",
        body: "Automatically syncs Close organization users, lead sources, pipelines, statuses, and booked meetings into one post-booking reporting view.",
      },
      {
        title: "Optional Opportunity Stage Write-Back",
        body: "Keep Close pipeline statuses aligned automatically when a rep confirms a post-call note or a matched payment clears — without manual CRM cleanup.",
      },
      {
        title: "Closer × Setter × Lead Source Cash Attribution",
        body: "Reconciles Close opportunities against actual collected cash in Stripe, Whop, Fanbasis, or ThriveCart so leaderboards reflect cleared deposits, not guessed deal value.",
      },
      {
        title: "Clean Disconnect & History Retention",
        body: "Revoke Close access at any time while preserving historical reporting accuracy across past periods.",
      },
    ],
    faqs: [
      {
        question: "What data does RevPhlo sync from Close CRM?",
        answer:
          "RevPhlo syncs organization and user details, contacts, leads, opportunities, pipelines and statuses, selected custom fields, and Meeting activities to power appointment tracking, rep/source mapping, and optional opportunity status updates.",
      },
      {
        question: "Does RevPhlo replace Close CRM?",
        answer:
          "No. Your team continues dialing, emailing, and managing leads inside Close while RevPhlo adds AI post-call notes, payment matching, and call-to-cash closer attribution.",
      },
    ],
    relatedLinks: [
      { href: "/compare/revphlo-vs-close-crm-reporting", tag: "Comparison", label: "RevPhlo vs Close CRM Reporting" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
      { href: "/integrations/google-meet", tag: "Integration", label: "Google Meet & Calendar Integration" },
    ],
  },
  {
    slug: "google-meet",
    name: "Google Meet & Calendar",
    category: "Call Recording & AI Notes",
    title: "Google Meet & Google Calendar Sales Call Tracking | RevPhlo",
    h1: "Google Meet & Google Calendar Sales Intelligence Integration",
    description:
      "Connect Google Meet and Google Calendar to RevPhlo to verify prospect attendance, ingest call transcripts, and auto-draft AI post-call notes without Fathom or manual EODs.",
    visual: {
      src: "/visuals/fathom-to-ghl-workflow.svg",
      alt: "Google Meet transcripts and Google Calendar attendees flowing into RevPhlo AI post-call notes and verified close-rate dashboards",
      caption: "Turn Google Meet transcripts and Google Calendar attendance directly into reviewed AI post-call notes and true show rates.",
    },
    intro:
      "If your sales team runs closing calls on Google Meet instead of Zoom or Fathom, you shouldn't have to install another meeting bot just to stop chasing EOD reports. RevPhlo integrates directly with Google Meet and Google Calendar — following Google's API Services User Data Policy (including Limited Use) — to match sales calls to booked appointments, verify attendance, store transcripts, and draft AI post-call notes.",
    highlights: [
      {
        title: "Automatic Prospect Attendance & Show Verification",
        body: "Matches Google Calendar attendees and Google Meet participation data to booked CRM slots so no-shows never distort closer close rates.",
      },
      {
        title: "Native Google Meet Transcript Ingestion",
        body: "Pulls Google Meet transcript entries directly into RevPhlo to draft structured outcomes, buyer objections, and follow-up actions for 1-minute rep review.",
      },
      {
        title: "No Separate Bot Required",
        body: "Works cleanly for teams standardizing on Google Workspace across GoHighLevel, HubSpot, or Close CRM.",
      },
      {
        title: "Google API Limited Use Compliant",
        body: "Data from Google Meet and Google Calendar is used strictly for appointment matching, attendance, transcripts, and AI post-call notes — and disconnecting stops future imports immediately.",
      },
    ],
    faqs: [
      {
        question: "Do we need Fathom if our reps use Google Meet?",
        answer:
          "No. RevPhlo ingests Google Meet transcript entries and Google Calendar attendance directly to draft AI post-call notes and verify held calls.",
      },
      {
        question: "What happens if we disconnect Google Meet?",
        answer:
          "Disconnecting Google Meet immediately stops future imports and revokes RevPhlo's Google access while preserving existing historical reports under your account retention settings.",
      },
    ],
    relatedLinks: [
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/integrations/zoom", tag: "Integration", label: "Zoom Integration" },
      { href: "/integrations/fathom", tag: "Integration", label: "Fathom Integration" },
    ],
  },
  {
    slug: "fanbasis",
    name: "Fanbasis",
    category: "Payments & High-Ticket Checkout",
    title: "Fanbasis Payment Attribution & Closer Tracking | RevPhlo",
    h1: "Fanbasis Payment Matching & Closer Attribution",
    description:
      "Sync Fanbasis high-ticket payments, split-pay installments, and deposits into RevPhlo so every collected dollar maps to the right closer, setter, and lead source.",
    visual: {
      src: "/visuals/stripe-payment-matching.svg",
      alt: "Fanbasis high-ticket payment records matched in RevPhlo to the exact sales call, closer, setter, and marketing source",
      caption: "Reconcile Fanbasis high-ticket checkouts alongside Stripe and Whop in one verified revenue ledger.",
    },
    intro:
      "Coaching programs, creator-led offers, and high-ticket agencies increasingly process payments through Fanbasis alongside Stripe and Whop. RevPhlo pulls Fanbasis payment records directly into your post-booking attribution ledger so every deposit, pay-in-full, and installment credits the exact closer, setter, and traffic source — even when checkout emails don't match booking emails.",
    highlights: [
      {
        title: "Unified Multi-Processor Cash Collected",
        body: "Combine Fanbasis, Stripe, Whop, and ThriveCart collections into one real-time closer leaderboard and founder dashboard.",
      },
      {
        title: "Deposit Thresholds & Minimum Payment Filters",
        body: "Automatically distinguish deposits from full closes and filter out low-ticket noise so high-ticket close rates stay clean.",
      },
      {
        title: "Instant Closer & Setter Commission Reconciliation",
        body: "Eliminate manual CSV exports from Fanbasis at month-end with verified collected-cash attribution by rep and offer.",
      },
    ],
    faqs: [
      {
        question: "Can RevPhlo combine Fanbasis payments with Stripe and Whop?",
        answer:
          "Yes. Multi-processor teams connect Fanbasis, Stripe, Whop, and ThriveCart into the same RevPhlo workspace so reps and founders see one total collected-cash view.",
      },
    ],
    relatedLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Payment Matching" },
      { href: "/integrations/whop", tag: "Integration", label: "Whop Integration" },
      { href: "/tools/closer-commission-calculator", tag: "Free Tool", label: "Closer Commission Calculator" },
    ],
  },
  {
    slug: "thrivecart",
    name: "ThriveCart",
    category: "Payments & High-Ticket Checkout",
    title: "ThriveCart High-Ticket Sales Attribution Integration | RevPhlo",
    h1: "ThriveCart Payment Matching & Sales Attribution",
    description:
      "Connect ThriveCart checkouts, payment plans, and upsells to RevPhlo so closer leaderboards and traffic-source ROAS reflect verified collected cash.",
    visual: {
      src: "/visuals/stripe-payment-matching.svg",
      alt: "ThriveCart checkout events matched to booked sales calls, closers, setters, and traffic sources inside RevPhlo",
      caption: "Turn ThriveCart high-ticket checkouts and payment plans into verified closer attribution.",
    },
    intro:
      "When closers send custom ThriveCart checkout links on Zoom or Google Meet, payments often land under a different email or company card than the CRM booking. RevPhlo reconciles ThriveCart transactions alongside Stripe, Whop, and Fanbasis so every closer close rate and commission payout reflects real collected cash.",
    highlights: [
      {
        title: "Links Checkout Emails to Booked Calls",
        body: "Match ThriveCart orders to the exact appointment, closer, setter, and UTM source even when buyers pay with a business or spouse's email.",
      },
      {
        title: "Tracks Payment Plans & Failed Rebills",
        body: "Separates initial cash collected from contracted total so founders never overpay commissions on unpaid installments.",
      },
      {
        title: "Works With Any Connected CRM",
        body: "Pairs ThriveCart checkout data cleanly with GoHighLevel, HubSpot, or Close CRM appointments.",
      },
    ],
    faqs: [
      {
        question: "Does ThriveCart require switching away from GoHighLevel or HubSpot?",
        answer:
          "No. RevPhlo links ThriveCart transactions directly to appointments imported from GoHighLevel, HubSpot, or Close CRM.",
      },
    ],
    relatedLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Payment Matching" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Integration" },
      { href: "/tools/closer-commission-calculator", tag: "Free Tool", label: "Closer Commission Calculator" },
    ],
  },
  {
    slug: "typeform",
    name: "Typeform",
    category: "Forms & Lead Qualification",
    title: "Typeform Application & Sales Call Attribution | RevPhlo",
    h1: "Typeform Lead Application & Qualification Integration",
    description:
      "Connect Typeform application forms to RevPhlo to attach qualifying answers directly onto booked sales appointments and see which buyer profiles close at the highest rate.",
    visual: {
      src: "/visuals/call-to-cash-attribution.svg",
      alt: "Typeform application answers matched by email to booked calls and collected revenue in RevPhlo",
      caption: "Attach Typeform qualifying answers directly to appointments and tie buyer segments to collected cash.",
    },
    intro:
      "High-ticket funnels collect critical buyer context in Typeform applications — current revenue, investment readiness, pain points, and goals — yet that data usually stays trapped in Typeform exports while closers fly blind. RevPhlo maps Typeform responses by email directly onto booked appointments so reps and leaders see which application answers predict closed cash.",
    highlights: [
      {
        title: "Maps Qualifying Questions Directly to Appointments",
        body: "Select your Typeform application, map the Email match key, and attach high-priority qualifying answers directly onto every sales call record.",
      },
      {
        title: "See Conversion by Buyer Qualification Segment",
        body: "Stop debating lead quality in Friday meetings — compare show rate, close rate, and cash collected across application brackets.",
      },
      {
        title: "Faster Closer Call Prep",
        body: "Closers see prospect application answers right alongside booking source and past call context before stepping onto the call.",
      },
    ],
    faqs: [
      {
        question: "How does RevPhlo match Typeform submissions to sales calls?",
        answer:
          "During setup you select the application form and map the Email field alongside your qualifying questions; RevPhlo automatically attaches matching submissions to the prospect's booked appointment.",
      },
    ],
    relatedLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Integration" },
      { href: "/research/high-ticket-sales-benchmarks", tag: "Data Study", label: "2026 High-Ticket Sales Benchmarks" },
    ],
  },
  {
    slug: "slack",
    name: "Slack",
    category: "Alerts & Team Cadence",
    title: "Slack Sales Alerts, PCN Notifications & Deal Wins | RevPhlo",
    h1: "Slack Real-Time Deal Wins & PCN Notifications",
    description:
      "Connect Slack to RevPhlo for instant #closed-deals payment alerts, AI post-call note review reminders, and automated weekly sales recaps without reading message history.",
    visual: {
      src: "/visuals/closer-leaderboard-metrics.svg",
      alt: "RevPhlo routing real-time payment wins, PCN review alerts, and weekly sales performance summaries into Slack channels",
      caption: "Keep the whole floor aligned with real-time verified cash alerts and weekly recaps in Slack.",
    },
    intro:
      "High-ticket teams live in Slack — which is why broken EOD reports used to clog Slack threads at 11 PM every night. RevPhlo flips Slack from a manual reporting chore into a live operational pulse: routing verified payment alerts, PCN Ready reminders, PCN Change updates, and automated Weekly Reports into the exact public or private channels you choose.",
    highlights: [
      {
        title: "Verified Payment Received Alerts (#closed-deals)",
        body: "Celebrate real collected cash — not unverified CRM stage drags — automatically as Stripe, Whop, or Fanbasis payments clear.",
      },
      {
        title: "PCN Ready & PCN Changed Notifications",
        body: "Ping reps the moment an AI post-call draft is ready so confirmation takes 1–2 minutes right after the call instead of piling up.",
      },
      {
        title: "Automated Weekly Executive Reports",
        body: "Deliver clean week-over-week team performance summaries straight to your leadership channel.",
      },
      {
        title: "Delivery-Only Privacy",
        body: "RevPhlo only posts configured notifications to channels you invite it into — we never read or store your Slack message history.",
      },
    ],
    faqs: [
      {
        question: "Does RevPhlo work with private Slack channels?",
        answer:
          "Yes. Invite the RevPhlo Slack app to any private channel and it becomes selectable for Payment Received, PCN Ready, PCN Changed, or Weekly Report notifications.",
      },
    ],
    relatedLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Live Sales Leaderboards" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/blog/eod-reports-killing-sales-performance", tag: "Guide", label: "Why Slack EOD Reports Fail" },
    ],
  },
  {
    slug: "zapier",
    name: "Zapier & Webhooks",
    category: "Workflows & Custom Stack",
    title: "Zapier & Webhook Sales Attribution Integration | RevPhlo",
    h1: "Zapier & Custom Webhook Integration for Any Sales Stack",
    description:
      "Use Zapier and webhooks to connect custom CRMs, schedulers, dialers, and payment processors to RevPhlo so every booking, call, and payment lands in one attribution ledger.",
    visual: {
      src: "/visuals/call-to-cash-attribution.svg",
      alt: "Zapier and webhook connectors piping custom CRMs, dialers, and payment gateways into RevPhlo call-to-cash attribution",
      caption: "Connect custom CRMs, booking tools, dialers, or payment processors via Zapier and signed webhooks.",
    },
    intro:
      "Not every 7-figure sales organization runs the exact same tech stack. Alongside native OAuth integrations for GoHighLevel, HubSpot, Close, Fathom, Zoom, Google Meet, Stripe, Whop, Fanbasis, Typeform, and Slack, RevPhlo supports Zapier workflows and webhooks so you can stream custom bookings, payment gateways, or dialer events directly into your unified revenue intelligence dashboard.",
    highlights: [
      {
        title: "Connect Any Payment Gateway or Financing Tool",
        body: "Route custom checkout processors, invoicing tools, or financing approvals into RevPhlo's payment-matching ledger via Zapier.",
      },
      {
        title: "Stream Custom Booking & CRM Events",
        body: "Pipe appointments from custom schedulers, Airtable ops bases, or specialized CRMs without losing closer or UTM attribution.",
      },
      {
        title: "Trigger Downstream Ops & Fulfillment Workflows",
        body: "Fire downstream onboarding, billing, or commission workflows automatically when a verified payment matches a sales call.",
      },
    ],
    faqs: [
      {
        question: "What if our payment processor or scheduler isn't listed as a native OAuth integration?",
        answer:
          "You can connect virtually any payment gateway, booking calendar, or CRM via RevPhlo's Zapier integration and webhooks — our onboarding team confirms the exact setup path during your walkthrough.",
      },
    ],
    relatedLinks: [
      { href: "/integrations", tag: "Hub", label: "View All 13 Integrations" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Integration" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Try Interactive Demo" },
    ],
  },
];
