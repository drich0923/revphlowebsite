export const SITE_HOST = "www.revphlo.com";
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = "RevPhlo";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/og-image.png?v=20260930`;
export const SOCIAL_IMAGE_ALT = "RevPhlo post booking sales intelligence";

export const DEFAULT_TITLE = "RevPhlo | Revenue & Post-Booking Sales Intelligence Platform";
export const DEFAULT_DESCRIPTION =
  "Revenue intelligence platform and sales performance dashboard for high-ticket teams. AI post-call notes, call-to-cash attribution, closer leaderboards, and Stripe payment matching.";

export const ORGANIZATION_DESCRIPTION =
  "RevPhlo is post booking sales intelligence for high ticket sales teams, with call notes, revenue attribution, leaderboards, and payment matching.";

export const AUTHOR_DYLAN = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#dylan-rich`,
  name: "Dylan Rich",
  jobTitle: "Co-Founder & CEO",
  url: `${SITE_URL}/about`,
  sameAs: [
    "https://www.linkedin.com/in/dylanrich1/",
    "https://www.systemizedsales.com/about#dylan-rich",
  ],
};

export const SOFTWARE_APPLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  publisher: { "@id": `${SITE_URL}/#organization` },
  featureList: [
    "AI post-call notes from Fathom, Zoom, Google Meet, HubSpot, and Aloware recordings",
    "Call-to-cash revenue attribution by source, funnel, calendar, setter, and closer",
    "Live closer and setter leaderboards and rep portals",
    "Automated Stripe, Whop, Fanbasis, ThriveCart, and Zapier payment matching",
    "AI sales call coaching and scorecard QA",
    "GoHighLevel, HubSpot, Close CRM, Zoom, Google Meet, Google Calendar, Fathom, Stripe, Whop, Fanbasis, ThriveCart, Typeform, Slack, and Zapier integrations",
  ],
  screenshot: SOCIAL_IMAGE_URL,
};

export function pageUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function articleSchema({ title, description, path, datePublished = "2026-09-30", dateModified = "2026-12-09", image }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    dateModified,
    author: AUTHOR_DYLAN,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: pageUrl("/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl(path),
    },
    image: image ? pageUrl(image) : pageUrl("/og-image.png"),
  };
}

const noindexRobots = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};

const noindexFollowRobots = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
};

export function pageMeta({ title, description, path, noindex = false, noindexFollow = false, openGraph = {} }) {
  const url = pageUrl(path);
  const robotsConfig = noindexFollow
    ? { robots: noindexFollowRobots }
    : noindex
    ? { robots: noindexRobots }
    : {};

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...robotsConfig,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: SOCIAL_IMAGE_URL,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: SOCIAL_IMAGE_ALT,
        },
      ],
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: SOCIAL_IMAGE_URL, alt: SOCIAL_IMAGE_ALT }],
    },
  };
}

