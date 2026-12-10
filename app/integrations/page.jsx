import Link from "next/link";
import { SubpageFooter, SubpageNav } from "../components/ArticleLayout";
import { Icon } from "../components/Icons";
import { breadcrumbSchema, pageMeta } from "../seo";
import { INTEGRATIONS_DATA } from "./integrations-data";

export const metadata = pageMeta({
  title: "RevPhlo Integrations | 13+ CRMs, Call Recorders & Payment Tools",
  description:
    "Connect RevPhlo to GoHighLevel, HubSpot, Close CRM, Fathom, Zoom, Google Meet, Stripe, Whop, Fanbasis, ThriveCart, Typeform, Slack, and Zapier without migrating your stack.",
  path: "/integrations",
});

export default function IntegrationsHub() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Integrations", path: "/integrations" },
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
            <span className="protocol__eyebrow">Integrations</span>
            <span className="protocol__tick" aria-hidden="true" />
          </div>
          <h1 className="subpage__hero-title">Plugs Into Your Existing High-Ticket Stack</h1>
          <p className="subpage__hero-sub">
            Connect your CRM, call recorder, and payment processors into one verified post-booking intelligence view &mdash; without migrating pipelines or changing how reps work.
          </p>

          <div className="hub-grid">
            {INTEGRATIONS_DATA.map((item) => (
              <Link key={item.slug} href={`/integrations/${item.slug}`} className="hub-card">
                <div>
                  <span className="hub-card__tag">{item.category}</span>
                  <h2 className="hub-card__title">{item.name} + RevPhlo</h2>
                  <p className="hub-card__desc">{item.description}</p>
                </div>
                <span className="hub-card__cta">View integration details &rarr;</span>
              </Link>
            ))}
          </div>

          <section className="subpage-cta">
            <h2 className="subpage-cta__title">Using a Custom Dialer, Calendar, or Processor?</h2>
            <p className="subpage-cta__desc">
              Alongside native integrations for CRMs, call recorders, and checkout tools, RevPhlo supports{" "}
              <Link href="/integrations/zapier">Zapier &amp; webhooks</Link>, Aloware call ingestion, and custom payment workflows.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary">
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/#book" className="btn btn--ghost">
                Book a 20-Min Walkthrough
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
