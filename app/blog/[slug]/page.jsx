import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../blog-data";
import { AUTHOR_DYLAN, SITE_URL, breadcrumbSchema, pageUrl } from "../../seo";
import { EditorialFigure, SubpageFooter, SubpageNav } from "../../components/ArticleLayout";
import { Icon } from "../../components/Icons";

const POST_VISUALS = {
  "speed-to-lead-statistics-and-benchmarks": {
    src: "/visuals/benchmarks-2026-funnel.svg",
    alt: "2026 high-ticket speed to lead and funnel benchmark chart showing 41.0% uncalled leads, 201-minute median response time, 54.1% show rate, and 23.4% true close rate",
    caption: "Across 32,395 audited inbound high-ticket leads, 41.0% were never called and 65.2% of dialed leads waited over 60 minutes.",
    moneyLinks: [
      { href: "/tools/sales-funnel-leak-calculator", tag: "Free Tool", label: "Calculate Your Uncalled Lead Leak" },
      { href: "/research/high-ticket-sales-benchmarks", tag: "2026 Study", label: "Full 2026 High-Ticket Benchmark Report" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Call-to-Cash Revenue Attribution" },
    ],
  },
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
      { href: "/tools/close-rate-calculator", tag: "Free Tool", label: "True Close Rate Calculator" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Revenue Attribution Software" },
      { href: "/compare/revphlo-vs-gohighlevel-reporting", tag: "Comparison", label: "RevPhlo vs GoHighLevel Reporting" },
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
      { href: "/tools/closer-commission-calculator", tag: "Free Tool", label: "Closer Commission Calculator" },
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
      { href: "/tools/sales-funnel-leak-calculator", tag: "Free Tool", label: "Calculate Manual EOD Time Cost" },
      { href: "/compare/revphlo-vs-spreadsheets", tag: "Comparison", label: "RevPhlo vs Spreadsheets" },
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
      { href: "/research/high-ticket-sales-benchmarks", tag: "2026 Study", label: "High-Ticket Benchmark Report" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Setter & Closer Attribution" },
      { href: "/features/sales-leaderboards", tag: "Feature", label: "Closer & Setter Leaderboards" },
    ],
  },
  "why-your-close-rate-is-wrong": {
    src: "/visuals/close-rate-formula.svg",
    alt: "Visual breakdown of the close rate denominator error when no-shows and uncollected CRM deals inflate or distort sales metrics",
    caption: "Fix your close rate denominator by isolating held calls and matching confirmed payments.",
    moneyLinks: [
      { href: "/tools/close-rate-calculator", tag: "Free Tool", label: "True Close Rate Calculator" },
      { href: "/features/revenue-attribution", tag: "Feature", label: "Accurate Close Rate Tracking" },
      { href: "/features/stripe-payment-matching", tag: "Feature", label: "Verify Closes Against Stripe" },
    ],
  },
  "coaching-closers-with-call-data": {
    src: "/visuals/ai-call-coaching-loop.svg",
    alt: "Four-step data-driven closer coaching loop from Fathom call ingestion to objection tagging, revenue linkage, and manager review",
    caption: "Coach the exact objection patterns tied to lost high-ticket revenue instead of relying on gut feel.",
    moneyLinks: [
      { href: "/features/ai-call-coaching", tag: "Feature", label: "AI Sales Call Coaching" },
      { href: "/research/high-ticket-sales-benchmarks", tag: "2026 Study", label: "14,161-Call Coaching Benchmarks" },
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
      { href: "/tools/sales-funnel-leak-calculator", tag: "Free Tool", label: "Calculate Your No-Show Leak" },
      { href: "/integrations/gohighlevel", tag: "Integration", label: "GoHighLevel Show-Rate Tracking" },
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
          <Link key={key} href={cleanHref}>
            {match[1]}
          </Link>
        );
      } else {
        nodes.push(
          <a key={key} href={href} target="_blank" rel="noopener">
            {match[1]}
          </a>
        );
      }
    } else if (match[3] !== undefined) {
      nodes.push(<strong key={key}>{renderInline(match[3], key)}</strong>);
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
        return <strong key={`${keyBase}-${j}`}>{part.slice(2, -2)}</strong>;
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
    <Tag key={i}>
      {items.map((item, j) => (
        <li key={j}>{renderInline(item, `${i}-${j}`)}</li>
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
      return <h3 key={i}>{trimmed.slice(4)}</h3>;
    }

    if (trimmed.startsWith("## ")) {
      return <h2 key={i}>{trimmed.slice(3)}</h2>;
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
        <p key={i}>
          <strong>{boldMatch[1].includes("](") ? renderInline(boldMatch[1], `${i}-lead`) : boldMatch[1]}</strong>{" "}
          {boldMatch[2].includes("](") ? renderInline(boldMatch[2], `${i}-rest`) : boldMatch[2]}
        </p>
      );
    }

    if (trimmed.startsWith('"') || trimmed.startsWith("\u201C")) {
      return <blockquote key={i}>{trimmed}</blockquote>;
    }

    return <p key={i}>{renderRichText(trimmed, `p-${i}`)}</p>;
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
    <div className="site subpage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SubpageNav />

      <main id="main" className="subpage__main">
        <div className="article-body article-wrap">
          <div className="article-card">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              {" / "}
              <Link href="/blog">Blog</Link>
              {" / "}
              <span>{post.category}</span>
            </nav>

            <div className="hub-card__meta" style={{ marginBottom: 20 }}>
              <span className="hub-card__tag" style={{ marginBottom: 0 }}>
                {post.category}
              </span>
              <span className="hub-card__meta-text">{post.readTime}</span>
              <span className="hub-card__meta-text">{post.date}</span>
              <span className="hub-card__meta-text">
                By <Link href="/about">Dylan Rich</Link>
              </span>
            </div>

            <h1>{post.title}</h1>

            <EditorialFigure src={visual.src} alt={visual.alt} caption={visual.caption} />

            <article>{renderContent(post.content)}</article>
          </div>

          {visual.moneyLinks?.length ? (
            <section aria-label="Explore related RevPhlo capabilities" className="related-box">
              <p className="related-box__eyebrow">Put This Into Practice With RevPhlo</p>
              <div className="related-box__grid">
                {visual.moneyLinks.map((m) => (
                  <Link key={m.href} href={m.href} className="related-tile">
                    <span className="related-tile__tag">{m.tag}</span>
                    <span className="related-tile__label">{m.label} &rarr;</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <section className="subpage-cta" style={{ marginTop: 28 }}>
            <h2 className="subpage-cta__title" style={{ marginTop: 0 }}>
              See what RevPhlo can do for your team
            </h2>
            <p className="subpage-cta__desc">
              Replace spreadsheets, EOD forms, and guesswork with real-time post-booking sales intelligence.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary" style={{ textDecoration: "none", color: "#fff" }}>
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/#book" className="btn btn--ghost" style={{ textDecoration: "none", color: "var(--text-1)" }}>
                Book a 20-Min Diagnostic
              </Link>
            </div>
          </section>

          {related.length > 0 && (
            <aside aria-label="Keep reading" className="related-box">
              <p className="related-box__eyebrow">Keep Reading</p>
              <div className="related-box__grid">
                {related.map((r) => (
                  <Link href={`/blog/${r.slug}`} key={r.slug} className="related-tile">
                    <span className="related-tile__tag">{r.category}</span>
                    <span className="related-tile__label">{r.title}</span>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
