import Link from "next/link";
import { SubpageFooter, SubpageNav } from "../components/ArticleLayout";
import { Icon } from "../components/Icons";
import { breadcrumbSchema, pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Free High-Ticket Sales Calculators & Tools | RevPhlo",
  description:
    "Free interactive high-ticket sales calculators benchmarked against 2026 RevPhlo data: True Close Rate & Show Rate Calculator, Closer Commission Calculator, and Sales Funnel Leak Calculator.",
  path: "/tools",
});

const TOOLS = [
  {
    href: "/tools/close-rate-calculator",
    tag: "Show & Close Math",
    title: "True Close Rate & Show Rate Calculator",
    desc: "Separate no-shows from held calls, calculate cash collected per show, benchmark against 2026 active-floor medians (54.1% show / 23.4% close), and model +5pt revenue lift.",
  },
  {
    href: "/tools/closer-commission-calculator",
    tag: "Compensation",
    title: "High-Ticket Closer & Setter Commission Calculator",
    desc: "Compare risky signed-deal payouts against net collected-cash commissions across pay-in-full, split-pay deposits, failed rebills, and refunds.",
  },
  {
    href: "/tools/sales-funnel-leak-calculator",
    tag: "Pipeline Audit",
    title: "Sales Funnel Leak & Speed-to-Lead Calculator",
    desc: "Quantify monthly cash leaking from uncalled leads (41% industry average), no-shows, and closer hours burned on manual EOD reports.",
  },
];

export default function ToolsHub() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Sales Tools", path: "/tools" },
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
            <span className="protocol__eyebrow">Free Sales Operations Tools</span>
            <span className="protocol__tick" aria-hidden="true" />
          </div>
          <h1 className="subpage__hero-title">High-Ticket Sales Calculators Built on Real Floor Data</h1>
          <p className="subpage__hero-sub">
            Stop guessing your true close rate, commission exposure, or pipeline leaks in broken spreadsheets. Every calculator below is benchmarked against RevPhlo&rsquo;s{" "}
            <Link href="/research/high-ticket-sales-benchmarks">2026 High-Ticket Sales Benchmark Report</Link>.
          </p>

          <div className="hub-grid">
            {TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href} className="hub-card">
                <div>
                  <span className="hub-card__tag">{tool.tag}</span>
                  <h2 className="hub-card__title">{tool.title}</h2>
                  <p className="hub-card__desc">{tool.desc}</p>
                </div>
                <span className="hub-card__cta">Open calculator &rarr;</span>
              </Link>
            ))}
          </div>

          <section className="subpage-cta">
            <h2 className="subpage-cta__title">
              Want these numbers calculated automatically from your live calls and payments?
            </h2>
            <p className="subpage-cta__desc">
              RevPhlo connects your CRM, call recordings, and payment processors so show rate, true close rate, and cash collected update automatically without manual EODs.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary">
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/research/high-ticket-sales-benchmarks" className="btn btn--ghost">
                Read 2026 Benchmark Study
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
