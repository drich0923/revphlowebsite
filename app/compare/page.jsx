import Link from "next/link";
import { SubpageFooter, SubpageNav, T } from "../components/ArticleLayout";
import { breadcrumbSchema, pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Compare RevPhlo | Sales Intelligence Comparisons",
  description:
    "Compare RevPhlo against GoHighLevel reporting, HubSpot, Hyros, Cometly, Databox, and Google Sheets for high-ticket sales teams.",
  path: "/compare",
});

const COMPARISONS = [
  {
    slug: "revphlo-vs-gohighlevel-reporting",
    tag: "CRM Layer",
    title: "RevPhlo vs GoHighLevel Reporting",
    desc: "What GoHighLevel covers pre-booking, where GHL reporting stops, and how RevPhlo adds closer cash attribution and AI call notes.",
  },
  {
    slug: "revphlo-vs-hubspot-reporting",
    tag: "CRM Layer",
    title: "RevPhlo vs HubSpot Reporting",
    desc: "Why HubSpot marketing attribution and pipeline reports still leave setter-closer cash gaps — and how RevPhlo connects via OAuth.",
  },
  {
    slug: "revphlo-vs-close-crm-reporting",
    tag: "CRM Layer",
    title: "RevPhlo vs Close CRM Reporting",
    desc: "What Close CRM handles well for outbound calling, where native Close reporting stops, and how RevPhlo adds AI call notes and cash attribution.",
  },
  {
    slug: "revphlo-vs-gong",
    tag: "Revenue Intelligence",
    title: "RevPhlo vs Gong",
    desc: "Enterprise Salesforce conversation intelligence vs. purpose-built high-ticket revenue intelligence across GHL, HubSpot, Close, Stripe, and Whop.",
  },
  {
    slug: "revphlo-vs-hyros",
    tag: "Attribution",
    title: "RevPhlo vs Hyros",
    desc: "Ad-click tracking and CAPI optimization vs. full post-booking sales intelligence, closer coaching, AI call notes, and payment matching.",
  },
  {
    slug: "hyros-pricing",
    tag: "Pricing Guide",
    title: "Hyros Pricing Breakdown (2026)",
    desc: "How Hyros revenue-tiered pricing scales for high-ticket call funnels, what post-booking gaps remain, and how RevPhlo compares.",
  },
  {
    slug: "revphlo-vs-cometly",
    tag: "Attribution",
    title: "RevPhlo vs Cometly",
    desc: "Paid media attribution for media buyers vs. call-to-cash closer performance, AI post-call notes, and live sales leaderboards.",
  },
  {
    slug: "cometly-pricing",
    tag: "Pricing Guide",
    title: "Cometly Pricing Breakdown (2026)",
    desc: "How Cometly ad-spend pricing scales, where marketing attribution stops, and how RevPhlo covers the post-booking sales floor.",
  },
  {
    slug: "revphlo-vs-databox",
    tag: "BI Dashboards",
    title: "RevPhlo vs Databox",
    desc: "General-purpose DIY dashboard builders vs. pre-built high-ticket sales intelligence connected natively to GHL, Fathom, and Stripe.",
  },
  {
    slug: "revphlo-vs-spreadsheets",
    tag: "Manual Ops",
    title: "RevPhlo vs Spreadsheets & EOD Forms",
    desc: "The real cost of running a 7-figure sales floor on Google Sheets and manual 11 PM rep EOD forms vs. automated reporting.",
  },
];

export default function CompareHub() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Compare", path: "/compare" },
  ]);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "var(--font-dm-sans), sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <style>{`
        @media (max-width: 768px) {
          .sub-nav-links a:not(:last-child) { display: none !important; }
          .sub-nav-links { gap: 0 !important; }
        }
      `}</style>
      <SubpageNav />

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "64px 24px 96px" }}>
        <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: T.blue, fontWeight: 700, marginBottom: 14 }}>
          Comparisons
        </p>
        <h1 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: "clamp(34px, 5vw, 48px)", lineHeight: 1.12, letterSpacing: -0.8, color: T.dark, marginBottom: 16 }}>
          How RevPhlo Compares Across the High-Ticket Stack
        </h1>
        <p style={{ fontSize: 18, color: T.text2, lineHeight: 1.65, maxWidth: 660, marginBottom: 44 }}>
          RevPhlo doesn&rsquo;t force you to rip out your CRM or ad tracker. See exactly where CRMs, ad trackers, BI tools, and spreadsheets stop — and what post-booking sales intelligence adds.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 56 }}>
          {COMPARISONS.map((c) => (
            <Link
              key={c.slug}
              href={`/compare/${c.slug}`}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: T.white,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: "28px 28px",
                textDecoration: "none",
                boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
              }}
            >
              <div>
                <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.4, color: T.blue, background: T.blueBg, padding: "4px 10px", borderRadius: 99, marginBottom: 14 }}>
                  {c.tag}
                </span>
                <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 22, color: T.dark, lineHeight: 1.25, marginBottom: 10 }}>
                  {c.title}
                </h2>
                <p style={{ fontSize: 14.5, color: T.text2, lineHeight: 1.65 }}>{c.desc}</p>
              </div>
              <span style={{ display: "inline-block", marginTop: 18, fontSize: 14, fontWeight: 600, color: T.blue }}>
                Read comparison &rarr;
              </span>
            </Link>
          ))}
        </div>

        <section style={{ background: T.dark, borderRadius: 16, padding: "40px 36px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 28, color: T.white, marginBottom: 12 }}>
            Want to see RevPhlo on real high-ticket data?
          </h2>
          <p style={{ fontSize: 15.5, color: "#9CA3AF", maxWidth: 540, margin: "0 auto 24px", lineHeight: 1.65 }}>
            Explore our guided sandbox or read our <Link href="/blog/best-revenue-attribution-software-high-ticket-sales" style={{ color: "#93C5FD", textDecoration: "underline" }}>attribution buyer guide</Link> and <Link href="/blog/best-sales-reporting-tools-high-ticket-teams" style={{ color: "#93C5FD", textDecoration: "underline" }}>sales reporting buyer guide</Link>.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link href="/demo" style={{ padding: "13px 28px", borderRadius: 12, background: T.blue, color: T.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              Try Interactive Demo &rarr;
            </Link>
            <Link href="/#book" style={{ padding: "13px 28px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", color: T.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              Book a 20-Min Diagnostic
            </Link>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
