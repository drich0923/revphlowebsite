import Link from "next/link";
import { IntegrationMark } from "./IntegrationLogos";

const INTEGRATIONS = [
  { name: "GoHighLevel", href: "/integrations/gohighlevel" },
  { name: "HubSpot", href: "/integrations/hubspot" },
  { name: "Close", href: "/integrations/close" },
  { name: "Fathom", href: "/integrations/fathom" },
  { name: "Zoom", href: "/integrations/zoom" },
  { name: "Google Meet", href: "/integrations/google-meet" },
  { name: "Stripe", href: "/integrations/stripe" },
  { name: "Whop", href: "/integrations/whop" },
  { name: "Fanbasis", href: "/integrations/fanbasis" },
  { name: "Typeform", href: "/integrations/typeform" },
  { name: "Slack", href: "/integrations/slack" },
  { name: "Zapier", href: "/integrations/zapier" },
];

export default function Integrations() {
  return (
    <section className="integrations" id="integrations">
      <div className="container">
        <div className="protocol" data-reveal>
          <span className="protocol__index">04</span>
          <span className="protocol__eyebrow">Integrations</span>
          <span className="protocol__tick" aria-hidden="true" />
        </div>
        <h2 className="h2" data-reveal>
          Plugs into your existing stack
        </h2>
        <div className="lattice" data-reveal>
          {INTEGRATIONS.map((item) => (
            <Link key={item.name} href={item.href} className="lattice__cell">
              <IntegrationMark name={item.name} className="lattice__glyph" />
              <span className="lattice__name">{item.name}</span>
            </Link>
          ))}
        </div>
        <div className="integrations__cta" data-reveal>
          <Link href="/integrations">Explore all CRM, call recording, and payment integrations &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
