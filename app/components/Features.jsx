import Link from "next/link";
import { Icon } from "./Icons";
import ExhibitPanel from "./ExhibitPanel";
import {
  FormMockup,
  AttributionSheet,
  LeaderboardSheet,
  PaymentScrap,
  AiNotesVisual,
  AttributionVisual,
  LeaderboardVisual,
  PaymentVisual,
} from "./Mockups";

const FEATURES = [
  {
    id: "post-call-notes",
    icon: "bolt",
    tag: "No More Guessed EODs",
    title: "Your last call ends. Your day should, too.",
    desc: "RevPhlo drafts structured post-call notes from Fathom, Zoom, Google Meet, and HubSpot recordings. Reps review and confirm in 1–2 minutes instead of burning an hour on late-night Slack EOD forms.",
    bullets: [
      "AI drafts outcome, objections, and next steps — reps review and confirm",
      "Works across Fathom, Zoom, Google Meet, HubSpot, and Aloware",
      "One-click jump from any dashboard metric straight to the call recording",
    ],
    href: "/features/ai-call-notes",
    linkLabel: "Explore AI post-call notes",
    before: <FormMockup />,
    after: <AiNotesVisual />,
    beforeSummary: "Example of a Google Form end-of-day report with validation errors and numbers that do not match Stripe.",
  },
  {
    id: "attribution",
    flipped: true,
    icon: "bar-chart",
    tag: "Know What Converts",
    title: "Look beyond the team average — see what actually converts",
    desc: "An EOD is just a number. Compare show rate, close rate, and cash collected across every closer, setter, calendar, and traffic source so you know immediately why performance shifted.",
    bullets: [
      "Revenue by closer × setter × calendar × lead source",
      "Compare webinar, DM set, phone set, and paid funnel quality side by side",
      "Source mapping from GoHighLevel, HubSpot, Close, Typeform, and UTMs",
    ],
    href: "/features/revenue-attribution",
    linkLabel: "Explore revenue attribution",
    before: <AttributionSheet />,
    after: <AttributionVisual />,
    beforeSummary: "Example of a broken sales-tracking spreadsheet with formula errors and unknown lead sources.",
  },
  {
    id: "rep-portal",
    icon: "trophy",
    tag: "Live Rep Accountability",
    title: "Walk into every leadership meeting with the context in front of you",
    desc: "Every closer gets a live portal with verified KPIs and pending PCNs, while sales managers spot week-over-week shifts in seconds instead of spending five hours auditing spreadsheets.",
    bullets: [
      "Personal rep portal with 1-minute PCN queue and live leaderboards",
      "Period-over-period comparisons highlight what changed this week",
      "Pull top-rep call recordings and objection handling to train the floor",
    ],
    href: "/features/sales-leaderboards",
    linkLabel: "Explore live sales leaderboards",
    before: <LeaderboardSheet />,
    after: <LeaderboardVisual />,
    beforeSummary: "Example of a broken end-of-day leaderboard spreadsheet with duplicate ranks and a note to recount.",
  },
  {
    id: "payment-matching",
    flipped: true,
    icon: "credit-card",
    tag: "Every Payment Matched",
    title: 'End the "who paid with that email?" mystery across every processor',
    desc: "Appointment and checkout emails rarely match. Connect Stripe, Whop, Fanbasis, ThriveCart, or Zapier and match every deposit, split-pay, and refund to the exact call, closer, setter, and source.",
    bullets: [
      "Works with Stripe, Whop, Fanbasis, ThriveCart, and custom webhooks",
      "Configurable deposit thresholds and minimum payment filters",
      "Accurate collected-cash commission splits with failed-charge visibility",
    ],
    href: "/features/stripe-payment-matching",
    linkLabel: "Explore automated payment matching",
    before: <PaymentScrap />,
    after: <PaymentVisual />,
    beforeSummary: "Example of a handwritten note listing unmatched payments from unknown customers.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="protocol" data-reveal>
          <span className="protocol__index">02</span>
          <span className="protocol__eyebrow">
            Before <Icon name="arrow-right" size={12} /> After
          </span>
          <span className="protocol__tick" aria-hidden="true" />
        </div>
        <h2 className="h2" data-reveal>
          Replace every broken process with a system that scales
        </h2>

        {FEATURES.map((f) => (
          <article key={f.id} className={`feature ${f.flipped ? "feature--flipped" : ""}`} data-reveal-group>
            <div className="feature__grid">
              <div className="feature__text" data-reveal>
                <span className="feature__tag">
                  <Icon name={f.icon} size={14} />
                  {f.tag}
                </span>
                <h3 className="feature__title">{f.title}</h3>
                <p className="feature__desc">{f.desc}</p>
                <ul className="feature__bullets">
                  {f.bullets.map((b) => (
                    <li key={b}>
                      <span className="feature__check">
                        <Icon name="check" size={12} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href={f.href} className="feature__more">
                  {f.linkLabel}
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
              <div className="feature__visual" data-reveal>
                <ExhibitPanel id={f.id} before={f.before} after={f.after} beforeSummary={f.beforeSummary} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
