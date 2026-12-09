/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "revphlo.com" }],
        destination: "https://www.revphlo.com/:path*",
        permanent: true,
      },
      // Consolidate duplicate /blog/revphlo-vs-* posts into canonical /compare/* pages
      {
        source: "/blog/revphlo-vs-hubspot-reporting",
        destination: "/compare/revphlo-vs-hubspot-reporting",
        permanent: true,
      },
      {
        source: "/blog/revphlo-vs-databox-reporting",
        destination: "/compare/revphlo-vs-databox",
        permanent: true,
      },
      {
        source: "/blog/revphlo-vs-spreadsheets",
        destination: "/compare/revphlo-vs-spreadsheets",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
