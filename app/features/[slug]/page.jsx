import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleLayout, { EditorialFigure } from "../../components/ArticleLayout";
import { SOFTWARE_APPLICATION_SCHEMA, breadcrumbSchema, pageMeta } from "../../seo";
import { FEATURES_DATA } from "../features-data";

export function generateStaticParams() {
  return FEATURES_DATA.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }) {
  const feature = FEATURES_DATA.find((item) => item.slug === params.slug);
  if (!feature) {
    return pageMeta({
      title: "Feature Not Found | RevPhlo",
      description: "This RevPhlo feature page could not be found.",
      path: `/features/${params.slug}`,
      noindex: true,
    });
  }
  return pageMeta({
    title: feature.title,
    description: feature.description,
    path: `/features/${feature.slug}`,
  });
}

export default function FeaturePage({ params }) {
  const feature = FEATURES_DATA.find((item) => item.slug === params.slug);
  if (!feature) notFound();

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Features", path: "/#features" },
    { name: feature.h1, path: `/features/${feature.slug}` },
  ]);

  const faqSchema = feature.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: feature.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <ArticleLayout relatedLinks={feature.relatedLinks}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APPLICATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}

      <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#6B7280", marginBottom: 28 }}>
        <Link href="/" style={{ color: "#6B7280", textDecoration: "none" }}>Home</Link>
        {" / "}
        <Link href="/#features" style={{ color: "#6B7280", textDecoration: "none" }}>Features</Link>
        {" / "}
        <span>{feature.eyebrow.replace("Feature · ", "")}</span>
      </nav>

      <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2.2, color: "#3361FF", fontWeight: 700, marginBottom: 14 }}>
        {feature.eyebrow}
      </div>

      <h1>{feature.h1}</h1>

      <p>{feature.intro}</p>

      <EditorialFigure src={feature.visual.src} alt={feature.visual.alt} caption={feature.visual.caption} />

      <h2>{feature.problemHeading}</h2>
      <ul>
        {feature.problems.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <h2>{feature.capabilitiesHeading}</h2>
      {feature.capabilities.map((cap) => (
        <div key={cap.title}>
          <h3>{cap.title}</h3>
          <p>{cap.body}</p>
        </div>
      ))}

      <h2>Frequently Asked Questions</h2>
      {feature.faqs.map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
