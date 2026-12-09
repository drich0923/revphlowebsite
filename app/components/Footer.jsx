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
      { label: "All Integrations", href: "/integrations" },
      { label: "GoHighLevel", href: "/integrations/gohighlevel" },
      { label: "Fathom", href: "/integrations/fathom" },
      { label: "Stripe", href: "/integrations/stripe" },
      { label: "HubSpot", href: "/integrations/hubspot" },
      { label: "Whop & Zoom", href: "/integrations/whop" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { label: "All Comparisons", href: "/compare" },
      { label: "RevPhlo vs GoHighLevel", href: "/compare/revphlo-vs-gohighlevel-reporting" },
      { label: "RevPhlo vs HubSpot", href: "/compare/revphlo-vs-hubspot-reporting" },
      { label: "RevPhlo vs Hyros", href: "/compare/revphlo-vs-hyros" },
      { label: "RevPhlo vs Cometly", href: "/compare/revphlo-vs-cometly" },
      { label: "RevPhlo vs Databox", href: "/compare/revphlo-vs-databox" },
      { label: "RevPhlo vs Spreadsheets", href: "/compare/revphlo-vs-spreadsheets" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog & Insights", href: "/blog" },
      { label: "About RevPhlo", href: "/about" },
      { label: "Best Attribution Tools", href: "/blog/best-revenue-attribution-software-high-ticket-sales" },
      { label: "Best Reporting Tools", href: "/blog/best-sales-reporting-tools-high-ticket-teams" },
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
