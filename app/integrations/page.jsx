import Link from "next/link";
import { SubpageFooter, SubpageNav, T } from "../components/ArticleLayout";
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
          Integrations
        </p>
        <h1 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: "clamp(34px, 5vw, 48px)", lineHeight: 1.12, letterSpacing: -0.8, color: T.dark, marginBottom: 16 }}>
          Plugs Into Your Existing High-Ticket Stack
        </h1>
        <p style={{ fontSize: 18, color: T.text2, lineHeight: 1.65, maxWidth: 680, marginBottom: 44 }}>
          You don&rsquo;t need GoHighLevel, Fathom, and Stripe to run RevPhlo. Connect your CRM (GoHighLevel, HubSpot, or Close), your call recorder (Fathom, Zoom, Google Meet, or HubSpot), and your payment processors (Stripe, Whop, Fanbasis, ThriveCart, or Zapier) into one verified post-booking view.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 56 }}>
          {INTEGRATIONS_DATA.map((item) => (
            <Link
              key={item.slug}
              href={`/integrations/${item.slug}`}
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
                  {item.category}
                </span>
                <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 23, color: T.dark, lineHeight: 1.25, marginBottom: 10 }}>
                  {item.name} + RevPhlo
                </h2>
                <p style={{ fontSize: 14.5, color: T.text2, lineHeight: 1.65 }}>{item.description}</p>
              </div>
              <span style={{ display: "inline-block", marginTop: 18, fontSize: 14, fontWeight: 600, color: T.blue }}>
                View integration details &rarr;
              </span>
            </Link>
          ))}
        </div>

        <section style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 16, padding: "32px 32px", marginBottom: 40 }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 24, color: T.dark, marginBottom: 12 }}>
            Using a Custom Dialer, Calendar, or Processor?
          </h2>
          <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.7 }}>
            Alongside native integrations for CRMs, call recorders, and checkout tools, RevPhlo supports{" "}
            <Link href="/integrations/zapier" style={{ color: T.blue, textDecoration: "underline" }}>Zapier &amp; webhooks</Link>, Aloware call ingestion, and custom payment workflows. Confirm your exact stack during a{" "}
            <Link href="/#book" style={{ color: T.blue, textDecoration: "underline" }}>20-minute walkthrough</Link> or explore the{" "}
            <Link href="/demo" style={{ color: T.blue, textDecoration: "underline" }}>interactive demo</Link>.
          </p>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
