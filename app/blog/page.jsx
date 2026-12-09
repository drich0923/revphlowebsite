import Link from "next/link";
import { posts } from "./blog-data";
import { SubpageNav, SubpageFooter, T } from "../components/ArticleLayout";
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
  { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Attribution Software" },
  { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
  { href: "/features/stripe-payment-matching", tag: "Feature", label: "Stripe Payment Matching" },
  { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Integration" },
  { href: "/compare", tag: "Comparisons", label: "RevPhlo vs GHL, Hyros, HubSpot & More" },
];

export default function Blog() {
  const allPosts = [...FEATURED_GUIDES, ...posts];
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "var(--font-dm-sans), sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .blog-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .blog-card:hover { transform: translateY(-3px); box-shadow: 0 12px 36px rgba(0,0,0,0.07); }
        .blog-card-link { text-decoration: none; color: inherit; }
        .blog-card-link:hover .blog-title { color: ${T.blue}; }
        .blog-title { transition: color 0.2s ease; }
        @media (max-width: 768px) {
          .sub-nav-links a:not(:last-child) { display: none !important; }
          .sub-nav-links { gap: 0 !important; }
        }
      `}</style>

      <SubpageNav />

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "64px 24px 96px" }}>
        <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: T.blue, fontWeight: 600, marginBottom: 14 }}>
          Blog &amp; Guides
        </p>
        <h1
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: "clamp(36px,5vw,50px)",
            lineHeight: 1.12,
            letterSpacing: -1,
            color: T.dark,
            marginBottom: 14,
          }}
        >
          Sales Intelligence Insights
        </h1>
        <p style={{ fontSize: 18, color: T.text2, lineHeight: 1.65, maxWidth: 620, marginBottom: 36 }}>
          Practical guides on sales analytics, call-to-cash revenue attribution, AI post-call notes, closer leaderboards, and replacing manual reporting.
        </p>

        {/* Product & Comparison Hubs */}
        <section
          aria-label="Explore product and comparison pages"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 12,
            marginBottom: 48,
          }}
        >
          {QUICK_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              style={{
                background: T.white,
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                padding: "14px 16px",
                textDecoration: "none",
              }}
            >
              <span style={{ display: "block", fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.2, color: T.blue }}>
                {hub.tag}
              </span>
              <span style={{ display: "block", fontSize: 13.5, fontWeight: 600, color: T.dark, marginTop: 4, lineHeight: 1.35 }}>
                {hub.label}
              </span>
            </Link>
          ))}
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {allPosts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="blog-card-link">
              <article
                className="blog-card"
                style={{
                  background: T.white,
                  border: `1px solid ${T.border}`,
                  borderRadius: 16,
                  padding: "32px 36px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: T.blue,
                      background: T.blueBg,
                      border: `1px solid ${T.blueBorder}`,
                      padding: "4px 12px",
                      borderRadius: 100,
                    }}
                  >
                    {post.category}
                  </span>
                  <span style={{ fontSize: 13, color: T.text3 }}>{post.readTime}</span>
                  {post.date ? <span style={{ fontSize: 13, color: T.text3 }}>{post.date}</span> : null}
                </div>
                <h2
                  className="blog-title"
                  style={{
                    fontFamily: "var(--font-dm-serif), Georgia, serif",
                    fontSize: 24,
                    lineHeight: 1.3,
                    color: T.dark,
                    marginBottom: 10,
                  }}
                >
                  {post.title}
                </h2>
                <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.65 }}>{post.description}</p>
              </article>
            </Link>
          ))}
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
