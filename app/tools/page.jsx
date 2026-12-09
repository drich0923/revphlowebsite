import Link from "next/link";
import { SubpageFooter, SubpageNav, T } from "../components/ArticleLayout";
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
          Free Sales Operations Tools
        </p>
        <h1 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: "clamp(34px, 5vw, 48px)", lineHeight: 1.12, letterSpacing: -0.8, color: T.dark, marginBottom: 16 }}>
          High-Ticket Sales Calculators Built on Real Floor Data
        </h1>
        <p style={{ fontSize: 18, color: T.text2, lineHeight: 1.65, maxWidth: 680, marginBottom: 44 }}>
          Stop guessing your true close rate, commission exposure, or pipeline leaks in broken spreadsheets. Every calculator below is benchmarked against RevPhlo&rsquo;s{" "}
          <Link href="/research/high-ticket-sales-benchmarks" style={{ color: T.blue, textDecoration: "underline" }}>
            2026 High-Ticket Sales Benchmark Report
          </Link>.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 56 }}>
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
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
                  {tool.tag}
                </span>
                <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 23, color: T.dark, lineHeight: 1.25, marginBottom: 10 }}>
                  {tool.title}
                </h2>
                <p style={{ fontSize: 14.5, color: T.text2, lineHeight: 1.65 }}>{tool.desc}</p>
              </div>
              <span style={{ display: "inline-block", marginTop: 18, fontSize: 14, fontWeight: 600, color: T.blue }}>
                Open calculator &rarr;
              </span>
            </Link>
          ))}
        </div>

        <section style={{ background: T.dark, borderRadius: 16, padding: "40px 36px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 28, color: T.white, marginBottom: 12 }}>
            Want these numbers calculated automatically from your live calls and payments?
          </h2>
          <p style={{ fontSize: 15.5, color: "#9CA3AF", maxWidth: 560, margin: "0 auto 24px", lineHeight: 1.65 }}>
            RevPhlo connects your CRM, call recordings, and payment processors so show rate, true close rate, and cash collected update automatically without manual EODs.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link href="/demo" style={{ padding: "13px 28px", borderRadius: 12, background: T.blue, color: T.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              Try Interactive Demo &rarr;
            </Link>
            <Link href="/research/high-ticket-sales-benchmarks" style={{ padding: "13px 28px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", color: T.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              Read 2026 Benchmark Study
            </Link>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
