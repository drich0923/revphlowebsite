import Link from "next/link";
import { SubpageFooter, SubpageNav } from "../components/ArticleLayout";
import { Icon } from "../components/Icons";
import { breadcrumbSchema, pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Compare RevPhlo | Sales Intelligence Comparisons",
  description:
    "Compare RevPhlo against GoHighLevel reporting, HubSpot, Close CRM, Gong, Hyros, Cometly, Databox, and Google Sheets for high-ticket sales teams.",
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
    desc: "General-purpose DIY dashboard builders vs. pre-built high-ticket sales intelligence connected natively to your CRM, recordings, and payments.",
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
    <div className="site subpage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SubpageNav />

      <main id="main" className="subpage__main">
        <div className="subpage__hub">
          <div className="protocol">
            <span className="protocol__index">01</span>
            <span className="protocol__eyebrow">Comparisons</span>
            <span className="protocol__tick" aria-hidden="true" />
          </div>
          <h1 className="subpage__hero-title">How RevPhlo Compares Across the High-Ticket Stack</h1>
          <p className="subpage__hero-sub">
            RevPhlo doesn&rsquo;t force you to rip out your CRM or ad tracker. See exactly where CRMs, ad trackers, BI tools, and spreadsheets stop — and what post-booking sales intelligence adds.
          </p>

          <div className="hub-grid">
            {COMPARISONS.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="hub-card">
                <div>
                  <span className="hub-card__tag">{c.tag}</span>
                  <h2 className="hub-card__title">{c.title}</h2>
                  <p className="hub-card__desc">{c.desc}</p>
                </div>
                <span className="hub-card__cta">Read comparison &rarr;</span>
              </Link>
            ))}
          </div>

          <section className="subpage-cta">
            <h2 className="subpage-cta__title">Want to see RevPhlo on real high-ticket data?</h2>
            <p className="subpage-cta__desc">
              Explore our guided sandbox or read our{" "}
              <Link href="/blog/best-revenue-attribution-software-high-ticket-sales">attribution buyer guide</Link> and{" "}
              <Link href="/blog/best-sales-reporting-tools-high-ticket-teams">sales reporting buyer guide</Link>.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary">
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/#book" className="btn btn--ghost">
                Book a 20-Min Diagnostic
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