export const POST_META = {
  "speed-to-lead-statistics-and-benchmarks": {
    title: "Speed to Lead Statistics (2026): 32,395 Audited Leads | RevPhlo",
    description:
      "Original 2026 speed-to-lead statistics from 32,395 audited high-ticket leads: why 41.0% of paid leads go uncalled, 201-min median response times, and how to fix it.",
  },
  "high-ticket-crm-dashboard": {
    title: "CRM & Sales Performance Dashboard for High-Ticket Teams",
    description:
      "Why native GoHighLevel and HubSpot CRM dashboards mislead founders, and the 7 sales performance dashboard metrics that tie booked calls to Stripe cash.",
  },
  "b2b-sales-intelligence-platform-for-high-ticket-teams": {
    title: "B2B Sales & Revenue Intelligence Platform Guide | RevPhlo",
    description:
      "Contact databases vs. post-booking revenue intelligence platforms: how high-ticket B2B and coaching sales teams choose the right sales intelligence stack.",
  },
  "close-rate-tracking-software": {
    title: "Close Rate Tracking Software for Sales Calls | RevPhlo",
    description:
      "How to track show rate and close rate on sales calls accurately, what close rate tracking software should do, and how RevPhlo calculates both.",
  },
  "fathom-call-notes-to-gohighlevel": {
    title: "Fathom Sales Call Notes to GoHighLevel: 3 Ways",
    description:
      "Three ways to get Fathom sales call notes into GoHighLevel: native GHL workflows, Zapier or webhooks, and RevPhlo. What each one does and misses.",
  },
  "stripe-payment-attribution-to-sales-rep": {
    title: "Stripe Payment Attribution to Sales Reps | RevPhlo",
    description:
      "How to attribute Stripe payments to the right closer, setter and lead source, why emails rarely match, and how to keep commissions accurate.",
  },
  "sales-leaderboard-for-closers": {
    title: "Sales Leaderboard for Closers: What to Rank | RevPhlo",
    description:
      "What a sales leaderboard for high-ticket closers should rank, how to keep it live without a spreadsheet, and how to avoid a board reps can game.",
  },
  "eod-reports-killing-sales-performance": {
    title: "Why EOD Reports Hurt Sales Performance | RevPhlo",
    description:
      "End of day reports waste time, produce bad data, and hurt morale. Why high ticket teams are replacing them with real time dashboards.",
  },
  "gohighlevel-reporting-gaps-sales-teams": {
    title: "GoHighLevel Reporting Gaps for Sales Teams | RevPhlo",
    description:
      "GoHighLevel is a strong CRM, but its reporting misses what happens after a call is booked. What high ticket teams still cannot see.",
  },
  "revenue-attribution-high-ticket-sales": {
    title: "Revenue Attribution for High Ticket Sales | RevPhlo",
    description:
      "Most high ticket teams cannot trace revenue back to the source that produced it. How to follow the path from ad click to cash collected.",
  },
  "ai-post-call-notes-sales-teams": {
    title: "AI Post Call Notes for Sales Teams | RevPhlo",
    description:
      "AI post call notes capture objections, commitments, and outcomes from the sales call itself, without asking reps to write a summary.",
  },
  "sales-leaderboards-beyond-vanity-metrics": {
    title: "Sales Leaderboards Beyond Vanity Metrics | RevPhlo",
    description:
      "Most sales leaderboards track the wrong things. How to rank close rate, cash collected, and show rate instead of call volume.",
  },
  "how-to-track-revenue-by-closer": {
    title: "How to Track Revenue by Closer | RevPhlo",
    description:
      "Most sales teams track deals closed, not dollars collected. Why revenue per closer matters and how to measure it without spreadsheets.",
  },
  "stripe-payment-matching-sales-teams": {
    title: "Stripe Payment Matching for Sales Teams | RevPhlo",
    description:
      "Failed charges, partial payments, and refunds pull CRM numbers away from the bank account. How payment matching closes that gap.",
  },
  "setter-closer-model-metrics-that-matter": {
    title: "Setter Closer Metrics That Matter | RevPhlo",
    description:
      "Setter closer teams often track the wrong metrics. A framework for measuring booked calls through collected cash.",
  },
  "why-your-close-rate-is-wrong": {
    title: "Why Your Close Rate Is Probably Wrong | RevPhlo",
    description:
      "Close rate goes wrong when the denominator is off, no shows are ignored, or CRM stages stand in for real outcomes. How to calculate it.",
  },
  "coaching-closers-with-call-data": {
    title: "Coach Closers With Call Data | RevPhlo",
    description:
      "Most sales coaching relies on anecdotes and gut feel. How to use call data, objection patterns, and payment outcomes instead.",
  },
  "sales-reporting-remote-teams": {
    title: "Sales Reporting for Remote Teams | RevPhlo",
    description:
      "Remote sales teams cannot rely on hallway updates. How reporting and visibility change when closers work from different places.",
  },
  "hidden-cost-of-no-shows": {
    title: "The Hidden Cost of No Shows | RevPhlo",
    description:
      "No shows cost closer time, distort close rate, and hide setter quality problems. A framework for tracking and reducing them.",
  },
  "crm-data-problems-high-ticket-sales": {
    title: "CRM Data Problems in High Ticket Sales | RevPhlo",
    description:
      "A CRM is strong at pipeline management and weak at sales intelligence. Where CRM data breaks down for high ticket teams.",
  },
  "sales-dashboard-closers-actually-use": {
    title: "Sales Dashboards Closers Will Use | RevPhlo",
    description:
      "Most sales dashboards are built for managers. What a closer facing dashboard needs so reps actually use it.",
  },
  "call-to-cash-revenue-journey-high-ticket": {
    title: "Call to Cash in High Ticket Sales | RevPhlo",
    description:
      "From ad click to Stripe payment, most teams only see fragments. What the full revenue journey looks like in high ticket sales.",
  },
};
