import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Page Not Found | RevPhlo",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#0B0D12", color: "#F9FAFB", display: "flex", flexDirection: "column" }}>
      <header style={{ padding: "20px 32px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" aria-label="RevPhlo home">
            <Image src="/logo.png" alt="RevPhlo" width={132} height={26} priority />
          </Link>
          <div style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 14 }}>
            <Link href="/features/revenue-attribution" style={{ color: "#9CA3AF" }}>Features</Link>
            <Link href="/integrations" style={{ color: "#9CA3AF" }}>Integrations</Link>
            <Link href="/compare" style={{ color: "#9CA3AF" }}>Compare</Link>
            <Link href="/blog" style={{ color: "#9CA3AF" }}>Blog</Link>
            <Link href="/demo" style={{ padding: "9px 18px", borderRadius: 10, background: "#3361FF", color: "#FFFFFF", fontWeight: 600 }}>
              Interactive Demo
            </Link>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px" }}>
        <div style={{ maxWidth: 560, textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, letterSpacing: "0.14em", color: "#5B82FF", textTransform: "uppercase", marginBottom: 16 }}>
            404 · Page Not Found
          </p>
          <h1 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.1, marginBottom: 18 }}>
            That link led to a dead end.
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "#9CA3AF", marginBottom: 32 }}>
            The page you&rsquo;re looking for may have moved or doesn&rsquo;t exist. Explore how RevPhlo connects your CRM, call recordings, and Stripe payments below.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
            <Link href="/demo" style={{ padding: "13px 26px", borderRadius: 12, background: "#3361FF", color: "#FFFFFF", fontWeight: 600, fontSize: 15 }}>
              Try Interactive Demo &rarr;
            </Link>
            <Link href="/" style={{ padding: "13px 26px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.16)", color: "#F9FAFB", fontWeight: 600, fontSize: 15 }}>
              Back to Home
            </Link>
          </div>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", fontSize: 14, color: "#9CA3AF" }}>
            <Link href="/features/revenue-attribution" style={{ color: "#93C5FD", textDecoration: "underline" }}>Revenue Attribution</Link>
            <Link href="/integrations/gohighlevel" style={{ color: "#93C5FD", textDecoration: "underline" }}>GoHighLevel Integration</Link>
            <Link href="/compare" style={{ color: "#93C5FD", textDecoration: "underline" }}>Tool Comparisons</Link>
            <Link href="/blog" style={{ color: "#93C5FD", textDecoration: "underline" }}>Sales Intelligence Blog</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
