import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleLayout, { EditorialFigure } from "../../components/ArticleLayout";
import { SOFTWARE_APPLICATION_SCHEMA, breadcrumbSchema, pageMeta } from "../../seo";
import { INTEGRATIONS_DATA } from "../integrations-data";

export function generateStaticParams() {
  return INTEGRATIONS_DATA.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }) {
  const item = INTEGRATIONS_DATA.find((x) => x.slug === params.slug);
  if (!item) {
    return pageMeta({
      title: "Integration Not Found | RevPhlo",
      description: "This RevPhlo integration page could not be found.",
      path: `/integrations/${params.slug}`,
      noindex: true,
    });
  }
  return pageMeta({
    title: item.title,
    description: item.description,
    path: `/integrations/${item.slug}`,
  });
}

export default function IntegrationPage({ params }) {
  const item = INTEGRATIONS_DATA.find((x) => x.slug === params.slug);
  if (!item) notFound();

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Integrations", path: "/integrations" },
    { name: item.name, path: `/integrations/${item.slug}` },
  ]);

  const faqSchema = item.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: item.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <ArticleLayout relatedLinks={item.relatedLinks}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APPLICATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}

      <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#6B7280", marginBottom: 28 }}>
        <Link href="/" style={{ color: "#6B7280", textDecoration: "none" }}>Home</Link>
        {" / "}
        <Link href="/integrations" style={{ color: "#6B7280", textDecoration: "none" }}>Integrations</Link>
        {" / "}
        <span>{item.name}</span>
      </nav>

      <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.2, color: "#3361FF", fontWeight: 700, marginBottom: 14 }}>
        Integration · {item.category}
      </div>

      <h1>{item.h1}</h1>

      <p>{item.intro}</p>

      <EditorialFigure src={item.visual.src} alt={item.visual.alt} caption={item.visual.caption} />

      <h2>What the {item.name} + RevPhlo Integration Delivers</h2>
      {item.highlights.map((h) => (
        <div key={h.title}>
          <h3>{h.title}</h3>
          <p>{h.body}</p>
        </div>
      ))}

      <h2>Frequently Asked Questions</h2>
      {item.faqs.map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
