import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import { CommissionCalculator } from "../CalculatorsClient";
import { SITE_URL, breadcrumbSchema, pageMeta } from "../../seo";

const PATH = "/tools/closer-commission-calculator";

export const metadata = pageMeta({
  title: "High-Ticket Closer & Setter Commission Calculator | RevPhlo",
  description:
    "Free high-ticket sales commission calculator. Model closer and setter payouts on collected cash vs. signed deals across pay-in-full, split-pay deposits, failed rebills, and refunds.",
  path: PATH,
});

export default function CloserCommissionCalculatorPage() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Tools", path: "/tools" },
    { name: "Closer Commission Calculator", path: PATH },
  ]);

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "RevPhlo High-Ticket Closer & Setter Commission Calculator",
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
        name: "Should high-ticket closers be paid on signed contract value or collected cash?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Always anchor closer variable compensation to verified collected cash. Paying commissions on signed contract value creates cash strain whenever split-pay installments fail, buyers cancel, or refunds occur.",
        },
      },
      {
        "@type": "Question",
        name: "How do sales teams automate commission tracking across Stripe, Whop, and Fanbasis?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "RevPhlo connects directly to Stripe, Whop, Fanbasis, ThriveCart, and Zapier to match every payment (even with mismatched checkout emails) back to the exact closer, setter, and call — eliminating manual month-end CSV reconciliation.",
        },
      },
    ],
  };

  return (
    <ArticleLayout
      relatedLinks={[
        { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Payment Matching" },
        { href: "/tools/close-rate-calculator", tag: "Free Tool", label: "Close Rate & Show Rate Calculator" },
        { href: "/blog/stripe-payment-attribution-to-sales-rep", tag: "Guide", label: "Payment Attribution to Sales Reps" },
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
        <span>Closer Commission Calculator</span>
      </nav>

      <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: "#3361FF", fontWeight: 600, marginBottom: 14 }}>
        Interactive Calculator
      </div>

      <h1>High-Ticket Closer &amp; Setter Commission Calculator</h1>

      <p>
        Model your monthly sales commission payout across pay-in-full offers, split-pay deposits, failed rebills, and refunds — and see exactly how much cash margin you protect by anchoring commissions to <strong>verified collected cash</strong> rather than CRM &ldquo;Closed Won&rdquo; totals.
      </p>

      <CommissionCalculator />

      <h2>Why Manual Commission Tracking Breaks Past $150K/Month</h2>
      <p>
        Once your floor runs across multiple payment links (<Link href="/integrations/stripe">Stripe</Link>, <Link href="/integrations/whop">Whop</Link>, <Link href="/integrations/fanbasis">Fanbasis</Link>, or <Link href="/integrations/thrivecart">ThriveCart</Link>), reconciliation turns into a 6-hour month-end spreadsheet audit. Buyers book calls with a personal Gmail address and pay with a company card, split-pay rebills fail silently in month two, and setters lose credit on multi-touch deals. RevPhlo reconciles every cleared dollar automatically to the exact closer, setter, and lead source.
      </p>
    </ArticleLayout>
  );
}
