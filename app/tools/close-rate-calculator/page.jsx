import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import { CloseRateCalculator } from "../CalculatorsClient";
import { SITE_URL, breadcrumbSchema, pageMeta } from "../../seo";

const PATH = "/tools/close-rate-calculator";

export const metadata = pageMeta({
  title: "High-Ticket Close Rate & Show Rate Calculator (2026) | RevPhlo",
  description:
    "Free interactive high-ticket close rate and show rate calculator. Separate no-shows from held calls, calculate cash per show, and benchmark against 2026 active sales floor data.",
  path: PATH,
});

export default function CloseRateCalculatorPage() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Tools", path: "/tools" },
    { name: "Close Rate Calculator", path: PATH },
  ]);

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "RevPhlo High-Ticket Close Rate & Show Rate Calculator",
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
        name: "What is the formula for true high-ticket close rate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "True close rate equals confirmed paid closes divided by held calls (shows) in the same period. Leaving no-shows out of the denominator prevents setter or reminder failures from distorting closer conversion metrics.",
        },
      },
      {
        "@type": "Question",
        name: "What is a good show rate and close rate for high-ticket sales in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Across active high-ticket sales floors analyzed in RevPhlo's 2026 Benchmark Report, the median show rate is 54.1% (top quartile: 66.8%), the median true close rate on held calls is 23.4% (top quartile: 32.7%), and median cash collected per held show is $1,234 (top quartile: $2,155).",
        },
      },
    ],
  };

  return (
    <ArticleLayout
      relatedLinks={[
        { href: "/tools/closer-commission-calculator", tag: "Free Tool", label: "Closer Commission Calculator" },
        { href: "/tools/sales-funnel-leak-calculator", tag: "Free Tool", label: "Sales Funnel Leak Calculator" },
        { href: "/research/high-ticket-sales-benchmarks", tag: "Data Study", label: "2026 High-Ticket Sales Benchmark Report" },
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
        <span>Close Rate Calculator</span>
      </nav>

      <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: "#3361FF", fontWeight: 600, marginBottom: 14 }}>
        Interactive Calculator
      </div>

      <h1>High-Ticket Close Rate &amp; Show Rate Calculator</h1>

      <p>
        Enter your monthly booked calls, held calls, confirmed paid closes, and average cash collected per close to calculate your <strong>true close rate</strong>, <strong>show rate</strong>, and <strong>cash per show</strong> — benchmarked directly against our <Link href="/research/high-ticket-sales-benchmarks">2026 High-Ticket Sales Benchmark Report</Link>.
      </p>

      <CloseRateCalculator />

      <h2>How to Interpret Your Numbers</h2>
      <ul>
        <li><strong>True Close Rate = Confirmed Payments &divide; Held Shows:</strong> Never divide closes by booked calls when evaluating a closer. No-shows belong to calendar confirmation, speed-to-lead, and lead quality.</li>
        <li><strong>Cash Collected Per Show:</strong> Your cleanest single metric for floor efficiency because it blends close rate, offer price, and pay-in-full ratio into one number you can compare against cost per booked call.</li>
        <li><strong>Segment by Source Before Coaching:</strong> As we detail in our <Link href="/blog/close-rate-tracking-software">close rate tracking software guide</Link>, a floor-wide drop in close rate often comes from a traffic-source mix shift rather than closer skill.</li>
      </ul>
    </ArticleLayout>
  );
}
