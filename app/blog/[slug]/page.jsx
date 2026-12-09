import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../blog-data";
import { AUTHOR_DYLAN, SITE_URL, breadcrumbSchema, pageUrl } from "../../seo";
import { EditorialFigure, SubpageFooter, SubpageNav, T } from "../../components/ArticleLayout";

const POST_VISUALS = {
  "high-ticket-crm-dashboard": {
    src: "/visuals/closer-leaderboard-metrics.svg",
    alt: "Sales performance CRM dashboard comparing native pipeline stages against RevPhlo verified cash collected, show rate, and true close rate",
    caption: "A high-ticket CRM dashboard must tie held calls and cleared Stripe cash together by closer, setter, and lead source.",
    moneyLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Live Sales Performance Dashboard" },
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Reporting Integration" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Explore the CRM Dashboard Live" },
    ],
  },
  "b2b-sales-intelligence-platform-for-high-ticket-teams": {
    src: "/visuals/call-to-cash-attribution.svg",
    alt: "Revenue intelligence platform architecture connecting CRM leads, setter bookings, Fathom call recordings, AI notes, and Stripe cash collected",
    caption: "Post-booking revenue intelligence connects every booked call, AI call summary, and cleared Stripe payment in one operating view.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Intelligence & Attribution" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/compare/hyros-pricing", tag: "Pricing Guide", label: "Hyros Pricing vs. RevPhlo" },
    ],
  },
  "close-rate-tracking-software": {
    src: "/visuals/close-rate-formula.svg",
    alt: "Diagram showing true close rate formula (confirmed payments divided by held calls) versus inflated CRM stage close rate",
    caption: "True close rate excludes no-shows and counts only confirmed payments from Stripe or Whop.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Attribution Software" },
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Explore Close Rate Tracking Live" },
    ],
  },
  "fathom-call-notes-to-gohighlevel": {
    src: "/visuals/fathom-to-ghl-workflow.svg",
    alt: "Architecture diagram showing Fathom call recordings flowing through RevPhlo AI post-call notes back into GoHighLevel contacts and Stripe revenue",
    caption: "How RevPhlo converts Fathom recordings into structured GoHighLevel notes tied to closer revenue.",
    moneyLinks: [
      { href: "/integrations/fathom", tag: "Integration", label: "Fathom AI Call Notes Integration" },
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Sales Intelligence" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "Automated AI Post-Call Notes" },
    ],
  },
  "stripe-payment-attribution-to-sales-rep": {
    src: "/visuals/stripe-payment-matching.svg",
    alt: "Workflow diagram showing Stripe payment matching reconciling mismatched booking and checkout emails to the closer, setter, and ad source",
    caption: "Matching Stripe checkout emails to booked sales calls keeps closer commissions and ROAS accurate.",
    moneyLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Stripe Payment Matching" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Sales Attribution Integration" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
    ],
  },
  "sales-leaderboard-for-closers": {
    src: "/visuals/closer-leaderboard-metrics.svg",
    alt: "Comparison chart of vanity activity leaderboards versus RevPhlo outcome-based closer leaderboards ranked by cash collected and close rate",
    caption: "Rank closers on verified cash collected, true close rate, and cash per show rather than raw call volume.",
    moneyLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Live Closer Sales Leaderboards" },
      { href: "/compare/revphlo-vs-spreadsheets", tag: "Comparison", label: "RevPhlo vs Spreadsheets" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Preview the Live Rep Leaderboard" },
    ],
  },
  "eod-reports-killing-sales-performance": {
    src: "/visuals/eod-vs-live-intelligence.svg",
    alt: "Before and after comparison of manual 11 PM EOD report forms versus automated RevPhlo post-booking sales intelligence",
    caption: "Eliminate manual EOD forms by pulling call outcomes from Fathom and cash directly from Stripe.",
    moneyLinks: [
      { href: "/features/ai-call-notes", tag: "Feature", label: "Replace EODs with AI Call Notes" },
      { href: "/compare/revphlo-vs-spreadsheets", tag: "Comparison", label: "RevPhlo vs Spreadsheets" },
      { href: "/demo", tag: "Interactive Sandbox", label: "See Live Reporting in Action" },
    ],
  },
  "gohighlevel-reporting-gaps-sales-teams": {
    src: "/visuals/ghl-reporting-layer.svg",
    alt: "Stack diagram showing GoHighLevel handling pre-booking CRM pipelines while RevPhlo adds post-booking closer analytics and payment matching",
    caption: "Keep GoHighLevel as your CRM and add RevPhlo as the post-booking intelligence layer.",
    moneyLinks: [
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Sales Reporting Integration" },
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
      { href: "/integrations/fathom", tag: "Integration", label: "Sync Fathom Notes to GoHighLevel" },
    ],
  },
  "revenue-attribution-high-ticket-sales": {
    src: "/visuals/call-to-cash-attribution.svg",
    alt: "Five-stage call-to-cash revenue attribution pipeline from ad click and UTM capture through setter booking, closer call, and Stripe cash collected",
    caption: "Level 3 attribution connects ad click, funnel, setter, closer, and actual cash collected.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "High-Ticket Revenue Attribution" },
      { href: "/compare/revphlo-vs-hyros", tag: "Comparison", label: "RevPhlo vs Hyros Attribution" },
      { href: "/blog/best-revenue-attribution-software-high-ticket-sales", tag: "Buyer Guide", label: "5 Best Revenue Attribution Tools" },
    ],
  },
  "ai-post-call-notes-sales-teams": {
    src: "/visuals/fathom-to-ghl-workflow.svg",
    alt: "AI post-call notes pipeline converting recorded sales calls into structured CRM notes, objection tags, and coaching insights",
    caption: "Structured AI post-call notes capture disposition, objections, and commitments automatically.",
    moneyLinks: [
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes Software" },
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching" },
      { href: "/integrations/fathom", tag: "Integration", label: "Fathom Integration" },
    ],
  },
  "sales-leaderboards-beyond-vanity-metrics": {
    src: "/visuals/closer-leaderboard-metrics.svg",
    alt: "Comparison of vanity call-volume leaderboards versus verified cash-collected closer leaderboards in RevPhlo",
    caption: "Real-time leaderboards built on verified cash collected align rep incentives with real revenue.",
    moneyLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Live Sales Leaderboards" },
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Verified Stripe Cash Tracking" },
      { href: "/demo", tag: "Interactive Sandbox", label: "See Live Leaderboards" },
    ],
  },
  "how-to-track-revenue-by-closer": {
    src: "/visuals/call-to-cash-attribution.svg",
    alt: "Pipeline diagram showing how cash collected is tracked per closer across CRM bookings and Stripe payments",
    caption: "Track verified dollars collected per closer rather than optimistic CRM deal values.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue-by-Closer Attribution" },
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Stripe Payment Matching" },
      { href: "/compare/revphlo-vs-spreadsheets", tag: "Comparison", label: "RevPhlo vs Spreadsheets" },
    ],
  },
  "stripe-payment-matching-sales-teams": {
    src: "/visuals/stripe-payment-matching.svg",
    alt: "Diagram illustrating automated Stripe payment matching for failed charges, payment plans, refunds, and mismatched emails",
    caption: "Reconcile Stripe transactions, failed charges, and refunds back to the exact sales call.",
    moneyLinks: [
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Automated Stripe Payment Matching" },
      { href: "/integrations/stripe", tag: "Integration", label: "Stripe Integration" },
      { href: "/integrations/whop", tag: "Integration", label: "Whop Payment Matching" },
    ],
  },
  "setter-closer-model-metrics-that-matter": {
    src: "/visuals/setter-closer-handoff.svg",
    alt: "Setter versus closer KPI ownership chart separating booked calls and blended show rate from close rate and cash collected",
    caption: "Keep setter show-rate accountability separate from closer conversion metrics.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Setter & Closer Attribution" },
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Closer & Setter Leaderboards" },
      { href: "/blog/best-sales-reporting-tools-high-ticket-teams", tag: "Buyer Guide", label: "7 Best Sales Reporting Tools" },
    ],
  },
  "why-your-close-rate-is-wrong": {
    src: "/visuals/close-rate-formula.svg",
    alt: "Visual breakdown of the close rate denominator error when no-shows and uncollected CRM deals inflate or distort sales metrics",
    caption: "Fix your close rate denominator by isolating held calls and matching confirmed payments.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Accurate Close Rate Tracking" },
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Verify Closes Against Stripe" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Explore Sample Dashboard" },
    ],
  },
  "coaching-closers-with-call-data": {
    src: "/visuals/ai-call-coaching-loop.svg",
    alt: "Four-step data-driven closer coaching loop from Fathom call ingestion to objection tagging, revenue linkage, and manager review",
    caption: "Coach the exact objection patterns tied to lost high-ticket revenue instead of relying on gut feel.",
    moneyLinks: [
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "AI Post-Call Notes" },
      { href: "/integrations/zoom", tag: "Integration", label: "Zoom & Fathom Call Tracking" },
    ],
  },
  "sales-reporting-remote-teams": {
    src: "/visuals/remote-sales-visibility.svg",
    alt: "Four-layer remote high-ticket sales visibility stack connecting rep portals, live team boards, manager queues, and attribution",
    caption: "Keep distributed remote closers and sales managers aligned on one real-time operating view.",
    moneyLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Remote Rep Portals & Leaderboards" },
      { href: "/features/ai-call-notes", tag: "Feature", label: "Eliminate Remote EOD Forms" },
      { href: "/compare/revphlo-vs-databox", tag: "Comparison", label: "RevPhlo vs Databox Dashboards" },
    ],
  },
  "hidden-cost-of-no-shows": {
    src: "/visuals/no-show-revenue-leak.svg",
    alt: "Metric breakdown showing how high-ticket no-shows drain closer calendar capacity, distort close rates, and leak monthly revenue",
    caption: "Tracking blended show rate separately exposes setter and funnel leaks before they burn closer calendars.",
    moneyLinks: [
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Show-Rate Tracking" },
      { href: "/integrations/zoom", tag: "Integration", label: "Zoom Call Attendance Tracking" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Attribution by Setter & Funnel" },
    ],
  },
  "crm-data-problems-high-ticket-sales": {
    src: "/visuals/compare-crm-reporting.svg",
    alt: "Comparison showing why CRM pipeline reporting breaks down for high-ticket teams and how RevPhlo sits on top as an intelligence layer",
    caption: "CRMs excel at managing pipelines; RevPhlo sits on top to turn calls and payments into verified intelligence.",
    moneyLinks: [
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
      { href: "/compare/revphlo-vs-hubspot-reporting", tag: "Comparison", label: "RevPhlo vs HubSpot Reporting" },
      { href: "/integrations/hubspot", tag: "Integration", label: "HubSpot Integration" },
    ],
  },
  "sales-dashboard-closers-actually-use": {
    src: "/visuals/remote-sales-visibility.svg",
    alt: "Closer-facing dashboard architecture showing live commissions, pending post-call notes, recordings, and team rankings",
    caption: "Give closers a fast personal portal they check daily instead of another spreadsheet built only for managers.",
    moneyLinks: [
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Closer Portals & Live Leaderboards" },
      { href: "/compare/revphlo-vs-databox", tag: "Comparison", label: "RevPhlo vs Databox" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Click Through the Live Dashboard" },
    ],
  },
  "call-to-cash-revenue-journey-high-ticket": {
    src: "/visuals/call-to-cash-attribution.svg",
    alt: "End-to-end call-to-cash journey diagram mapping traffic source, setter booking, held sales call, AI notes, and Stripe cash collected",
    caption: "Connect every link between ad click and bank deposit so no revenue falls through the cracks.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
      { href: "/compare/revphlo-vs-cometly", tag: "Comparison", label: "RevPhlo vs Cometly Attribution" },
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Stripe Payment Matching" },
    ],
  },
};

