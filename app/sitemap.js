import { posts } from "./blog/blog-data";
import { pageUrl } from "./seo";

const CONTENT_UPDATED = "2026-12-09";

const FEATURE_SLUGS = [
  "ai-call-notes",
  "revenue-attribution",
  "stripe-payment-matching",
  "sales-leaderboards",
  "ai-call-coaching",
];

const INTEGRATION_SLUGS = [
  "gohighlevel",
  "fathom",
  "stripe",
  "hubspot",
  "zoom",
  "whop",
  "close",
  "google-meet",
  "fanbasis",
  "thrivecart",
  "typeform",
  "slack",
  "zapier",
];

const COMPARE_SLUGS = [
  "revphlo-vs-gohighlevel-reporting",
  "revphlo-vs-hubspot-reporting",
  "revphlo-vs-close-crm-reporting",
  "revphlo-vs-gong",
  "revphlo-vs-databox",
  "revphlo-vs-spreadsheets",
  "revphlo-vs-hyros",
  "hyros-pricing",
  "revphlo-vs-cometly",
  "cometly-pricing",
];

const TOOL_SLUGS = [
  "close-rate-calculator",
  "closer-commission-calculator",
  "sales-funnel-leak-calculator",
];

const GUIDE_SLUGS = [
  "best-revenue-attribution-software-high-ticket-sales",
  "best-sales-reporting-tools-high-ticket-teams",
];

function entry(path, { lastModified, changeFrequency, priority }) {
  return {
    url: pageUrl(path),
    lastModified,
    changeFrequency,
    priority,
  };
}

export default function sitemap() {
  const latestPostDate = posts.reduce(
    (latest, post) => (post.date > latest ? post.date : latest),
    posts[0]?.date || CONTENT_UPDATED
  );

  // Legal pages (/privacy-policy, /terms-of-service) are noindex,follow and excluded from sitemap
  const staticPages = [
    entry("/", { lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 1 }),
    entry("/demo", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 }),
    entry("/integrations", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.85 }),
    entry("/compare", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.85 }),
    entry("/tools", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.85 }),
    entry("/research/high-ticket-sales-benchmarks", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 }),
    entry("/blog", { lastModified: latestPostDate, changeFrequency: "weekly", priority: 0.8 }),
    entry("/about", { lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.7 }),
  ];

  const featurePages = FEATURE_SLUGS.map((slug) =>
    entry(`/features/${slug}`, {
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const integrationPages = INTEGRATION_SLUGS.map((slug) =>
    entry(`/integrations/${slug}`, {
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const comparePages = COMPARE_SLUGS.map((slug) =>
    entry(`/compare/${slug}`, {
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const toolPages = TOOL_SLUGS.map((slug) =>
    entry(`/tools/${slug}`, {
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const guidePages = GUIDE_SLUGS.map((slug) =>
    entry(`/blog/${slug}`, {
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const blogPages = posts.map((post) =>
    entry(`/blog/${post.slug}`, {
      lastModified: post.date,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticPages,
    ...featurePages,
    ...integrationPages,
    ...comparePages,
    ...toolPages,
    ...guidePages,
    ...blogPages,
  ];
}
