import "./globals.css";
import Script from "next/script";
import { Bricolage_Grotesque, Inter, IBM_Plex_Mono, Caveat, DM_Sans, DM_Serif_Display } from "next/font/google";
import {
  AUTHOR_DYLAN,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  ORGANIZATION_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_URL,
} from "./seo";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono", display: "swap" });
const hand = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-hand", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-dm-sans", display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-dm-serif", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | RevPhlo",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "sales analytics",
    "post-booking intelligence",
    "sales dashboard",
    "AI post-call notes",
    "revenue attribution",
    "sales leaderboard",
    "payment matching",
    "high-ticket sales",
    "sales team management",
    "GoHighLevel analytics",
    "Stripe revenue tracking",
    "Fathom AI notes",
    "sales performance tracking",
    "close rate optimization",
    "sales operations software",
    "SaaS sales analytics",
    "EOD report replacement",
    "sales coaching platform",
  ],
  authors: [{ name: "Dylan Rich", url: `${SITE_URL}/about` }],
  creator: "RevPhlo",
  publisher: "RevPhlo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: SOCIAL_IMAGE_URL, alt: SOCIAL_IMAGE_ALT }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Site-wide Organization + WebSite JSON-LD (SoftwareApplication is scoped to product pages)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
      description: ORGANIZATION_DESCRIPTION,
      founder: [
        AUTHOR_DYLAN,
        {
          "@type": "Person",
          name: "Jake Tacher",
          jobTitle: "Co-Founder",
          sameAs: ["https://www.linkedin.com/in/jake-tacher/", "https://www.systemizedsales.com/about#jake-tacher"],
        },
        {
          "@type": "Person",
          name: "Ben Crabb",
          jobTitle: "Co-Founder & Head of Product",
        },
      ],
      sameAs: [
        "https://www.systemizedsales.com",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "support@revphlo.com",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${hand.variable} ${dmSans.variable} ${dmSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fast.vidalytics.com" />
        <link rel="dns-prefetch" href="https://fast.vidalytics.com" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('js-motion')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        {/* Non-blocking Google Ads tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17985869159"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-17985869159');`}
        </Script>
        {/* Non-blocking FirstPromoter tracking: guarantees init + click run before fpr.js loads */}
        <Script id="firstpromoter-loader" strategy="afterInteractive">
          {`(function(w,d){w.fpr=w.fpr||function(){w.fpr.q=w.fpr.q||[];w.fpr.q[arguments[0]=='set'?'unshift':'push'](arguments);};w.fpr("init",{cid:"or99bhsm"});w.fpr("click");if(!d.querySelector('script[src="https://cdn.firstpromoter.com/fpr.js"]')){var s=d.createElement("script");s.src="https://cdn.firstpromoter.com/fpr.js";s.async=true;d.body.appendChild(s);}})(window,document);`}
        </Script>
      </body>
    </html>
  );
}