function renderInline(text, keyBase) {
  if (!text) return null;
  const nodes = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let match;
  let n = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyBase}-${n++}`;
    if (match[1] !== undefined) {
      const href = match[2];
      const isInternal = href.startsWith("/") || href.startsWith(SITE_URL);
      const cleanHref = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : href;
      if (isInternal) {
        nodes.push(
          <Link key={key} href={cleanHref} style={{ color: T.blue, textDecoration: "underline" }}>
            {match[1]}
          </Link>
        );
      } else {
        nodes.push(
          <a key={key} href={href} target="_blank" rel="noopener" style={{ color: T.blue, textDecoration: "underline" }}>
            {match[1]}
          </a>
        );
      }
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={key} style={{ color: T.dark }}>
          {renderInline(match[3], key)}
        </strong>
      );
    } else {
      nodes.push(<em key={key}>{match[4]}</em>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderRichText(text, keyBase) {
  if (!text || !text.includes("](")) {
    const parts = (text || "").split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={`${keyBase}-${j}`} style={{ color: T.dark }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
        return <em key={`${keyBase}-${j}`}>{part.slice(1, -1)}</em>;
      }
      return part;
    });
  }
  return renderInline(text, keyBase);
}

function renderList(lines, i, ordered) {
  const items = lines.map((line) => line.trim().replace(ordered ? /^\d+\.\s+/ : /^\*\s+/, ""));
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag key={i} style={{ fontSize: 16, color: T.text2, lineHeight: 1.8, margin: "0 0 20px", paddingLeft: 24 }}>
      {items.map((item, j) => (
        <li key={j} style={{ marginBottom: 8 }}>
          {renderInline(item, `${i}-${j}`)}
        </li>
      ))}
    </Tag>
  );
}

function renderContent(content) {
  const blocks = content.split("\n\n");
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h3
          key={i}
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: 22,
            color: T.dark,
            lineHeight: 1.35,
            marginTop: 32,
            marginBottom: 12,
          }}
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={i}
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: 28,
            color: T.dark,
            lineHeight: 1.3,
            marginTop: 44,
            marginBottom: 16,
          }}
        >
          {trimmed.slice(3)}
        </h2>
      );
    }

    const lines = trimmed
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.every((line) => /^\*\s+/.test(line))) return renderList(lines, i, false);
    if (lines.every((line) => /^\d+\.\s+/.test(line))) return renderList(lines, i, true);

    const boldMatch = trimmed.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (boldMatch) {
      return (
        <p key={i} style={{ fontSize: 16, color: T.text2, lineHeight: 1.8, marginBottom: 20 }}>
          <strong style={{ color: T.dark }}>
            {boldMatch[1].includes("](") ? renderInline(boldMatch[1], `${i}-lead`) : boldMatch[1]}
          </strong>{" "}
          {boldMatch[2].includes("](") ? renderInline(boldMatch[2], `${i}-rest`) : boldMatch[2]}
        </p>
      );
    }

    if (trimmed.startsWith('"') || trimmed.startsWith("\u201C")) {
      return (
        <blockquote
          key={i}
          style={{
            borderLeft: `3px solid ${T.blue}`,
            paddingLeft: 20,
            margin: "24px 0",
            fontStyle: "italic",
            fontSize: 16,
            color: T.text2,
            lineHeight: 1.8,
          }}
        >
          {trimmed}
        </blockquote>
      );
    }

    return (
      <p key={i} style={{ fontSize: 16, color: T.text2, lineHeight: 1.8, marginBottom: 20 }}>
        {renderRichText(trimmed, `p-${i}`)}
      </p>
    );
  });
}

function getRelatedPosts(currentPost) {
  const currentIndex = posts.findIndex((p) => p.slug === currentPost.slug);
  const others = posts.filter((p) => p.slug !== currentPost.slug);
  const sameCategory = others.filter((p) => p.category === currentPost.category);
  const rotated = [];
  for (let offset = 1; offset <= others.length; offset++) {
    const candidate = posts[(currentIndex + offset) % posts.length];
    if (candidate && candidate.slug !== currentPost.slug) {
      rotated.push(candidate);
    }
  }
  const picked = [];
  const seen = new Set();
  for (const item of [...sameCategory.slice(0, 1), ...rotated]) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      picked.push(item);
    }
    if (picked.length === 3) break;
  }
  return picked;
}

export default function BlogPost({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const visual = POST_VISUALS[post.slug] || {
    src: "/visuals/call-to-cash-attribution.svg",
    alt: "RevPhlo post-booking sales intelligence workflow",
    caption: "How RevPhlo connects booked calls, AI notes, and collected cash.",
    moneyLinks: [
      { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Attribution Software" },
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Integration" },
      { href: "/demo", tag: "Interactive Sandbox", label: "Explore RevPhlo Live" },
    ],
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: "2026-12-09",
    author: AUTHOR_DYLAN,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "RevPhlo",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: pageUrl("/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl(`/blog/${post.slug}`),
    },
    image: pageUrl(visual.src),
  };

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const faqSchema = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "var(--font-dm-sans), sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .related-card { transition: transform 0.25s ease, box-shadow 0.25s ease; text-decoration: none; color: inherit; }
        .related-card:hover { transform: translateY(-3px); box-shadow: 0 8px 30px rgba(0,0,0,0.06); }
        @media (max-width: 768px) {
          .sub-nav-links a:not(:last-child) { display: none !important; }
          .sub-nav-links { gap: 0 !important; }
        }
      `}</style>

      <SubpageNav />

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "56px 24px 60px" }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: T.text3, marginBottom: 24 }}>
          <Link href="/" style={{ color: T.text3, textDecoration: "none" }}>Home</Link>
          {" / "}
          <Link href="/blog" style={{ color: T.text3, textDecoration: "none" }}>Blog</Link>
          {" / "}
          <span style={{ color: T.text2 }}>{post.category}</span>
        </nav>

        {/* Meta */}
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: T.blue,
              background: T.blueBg,
              border: `1px solid ${T.blueBorder}`,
              padding: "4px 12px",
              borderRadius: 100,
            }}
          >
            {post.category}
          </span>
          <span style={{ fontSize: 13, color: T.text3 }}>{post.readTime}</span>
          <span style={{ fontSize: 13, color: T.text3 }}>{post.date}</span>
          <span style={{ fontSize: 13, color: T.text3 }}>
            By <Link href="/about" style={{ color: T.text2, textDecoration: "underline" }}>Dylan Rich</Link>
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "var(--font-dm-serif), Georgia, serif",
            fontSize: "clamp(32px,4.5vw,46px)",
            lineHeight: 1.15,
            letterSpacing: -0.5,
            color: T.dark,
            marginBottom: 28,
          }}
        >
          {post.title}
        </h1>

        {/* Editorial Visual */}
        <EditorialFigure src={visual.src} alt={visual.alt} caption={visual.caption} />

        {/* Content */}
        <article>{renderContent(post.content)}</article>

        {/* Contextual Product & Money Page Links */}
        {visual.moneyLinks?.length ? (
          <section
            aria-label="Explore related RevPhlo capabilities"
            style={{
              marginTop: 44,
              background: T.white,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: "28px 28px",
            }}
          >
            <p style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: T.blue, fontWeight: 700, marginBottom: 14 }}>
              Put This Into Practice With RevPhlo
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              {visual.moneyLinks.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="related-card"
                  style={{
                    display: "block",
                    background: "#FAFBFC",
                    border: `1px solid ${T.border}`,
                    borderRadius: 12,
                    padding: "16px 18px",
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 1 }}>
                    {m.tag}
                  </span>
                  <p style={{ fontSize: 15, fontWeight: 600, color: T.dark, lineHeight: 1.35, marginTop: 6 }}>
                    {m.label} &rarr;
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <div
          style={{
            background: T.dark,
            borderRadius: 16,
            padding: "44px 36px",
            textAlign: "center",
            marginTop: 44,
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 26, color: T.white, marginBottom: 12, lineHeight: 1.3 }}>
            See what RevPhlo can do for your team
          </p>
          <p style={{ fontSize: 15, color: "#9CA3AF", marginBottom: 26, lineHeight: 1.6 }}>
            Replace spreadsheets, EOD forms, and guesswork with real-time post-booking sales intelligence.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link
              href="/demo"
              style={{
                display: "inline-block",
                padding: "13px 28px",
                borderRadius: 12,
                background: T.blue,
                color: T.white,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 2px 10px rgba(51,97,255,0.3)",
              }}
            >
              Try Interactive Demo &rarr;
            </Link>
            <Link
              href="/#book"
              style={{
                display: "inline-block",
                padding: "13px 28px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.2)",
                color: T.white,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Book a 20-Min Diagnostic
            </Link>
          </div>
        </div>

        {/* Related posts (3 topically + rotationally distributed to eliminate near-orphans) */}
        {related.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.5, color: T.blue, fontWeight: 600, marginBottom: 18 }}>
              Keep Reading
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 18 }}>
              {related.map((r) => (
                <Link href={`/blog/${r.slug}`} key={r.slug} className="related-card">
                  <div
                    style={{
                      background: T.white,
                      border: `1px solid ${T.border}`,
                      borderRadius: 14,
                      padding: "22px 22px",
                      height: "100%",
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 600, color: T.blue }}>{r.category}</span>
                    <p
                      style={{
                        fontFamily: "var(--font-dm-serif), Georgia, serif",
                        fontSize: 17,
                        color: T.dark,
                        lineHeight: 1.35,
                        marginTop: 8,
                      }}
                    >
                      {r.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <SubpageFooter />
    </div>
  );
}
