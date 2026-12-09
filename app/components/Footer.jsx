import Image from "next/image";
import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "AI Post-Call Notes", href: "/features/ai-call-notes" },
      { label: "Revenue Attribution", href: "/features/revenue-attribution" },
      { label: "Stripe Payment Matching", href: "/features/stripe-payment-matching" },
      { label: "Sales Leaderboards", href: "/features/sales-leaderboards" },
      { label: "AI Call Coaching", href: "/features/ai-call-coaching" },
      { label: "Interactive Demo", href: "/demo" },
    ],
  },
  {
    heading: "Integrations",
    links: [
      { label: "All 13 Integrations", href: "/integrations" },
      { label: "GoHighLevel", href: "/integrations/gohighlevel" },
      { label: "HubSpot & Close CRM", href: "/integrations/close" },
      { label: "Fathom & Google Meet", href: "/integrations/google-meet" },
      { label: "Stripe, Whop & Fanbasis", href: "/integrations/fanbasis" },
      { label: "Slack, Typeform & Zapier", href: "/integrations/zapier" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { label: "All Comparisons", href: "/compare" },
      { label: "RevPhlo vs GoHighLevel", href: "/compare/revphlo-vs-gohighlevel-reporting" },
      { label: "RevPhlo vs HubSpot", href: "/compare/revphlo-vs-hubspot-reporting" },
      { label: "RevPhlo vs Close CRM", href: "/compare/revphlo-vs-close-crm-reporting" },
      { label: "RevPhlo vs Hyros", href: "/compare/revphlo-vs-hyros" },
      { label: "RevPhlo vs Gong", href: "/compare/revphlo-vs-gong" },
      { label: "RevPhlo vs Cometly", href: "/compare/revphlo-vs-cometly" },
    ],
  },
  {
    heading: "Tools & Research",
    links: [
      { label: "2026 Sales Benchmark Study", href: "/research/high-ticket-sales-benchmarks" },
      { label: "Free Sales Calculators", href: "/tools" },
      { label: "Close Rate Calculator", href: "/tools/close-rate-calculator" },
      { label: "Commission Calculator", href: "/tools/closer-commission-calculator" },
      { label: "Funnel Leak Calculator", href: "/tools/sales-funnel-leak-calculator" },
      { label: "Blog & Insights", href: "/blog" },
      { label: "About RevPhlo", href: "/about" },
      { label: "Systemized Sales", href: "https://www.systemizedsales.com", external: true },
      { label: "Become an Affiliate", href: "https://revphlo.firstpromoter.com/", external: true, rel: "noopener nofollow sponsored" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" aria-label="RevPhlo home">
              <Image src="/logo.png" alt="RevPhlo" width={112} height={22} className="footer__logo" />
            </Link>
            <p className="footer__tagline">
              Post-booking sales intelligence for high-ticket teams. AI call notes, call-to-cash attribution, live leaderboards, and payment matching.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="footer__col">
              <p className="footer__heading">{col.heading}</p>
              <ul className="footer__list">
                {col.links.map((item) => (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel={item.rel || "noopener"}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href}>{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <span className="footer__copy">&copy; {new Date().getFullYear()} RevPhlo. All rights reserved.</span>
          <div className="footer__legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
