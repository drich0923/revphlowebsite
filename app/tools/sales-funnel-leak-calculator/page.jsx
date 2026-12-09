import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import { FunnelLeakCalculator } from "../CalculatorsClient";
import { SITE_URL, breadcrumbSchema, pageMeta } from "../../seo";

const PATH = "/tools/sales-funnel-leak-calculator";

export const metadata = pageMeta({
  title: "High-Ticket Sales Funnel Leak & Speed-to-Lead Calculator | RevPhlo",
  description:
    "Calculate how much monthly cash your high-ticket sales floor is losing to uncalled leads, no-shows, and closer hours burned on manual EOD reports.",
  path: PATH,
});

export default function FunnelLeakCalculatorPage() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Tools", path: "/tools" },
    { name: "Sales Funnel Leak Calculator", path: PATH },
  ]);

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "RevPhlo High-Ticket Sales Funnel Leak Calculator",
    url: `${SITE_URL}${PATH}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What percentage of high-ticket inbound leads go uncalled?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Across 32,395 real inbound high-ticket leads audited in RevPhlo's 2026 Benchmark Study, 41.0% never received a first phone call, and 65.2% of called leads waited more than 60 minutes for first contact.",
        },
      },
      {
        "@type": "Question",
        name: "How much selling time do manual EOD reports cost a high-ticket team?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On a 5-closer team spending 30 minutes per day on manual end-of-day forms, reps burn roughly 55 hours per month on admin — equivalent to over 80 missed 40-minute sales calls.",
        },
      },
    ],
  };

  return (
    <ArticleLayout
      relatedLinks={[
        { href: "/research/high-ticket-sales-benchmarks", tag: "Data Study", label: "2026 High-Ticket Sales Benchmark Report" },
        { href: "/tools/close-rate-calculator", tag: "Free Tool", label: "Close Rate & Show Rate Calculator" },
        { href: "/blog/eod-reports-killing-sales-performance", tag: "Guide", label: "Why Manual EOD Reports Cost Revenue" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#6B7280", marginBottom: 28 }}>
        <Link href="/" style={{ color: "#6B7280", textDecoration: "none" }}>Home</Link>
        {" / "}
        <Link href="/tools" style={{ color: "#6B7280", textDecoration: "none" }}>Free Tools</Link>
        {" / "}
        <span>Sales Funnel Leak Calculator</span>
      </nav>

      <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: "#3361FF", fontWeight: 600, marginBottom: 14 }}>
        Interactive Calculator
      </div>

      <h1>High-Ticket Sales Funnel Leak Calculator</h1>

      <p>
        A six-figure month can hide a massive sales leak. Plug in your monthly lead flow, contact coverage, show rate, close rate, and manual EOD time below to see how much recoverable cash is slipping through the cracks <em>before</em> you spend another dollar on ads.
      </p>

      <FunnelLeakCalculator />

      <h2>Where High-Ticket Funnels Leak Most (2026 Data)</h2>
      <p>
        In our <Link href="/research/high-ticket-sales-benchmarks">2026 High-Ticket Sales Benchmark Report</Link> covering 32,395 inbound leads and 14,161 audited calls, three leaks accounted for the vast majority of lost revenue: <strong>41.0% of inbound leads never receiving a phone call</strong>, <strong>26.3% median no-show rates</strong>, and closers losing 30–60 minutes per day to manual EOD reporting instead of taking follow-up calls.
      </p>
    </ArticleLayout>
  );
}
