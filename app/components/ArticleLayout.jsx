import Image from "next/image";
import Link from "next/link";

export const T = {
  blue: "#3361FF",
  blueLight: "#5B82FF",
  blueBg: "rgba(51,97,255,0.06)",
  blueBorder: "rgba(51,97,255,0.16)",
  bg: "#FAFAFA",
  white: "#FFFFFF",
  dark: "#0F1117",
  text: "#111827",
  text2: "#4B5563",
  text3: "#6B7280",
  border: "#E5E7EB",
  borderHover: "#D1D5DB",
  green: "#10B981",
};

export function EditorialFigure({ src, alt, caption }) {
  return (
    <figure style={{ margin: "28px 0 36px" }}>
      <div
        style={{
          borderRadius: 14,
          overflow: "hidden",
          border: `1px solid ${T.border}`,
          background: "#0D111A",
          boxShadow: "0 4px 18px rgba(15,17,23,0.08)",
        }}
      >
        <img
          src={src}
          alt={alt}
          width={800}
          height={420}
          loading="lazy"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      {caption ? (
        <figcaption
          style={{
            fontSize: 13,
            color: T.text3,
            marginTop: 10,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function SubpageNav() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "14px 24px",
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <Link href="/" aria-label="RevPhlo home" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <Image src="/logo.png" alt="RevPhlo" width={132} height={26} style={{ height: 28, width: "auto" }} priority />
        </Link>
        <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: 24 }} className="sub-nav-links">
          <Link href="/features/revenue-attribution" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Features
          </Link>
          <Link href="/integrations" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Integrations
          </Link>
          <Link href="/compare" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Compare
          </Link>
          <Link href="/tools" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Tools
          </Link>
          <Link href="/research/high-ticket-sales-benchmarks" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Benchmarks
          </Link>
          <Link href="/blog" style={{ fontSize: 14, fontWeight: 500, color: T.text2, textDecoration: "none" }}>
            Blog
          </Link>
          <Link
            href="/demo"
            className="btn-primary"
            style={{ padding: "9px 18px", fontSize: 13.5, borderRadius: 10 }}
          >
            Interactive Demo <span className="arrow-icon">&rarr;</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SubpageFooter() {
  return (
    <footer style={{ padding: "48px 24px 36px", borderTop: `1px solid ${T.border}`, background: T.white, marginTop: 48 }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: 28,
            paddingBottom: 32,
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          <div>
            <Link href="/" aria-label="RevPhlo home" style={{ display: "inline-block", marginBottom: 10 }}>
              <Image src="/logo.png" alt="RevPhlo" width={112} height={22} style={{ height: 22, width: "auto" }} />
            </Link>
            <p style={{ fontSize: 13, color: T.text3, lineHeight: 1.6 }}>
              Post-booking sales intelligence for high-ticket teams.
            </p>
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.4, color: T.text3, marginBottom: 12 }}>
              Features
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
              <Link href="/features/ai-call-notes" style={{ color: T.text2, textDecoration: "none" }}>AI Post-Call Notes</Link>
              <Link href="/features/revenue-attribution" style={{ color: T.text2, textDecoration: "none" }}>Revenue Attribution</Link>
              <Link href="/features/stripe-payment-matching" style={{ color: T.text2, textDecoration: "none" }}>Stripe Payment Matching</Link>
              <Link href="/features/sales-leaderboards" style={{ color: T.text2, textDecoration: "none" }}>Sales Leaderboards</Link>
              <Link href="/features/ai-call-coaching" style={{ color: T.text2, textDecoration: "none" }}>AI Call Coaching</Link>
            </div>
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.4, color: T.text3, marginBottom: 12 }}>
              Integrations
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
              <Link href="/integrations" style={{ color: T.text2, textDecoration: "none" }}>All 13 Integrations</Link>
              <Link href="/integrations/gohighlevel" style={{ color: T.text2, textDecoration: "none" }}>GoHighLevel</Link>
              <Link href="/integrations/hubspot" style={{ color: T.text2, textDecoration: "none" }}>HubSpot</Link>
              <Link href="/integrations/close" style={{ color: T.text2, textDecoration: "none" }}>Close CRM</Link>
              <Link href="/integrations/google-meet" style={{ color: T.text2, textDecoration: "none" }}>Google Meet &amp; Fathom</Link>
              <Link href="/integrations/fanbasis" style={{ color: T.text2, textDecoration: "none" }}>Stripe, Whop &amp; Fanbasis</Link>
            </div>
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.4, color: T.text3, marginBottom: 12 }}>
              Compare &amp; Company
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
              <Link href="/research/high-ticket-sales-benchmarks" style={{ color: T.text2, textDecoration: "none" }}>2026 Benchmark Report</Link>
              <Link href="/tools" style={{ color: T.text2, textDecoration: "none" }}>Free Sales Calculators</Link>
              <Link href="/compare" style={{ color: T.text2, textDecoration: "none" }}>All Comparisons</Link>
              <Link href="/blog" style={{ color: T.text2, textDecoration: "none" }}>Blog &amp; Guides</Link>
              <Link href="/about" style={{ color: T.text2, textDecoration: "none" }}>About RevPhlo</Link>
              <Link href="/demo" style={{ color: T.text2, textDecoration: "none" }}>Interactive Demo</Link>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            paddingTop: 20,
            fontSize: 13,
            color: T.text3,
          }}
        >
          <span>&copy; {new Date().getFullYear()} RevPhlo. All rights reserved.</span>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <a href="https://www.systemizedsales.com" target="_blank" rel="noopener" style={{ color: T.text3, textDecoration: "none" }}>
              Systemized Sales
            </a>
            <Link href="/privacy-policy" style={{ color: T.text3, textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/terms-of-service" style={{ color: T.text3, textDecoration: "none" }}>Terms of Service</Link>
            <a href="https://revphlo.firstpromoter.com/" target="_blank" rel="noopener nofollow sponsored" style={{ color: T.text3, textDecoration: "none" }}>
              Become an Affiliate
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function ArticleLayout({ children, relatedLinks }) {
  const dotBg =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMS4yIiBmaWxsPSJyZ2JhKDUxLDk3LDI1NSwwLjA4KSIvPjwvc3ZnPg==";
  return (
    <div
      style={{
        fontFamily: "var(--font-dm-sans), -apple-system, sans-serif",
        backgroundColor: T.bg,
        backgroundImage: `url("${dotBg}")`,
        backgroundRepeat: "repeat",
        backgroundSize: "24px 24px",
        color: T.text,
        lineHeight: 1.6,
        overflowX: "hidden",
        WebkitFontSmoothing: "antialiased",
        minHeight: "100vh",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px; border-radius: 12px; background: ${T.blue};
          color: #fff; font-weight: 600; font-size: 15px; text-decoration: none;
          transition: all 0.25s; box-shadow: 0 2px 10px rgba(51,97,255,0.2);
          border: none; cursor: pointer;
        }
        .btn-primary:hover { box-shadow: 0 6px 20px rgba(51,97,255,0.28); transform: translateY(-2px); }
        .btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px; border-radius: 12px; background: #fff;
          color: ${T.text}; font-weight: 600; font-size: 15px; text-decoration: none;
          border: 1px solid ${T.border}; transition: all 0.2s;
        }
        .btn-secondary:hover { border-color: ${T.blue}; color: ${T.blue}; }
        .btn-primary:hover .arrow-icon { transform: translateX(3px); }
        .arrow-icon { display: inline-block; transition: transform 0.2s; }

        .article-body h1 {
          font-family: var(--font-dm-serif), Georgia, serif;
          font-size: clamp(32px, 4.5vw, 46px);
          line-height: 1.12;
          letter-spacing: -0.8px;
          margin-bottom: 24px;
          color: ${T.text};
        }
        .article-body h2 {
          font-family: var(--font-dm-serif), Georgia, serif;
          font-size: clamp(22px, 3vw, 29px);
          line-height: 1.22;
          letter-spacing: -0.4px;
          margin-top: 48px;
          margin-bottom: 16px;
          color: ${T.text};
        }
        .article-body h3 {
          font-size: 18px;
          font-weight: 700;
          margin-top: 32px;
          margin-bottom: 10px;
          color: ${T.text};
        }
        .article-body p {
          font-size: 16px;
          line-height: 1.75;
          color: #374151;
          margin-bottom: 18px;
        }
        .article-body ul, .article-body ol {
          font-size: 16px;
          line-height: 1.75;
          color: #374151;
          margin: 0 0 20px 22px;
        }
        .article-body li {
          margin-bottom: 8px;
        }
        .article-body a {
          color: ${T.blue};
          text-decoration: underline;
        }
        .article-body strong {
          font-weight: 600;
          color: ${T.text};
        }
        .article-body table {
          width: 100%;
          border-collapse: collapse;
          margin: 24px 0 32px;
          font-size: 14.5px;
        }
        .article-body th, .article-body td {
          text-align: left;
          padding: 12px 14px;
          border-bottom: 1px solid ${T.border};
          vertical-align: top;
        }
        .article-body th {
          background: #F3F4F6;
          color: ${T.text};
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .sub-nav-links a:not(:last-child) { display: none !important; }
          .sub-nav-links { gap: 0 !important; }
        }
      `}</style>

      <SubpageNav />

      <article
        className="article-body"
        style={{
          maxWidth: 780,
          margin: "0 auto",
          padding: "56px 24px 64px",
        }}
      >
        <div
          style={{
            background: T.white,
            border: `1px solid ${T.border}`,
            borderRadius: 16,
            padding: "clamp(28px, 5vw, 56px)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
          }}
        >
          {children}
        </div>

        {relatedLinks?.length ? (
          <aside
            aria-label="Related RevPhlo pages"
            style={{
              marginTop: 28,
              background: T.white,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: "28px 32px",
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: T.blue, marginBottom: 14 }}>
              Related Pages &amp; Guides
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
              {relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: "block",
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: `1px solid ${T.border}`,
                    textDecoration: "none",
                    background: "#FAFBFC",
                  }}
                >
                  <span style={{ display: "block", fontSize: 11, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 1 }}>
                    {item.tag}
                  </span>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 600, color: T.text, marginTop: 6, lineHeight: 1.35 }}>
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </article>

      <section style={{ padding: "48px 24px 64px", textAlign: "center" }}>
        <div style={{ maxWidth: 620, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-dm-serif),Georgia,serif",
              fontSize: "clamp(28px,3.5vw,38px)",
              lineHeight: 1.15,
              letterSpacing: -0.5,
              marginBottom: 14,
            }}
          >
            See RevPhlo with your own data
          </h2>
          <p style={{ fontSize: 16, color: T.text2, marginBottom: 28, lineHeight: 1.65 }}>
            Explore the interactive sandbox in 30 seconds or book a 20-minute diagnostic to map your post-booking pipeline live.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link href="/demo" className="btn-primary">
              Try Interactive Demo <span className="arrow-icon">&rarr;</span>
            </Link>
            <Link href="/#book" className="btn-secondary">
              Book a 20-Min Diagnostic
            </Link>
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
}
