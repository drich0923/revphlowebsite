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
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Integration" },
    ],
  },
];
