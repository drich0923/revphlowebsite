import Image from "next/image";
import Link from "next/link";
import { SubpageFooter, SubpageNav, T } from "../components/ArticleLayout";
import { AUTHOR_DYLAN, SITE_URL, breadcrumbSchema } from "../seo";

export default function About() {
  const founders = [
    {
      name: "Dylan Rich",
      initials: "DR",
      photo: "/headshot-dylan.jpg",
      title: "Co-Founder & CEO",
      link: { url: "https://www.linkedin.com/in/dylanrich1/", label: "LinkedIn" },
      bio: "Dylan Rich has spent years inside high-ticket sales operations — co-founding Systemized Sales (Inc. 5000 #343), managing closers, reviewing call recordings, reconciling Stripe payments against CRM data, and building the spreadsheets that were supposed to give leadership visibility into what was actually happening after calls were booked. He built RevPhlo to solve the problem he lived with every day: giving sales leaders real-time, trustworthy visibility into post-booking performance without asking anyone to change how they work.",
    },
    {
      name: "Jake Tacher",
      initials: "JT",
      photo: "/headshot-jake.png",
      title: "Co-Founder",
      link: { url: "https://www.systemizedsales.com", label: "Systemized Sales" },
      bio: "Jake is the co-founder of Systemized Sales and brings deep expertise in building and scaling high-ticket sales organizations. He's seen firsthand how fragmented reporting cripples decision-making at scale — and how the right data infrastructure turns a good sales team into a great one. Jake's operational experience across multiple sales organizations directly shapes RevPhlo's product roadmap.",
    },
    {
      name: "Ben Crabb",
      initials: "BC",
      photo: "/headshot-ben.png",
      title: "Co-Founder & Head of Product",
      bio: "Ben leads product development at RevPhlo. As a sales manager who's lived inside the day-to-day chaos of high-ticket operations, he understands exactly which metrics matter, which workflows break, and where teams lose revenue to bad data. Ben ensures every feature RevPhlo ships solves a real problem that sales managers actually face — not just a problem that looks good on a product roadmap.",
    },
  ];

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About RevPhlo",
    url: `${SITE_URL}/about`,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
    author: AUTHOR_DYLAN,
  };

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "var(--font-dm-sans), sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <style>{`
        @media (max-width: 768px) {
          .sub-nav-links a:not(:last-child) { display: none !important; }
          .sub-nav-links { gap: 0 !important; }
        }
      `}</style>

      <SubpageNav />

      <main style={{ maxWidth: 740, margin: "0 auto", padding: "64px 24px 96px" }}>
        <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: T.blue, fontWeight: 600, marginBottom: 14 }}>
          About
        </p>
        <h1
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: "clamp(32px,4vw,44px)",
            lineHeight: 1.15,
            letterSpacing: -0.5,
            color: T.dark,
            marginBottom: 22,
          }}
        >
          Built by sales operators, for sales operators.
        </h1>
        <p style={{ fontSize: 17, color: T.text2, lineHeight: 1.75, marginBottom: 40 }}>
          RevPhlo exists because the reporting tools available to high-ticket sales teams were never actually built for high-ticket sales teams. We lived the problem — now we&rsquo;re building the solution.
        </p>

        {/* Origin story */}
        <div style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 16, padding: "36px 36px", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 22, color: T.dark, marginBottom: 16, lineHeight: 1.3 }}>
            The problem we lived with every day
          </h2>
          <div style={{ fontSize: 15, color: T.text2, lineHeight: 1.75 }}>
            <p style={{ marginBottom: 16 }}>
              The data existed across five different tools, nobody&rsquo;s numbers matched, and by the time you compiled a report it was already outdated. Closers spent 20+ minutes every night on end-of-day reports that were still inaccurate. Managers made decisions on gut feel instead of real attribution data. Revenue leaked through the cracks because nobody could trace a dollar from ad click to Stripe payment.
            </p>
            <p>
              RevPhlo connects directly to the tools high-ticket teams already use —{" "}
              <Link href="/integrations/gohighlevel" style={{ color: T.blue, textDecoration: "underline" }}>GoHighLevel</Link>,{" "}
              <Link href="/integrations/stripe" style={{ color: T.blue, textDecoration: "underline" }}>Stripe</Link>,{" "}
              <Link href="/integrations/fathom" style={{ color: T.blue, textDecoration: "underline" }}>Fathom</Link>,{" "}
              <Link href="/integrations/zoom" style={{ color: T.blue, textDecoration: "underline" }}>Zoom</Link>, and Slack — and turns fragmented data into a unified sales intelligence dashboard.{" "}
              <Link href="/features/ai-call-notes" style={{ color: T.blue, textDecoration: "underline" }}>AI-generated post-call notes</Link>,{" "}
              <Link href="/features/revenue-attribution" style={{ color: T.blue, textDecoration: "underline" }}>automated revenue attribution</Link>,{" "}
              <Link href="/features/sales-leaderboards" style={{ color: T.blue, textDecoration: "underline" }}>live leaderboards</Link>, and{" "}
              <Link href="/features/stripe-payment-matching" style={{ color: T.blue, textDecoration: "underline" }}>Stripe payment matching</Link> — everything the spreadsheet was trying to be, except it&rsquo;s accurate and nobody has to type anything.
            </p>
          </div>
        </div>

        {/* Founders */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 24, color: T.dark, marginBottom: 24, lineHeight: 1.3 }}>
            The team
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {founders.map((f) => (
              <div key={f.name} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 16, padding: "32px 32px" }}>
                <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap" }}>
                  <Image
                    src={f.photo}
                    alt={`${f.name}, ${f.title} at RevPhlo`}
                    width={64}
                    height={64}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                      border: `2px solid ${T.border}`,
                    }}
                  />
                  <div>
                    <p style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 20, color: T.dark, marginBottom: 4 }}>
                      {f.name}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                      <p style={{ fontSize: 14, color: T.blue, fontWeight: 600 }}>{f.title}</p>
                      {f.link && (
                        <a
                          href={f.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: 13,
                            color: T.text3,
                            textDecoration: "none",
                            borderLeft: `1px solid ${T.border}`,
                            paddingLeft: 12,
                          }}
                        >
                          {f.link.label} &nearr;
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 14.5, color: T.text2, lineHeight: 1.75 }}>{f.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why RevPhlo exists */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 24, color: T.dark, marginBottom: 16, lineHeight: 1.3 }}>
            Why RevPhlo exists
          </h2>
          <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.75, marginBottom: 16 }}>
            High-ticket sales teams generate millions in revenue but operate with the reporting infrastructure of a lemonade stand. They use Google Sheets as dashboards, Slack messages as data pipelines, and memory as their source of truth.
          </p>
          <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.75, marginBottom: 16 }}>
            Enterprise CRMs like{" "}
            <Link href="/compare/revphlo-vs-hubspot-reporting" style={{ color: T.blue, textDecoration: "underline" }}>HubSpot</Link> and Salesforce have powerful reporting — but they&rsquo;re built for enterprise sales motions, not the setter-closer model that dominates high-ticket. General-purpose dashboard tools like{" "}
            <Link href="/compare/revphlo-vs-databox" style={{ color: T.blue, textDecoration: "underline" }}>Databox</Link> can visualize data, but they can&rsquo;t generate it. None of them connect the dots between a Fathom call recording, a GoHighLevel appointment, and a Stripe payment.
          </p>
          <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.75 }}>
            RevPhlo is purpose-built sales intelligence software for the teams that fall through those gaps — the ones running real sales operations on GoHighLevel and Stripe who need revenue tracking, post-booking analytics, and coaching insights without migrating their entire stack.
          </p>
        </div>

        {/* What we believe */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 24, color: T.dark, marginBottom: 16, lineHeight: 1.3 }}>
            What we believe
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              {
                title: "Data should be automatic",
                desc: "If a human has to type it, it's already wrong. RevPhlo pulls data directly from source systems — no manual entry, no EOD reports, no Google Forms.",
              },
              {
                title: "Sales teams deserve real tools",
                desc: "A sorted spreadsheet column is not a leaderboard. A Slack message is not a report. Sales operations software should work like the rest of your tech stack — connected, real-time, and reliable.",
              },
              {
                title: "Attribution matters more than activity",
                desc: "Call volume is noise. Revenue per source, cash collected by closer, and close rate by traffic channel — that's signal. RevPhlo tracks what actually drives revenue.",
              },
              {
                title: "The best tool is the one you already use",
                desc: "RevPhlo doesn't replace your CRM, your dialer, or your payment processor. It connects to them and gives you the reporting layer they're missing.",
              },
            ].map((item) => (
              <div key={item.title} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 14, padding: "24px 28px" }}>
                <p style={{ fontSize: 16, fontWeight: 600, color: T.dark, marginBottom: 6 }}>{item.title}</p>
                <p style={{ fontSize: 14.5, color: T.text2, lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", padding: "48px 0 0", borderTop: `1px solid ${T.border}` }}>
          <p style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 26, color: T.dark, marginBottom: 12 }}>
            Ready to see it in action?
          </p>
          <p style={{ fontSize: 15, color: T.text2, lineHeight: 1.65, marginBottom: 28 }}>
            Try the interactive sandbox in 30 seconds or book a 20-minute diagnostic to walk through your team&rsquo;s numbers live.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link
              href="/demo"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                borderRadius: 12,
                background: T.blue,
                color: T.white,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 2px 10px rgba(51,97,255,0.2)",
              }}
            >
              Try Interactive Demo &rarr;
            </Link>
            <Link
              href="/#book"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                borderRadius: 12,
                background: T.white,
                border: `1px solid ${T.border}`,
                color: T.dark,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Book a 20-Min Diagnostic
            </Link>
          </div>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
