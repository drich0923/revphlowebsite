import Link from "next/link";
import { posts } from "./blog-data";
import { SubpageNav, SubpageFooter } from "../components/ArticleLayout";
import { breadcrumbSchema } from "../seo";

const FEATURED_GUIDES = [
  {
    slug: "best-revenue-attribution-software-high-ticket-sales",
    title: "5 Best Revenue Attribution Tools for High-Ticket Sales Teams in 2026",
    description:
      "Revenue attribution tools for high-ticket setter-closer teams compared by how they trace cash collected from ad click through the closer to Stripe.",
    category: "Buyer Guide",
    readTime: "6 min read",
    date: "2026-09-30",
  },
  {
    slug: "best-sales-reporting-tools-high-ticket-teams",
    title: "7 Best Sales Reporting Tools for High-Ticket Sales Teams in 2026",
    description:
      "Sales reporting tools for high-ticket teams compared by GoHighLevel and HubSpot CRM fit, Stripe payment matching, AI post-call notes, and leaderboards.",
    category: "Buyer Guide",
    readTime: "7 min read",
    date: "2026-09-30",
  },
];

const QUICK_HUBS = [
  { href: "/research/high-ticket-sales-benchmarks", tag: "2026 Study", label: "High-Ticket Benchmarks" },
  { href: "/tools", tag: "Free Tools", label: "Sales Calculators" },
  { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Attribution" },
  { href: "/integrations", tag: "Stack", label: "All 13 Integrations" },
  { href: "/compare", tag: "Compare", label: "RevPhlo Comparisons" },
];

export default function Blog() {
  const allPosts = [...FEATURED_GUIDES, ...posts];
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div className="site subpage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SubpageNav />

      <main id="main" className="subpage__main">
        <div className="subpage__hub subpage__hub--narrow">
          <div className="protocol">
            <span className="protocol__index">01</span>
            <span className="protocol__eyebrow">Blog &amp; Guides</span>
            <span className="protocol__tick" aria-hidden="true" />
          </div>
          <h1 className="subpage__hero-title">Sales Intelligence Insights</h1>
          <p className="subpage__hero-sub">
            Practical guides on sales analytics, call-to-cash revenue attribution, AI post-call notes, closer leaderboards, and replacing manual reporting.
          </p>

          <section aria-label="Explore product and comparison pages" className="hub-grid hub-grid--compact">
            {QUICK_HUBS.map((hub) => (
              <Link key={hub.href} href={hub.href} className="hub-card hub-card--compact">
                <span className="related-tile__tag">{hub.tag}</span>
                <span className="related-tile__label" style={{ fontSize: 14.5 }}>
                  {hub.label}
                </span>
              </Link>
            ))}
          </section>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {allPosts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} className="hub-card">
                <div>
                  <div className="hub-card__meta">
                    <span className="hub-card__tag" style={{ marginBottom: 0 }}>
                      {post.category}
                    </span>
                    <span className="hub-card__meta-text">{post.readTime}</span>
                    {post.date ? <span className="hub-card__meta-text">{post.date}</span> : null}
                  </div>
                  <h2 className="hub-card__title" style={{ fontSize: 24 }}>
                    {post.title}
                  </h2>
                  <p className="hub-card__desc">{post.description}</p>
                </div>
                <span className="hub-card__cta">Read guide &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
