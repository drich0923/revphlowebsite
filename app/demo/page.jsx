import Image from "next/image";
import Link from "next/link";
import DemoOptInForm from "./DemoOptInForm";
import styles from "./demo.module.css";
import { breadcrumbSchema, pageMeta } from "../seo";

export const metadata = {
  ...pageMeta({
    title: "Interactive RevPhlo Demo",
    description:
      "Explore sample sales results with a guided tour. Compare team performance, review calls and applications, and book a walkthrough.",
    path: "/demo",
  }),
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const FEATURES = [
  "Click through the executive dashboard",
  "Compare results and filter team performance",
  "Explore application analytics and rep insights",
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="m5 10.5 3.1 3.1L15.5 6" />
    </svg>
  );
}

function ProductPreview() {
  return (
    <div className={styles.preview} aria-hidden="true">
      <div className={styles.previewTopbar}>
        <div className={styles.previewDots}><span /><span /><span /></div>
        <span>Executive Dashboard</span>
        <span className={styles.previewLive}><i /> SAMPLE DATA</span>
      </div>
      <div className={styles.previewBody}>
        <div className={styles.previewSidebar}>
          <div className={styles.previewMark}>R</div>
          {[0, 1, 2, 3, 4].map((item) => <span key={item} className={item === 0 ? styles.previewNavActive : ""} />)}
        </div>
        <div className={styles.previewContent}>
          <div className={styles.previewHeading}>
            <div><span>OVERVIEW</span><strong>Sales performance</strong></div>
            <span className={styles.previewFilter}>This month</span>
          </div>
          <div className={styles.previewStats}>
            <div><span>Cash collected</span><strong>$570,133</strong><em>+12.8%</em></div>
            <div><span>Close rate</span><strong>31.4%</strong><em>+4.2%</em></div>
            <div><span>Calls taken</span><strong>695</strong><em>+8.1%</em></div>
          </div>
          <div className={styles.previewGrid}>
            <div className={styles.chartCard}>
              <div className={styles.cardTitle}><span>Revenue trend</span><em>LAST 30 DAYS</em></div>
              <div className={styles.chart}>
                {[32, 47, 38, 59, 52, 76, 68, 92, 79, 100, 88, 112].map((height, index) => (
                  <span key={index} style={{ height: `${height}px` }} />
                ))}
              </div>
            </div>
            <div className={styles.leaderCard}>
              <div className={styles.cardTitle}><span>Top closers</span><em>REVENUE</em></div>
              <div className={styles.leader}><i>1</i><span>Marcus T.</span><strong>$84,200</strong></div>
              <div className={styles.leader}><i>2</i><span>Cami L.</span><strong>$71,450</strong></div>
              <div className={styles.leader}><i>3</i><span>Kyle P.</span><strong>$63,800</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoPage() {
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Interactive Demo", path: "/demo" },
  ]);

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <a className={styles.skipLink} href="#demo-form">Skip to access form</a>
      <header className={styles.header}>
        <Link href="/" aria-label="RevPhlo home" className={styles.logo}>
          <Image src="/logo.png" alt="RevPhlo" width={132} height={26} priority />
        </Link>
        <a className={styles.login} href="https://app.revphlo.com">
          Already a customer? <span>Log in</span>
        </a>
      </header>

      <main className={styles.main}>
        <section className={styles.copy}>
          <div className={styles.eyebrow}><span /> INTERACTIVE PRODUCT DEMO</div>
          <h1>See what your sales team has been <em>missing.</em></h1>
          <p className={styles.subhead}>
            Get hands-on with RevPhlo. Follow a guided tour through sample sales results,
            compare team performance, and explore calls and applications.
          </p>
          <ul className={styles.featureList}>
            {FEATURES.map((feature) => (
              <li key={feature}><CheckIcon /> {feature}</li>
            ))}
          </ul>
        </section>

        <section className={styles.previewWrap}>
          <div className={styles.previewLabel}><span>YOUR SANDBOX INCLUDES</span><span>Sample data &middot; Guided tour</span></div>
          <ProductPreview />
        </section>

        <aside id="demo-form" className={styles.formCard}>
          <div className={styles.formGlow} aria-hidden="true" />
          <DemoOptInForm />
        </aside>
      </main>

      <section
        aria-label="What you will explore in the sandbox"
        style={{
          maxWidth: 1120,
          margin: "24px auto 48px",
          padding: "32px 24px 0",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#F9FAFB", marginBottom: 16 }}>
          What you&rsquo;ll see inside the live RevPhlo sandbox
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, fontSize: 14, color: "#9CA3AF", lineHeight: 1.6 }}>
          <div>
            <strong style={{ color: "#F3F4F6", display: "block", marginBottom: 6 }}>
              <Link href="/features/revenue-attribution" style={{ color: "#93C5FD", textDecoration: "underline" }}>Call-to-Cash Attribution</Link>
            </strong>
            Filter verified cash collected, true close rate, and blended show rate across ad sources, funnels, setters, and closers.
          </div>
          <div>
            <strong style={{ color: "#F3F4F6", display: "block", marginBottom: 6 }}>
              <Link href="/features/ai-call-notes" style={{ color: "#93C5FD", textDecoration: "underline" }}>AI Post-Call Notes</Link>
            </strong>
            Inspect structured Fathom call outcomes, objections, and next steps synced automatically to GoHighLevel and HubSpot.
          </div>
          <div>
            <strong style={{ color: "#F3F4F6", display: "block", marginBottom: 6 }}>
              <Link href="/features/stripe-payment-matching" style={{ color: "#93C5FD", textDecoration: "underline" }}>Stripe Payment Matching</Link>
            </strong>
            See how mismatched checkout emails, payment plans, failed charges, and refunds reconcile cleanly to the right closer.
          </div>
          <div>
            <strong style={{ color: "#F3F4F6", display: "block", marginBottom: 6 }}>
              <Link href="/features/sales-leaderboards" style={{ color: "#93C5FD", textDecoration: "underline" }}>Live Leaderboards &amp; Portals</Link>
            </strong>
            Preview real-time closer rankings, personal rep KPI portals, and{" "}
            <Link href="/integrations" style={{ color: "#93C5FD", textDecoration: "underline" }}>native stack integrations</Link>.
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>&copy; {new Date().getFullYear()} RevPhlo</span>
        <Link href="/compare">Compare</Link>
        <Link href="/blog">Blog</Link>
        <a href="https://revphlo.firstpromoter.com/" target="_blank" rel="noopener nofollow sponsored">Become an Affiliate</a>
        <span>Built for high-performing sales teams.</span>
      </footer>
    </div>
  );
}
