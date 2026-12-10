import Image from "next/image";
import Link from "next/link";
import { SubpageFooter, SubpageNav } from "../components/ArticleLayout";
import { Icon } from "../components/Icons";
import { AUTHOR_DYLAN, SITE_URL, breadcrumbSchema } from "../seo";

export default function About() {
  const founders = [
    {
      name: "Dylan Rich",
      photo: "/headshot-dylan.jpg",
      title: "Co-Founder & CEO",
      link: { url: "https://www.linkedin.com/in/dylanrich1/", label: "LinkedIn" },
      bio: "Dylan Rich has spent years inside high-ticket sales operations — co-founding Systemized Sales (Inc. 5000 #343), managing closers, reviewing call recordings, reconciling Stripe payments against CRM data, and building the spreadsheets that were supposed to give leadership visibility into what was actually happening after calls were booked. He built RevPhlo to solve the problem he lived with every day: giving sales leaders real-time, trustworthy visibility into post-booking performance without asking anyone to change how they work.",
    },
    {
      name: "Jake Tacher",
      photo: "/headshot-jake.png",
      title: "Co-Founder",
      link: { url: "https://www.systemizedsales.com", label: "Systemized Sales" },
      bio: "Jake is the co-founder of Systemized Sales and brings deep expertise in building and scaling high-ticket sales organizations. He's seen firsthand how fragmented reporting cripples decision-making at scale — and how the right data infrastructure turns a good sales team into a great one. Jake's operational experience across multiple sales organizations directly shapes RevPhlo's product roadmap.",
    },
    {
      name: "Ben Crabb",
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
    mainEntity: { "@id": `${SITE_URL}/#organization` },
    author: AUTHOR_DYLAN,
  };

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <div className="site subpage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SubpageNav />

      <main id="main" className="subpage__main">
        <div className="subpage__hub subpage__hub--narrow">
          <div className="protocol">
            <span className="protocol__index">01</span>
            <span className="protocol__eyebrow">About RevPhlo</span>
            <span className="protocol__tick" aria-hidden="true" />
          </div>
          <h1 className="subpage__hero-title">Built by sales operators, for sales operators.</h1>
          <p className="subpage__hero-sub">
            RevPhlo exists because the reporting tools available to high-ticket sales teams were never actually built for high-ticket sales teams. We lived the problem &mdash; now we&rsquo;re building the solution.
          </p>

          <div className="article-card article-body" style={{ marginBottom: 40 }}>
            <h2 style={{ marginTop: 0 }}>The problem we lived with every day</h2>
            <p>
              The data existed across five different tools, nobody&rsquo;s numbers matched, and by the time you compiled a report it was already outdated. Closers spent 20+ minutes every night on end-of-day reports that were still inaccurate. Managers made decisions on gut feel instead of real attribution data. Revenue leaked through the cracks because nobody could trace a dollar from ad click to cleared payment.
            </p>
            <p style={{ marginBottom: 0 }}>
              RevPhlo connects directly to the tools high-ticket teams already use &mdash;{" "}
              <Link href="/integrations">your CRM, call recorders, and payment processors</Link> &mdash; and turns fragmented data into a unified sales intelligence dashboard.{" "}
              <Link href="/features/ai-call-notes">AI-drafted post-call notes</Link>,{" "}
              <Link href="/features/revenue-attribution">automated revenue attribution</Link>,{" "}
              <Link href="/features/sales-leaderboards">live leaderboards</Link>, and{" "}
              <Link href="/features/stripe-payment-matching">automated payment matching</Link> &mdash; everything the spreadsheet was trying to be, except it&rsquo;s accurate and nobody has to guess.
            </p>
          </div>

          <section style={{ marginBottom: 48 }}>
            <div className="protocol">
              <span className="protocol__index">02</span>
              <span className="protocol__eyebrow">The Team</span>
              <span className="protocol__tick" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {founders.map((f) => (
                <div key={f.name} className="article-card" style={{ padding: "28px 32px" }}>
                  <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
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
                        border: "1px solid rgba(255,255,255,0.14)",
                      }}
                    />
                    <div>
                      <p style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 700, fontSize: 21, color: "var(--text-1)", marginBottom: 4 }}>
                        {f.name}
                      </p>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                        <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12.5, color: "var(--accent-text)", fontWeight: 600 }}>
                          {f.title}
                        </p>
                        {f.link && (
                          <a
                            href={f.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontSize: 13,
                              color: "var(--text-3)",
                              borderLeft: "1px solid var(--line-2)",
                              paddingLeft: 12,
                            }}
                          >
                            {f.link.label} &nearr;
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 15, color: "var(--text-2)", lineHeight: 1.75 }}>{f.bio}</p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 48 }}>
            <div className="protocol">
              <span className="protocol__index">03</span>
              <span className="protocol__eyebrow">What We Believe</span>
              <span className="protocol__tick" aria-hidden="true" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {[
                {
                  title: "Data should be automatic",
                  desc: "If a human has to re-type it at 11 PM, it's already wrong. RevPhlo pulls data directly from source systems — no manual EOD forms or Google Sheets.",
                },
                {
                  title: "Sales teams deserve real tools",
                  desc: "A sorted spreadsheet column is not a leaderboard. A Slack message is not a report. Sales ops software should be connected, real-time, and reliable.",
                },
                {
                  title: "Attribution matters more than activity",
                  desc: "Call volume is noise. Revenue per source, cash collected by closer, and close rate by traffic channel — that's signal.",
                },
                {
                  title: "The best tool is the one you already use",
                  desc: "RevPhlo doesn't replace your CRM, your dialer, or your payment processor. It connects to them and gives you the reporting layer they're missing.",
                },
              ].map((item) => (
                <div key={item.title} className="article-card" style={{ padding: "24px 26px" }}>
                  <p style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 18, fontWeight: 700, color: "var(--text-1)", marginBottom: 8 }}>
                    {item.title}
                  </p>
                  <p style={{ fontSize: 14.5, color: "var(--text-2)", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="subpage-cta">
            <h2 className="subpage-cta__title">Ready to see it in action?</h2>
            <p className="subpage-cta__desc">
              Try the interactive sandbox in 30 seconds or book a 20-minute diagnostic to walk through your team&rsquo;s numbers live.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary">
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/#book" className="btn btn--ghost">
                Book a 20-Min Diagnostic
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
