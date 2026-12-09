import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Terms of Service | RevPhlo",
  description:
    "Terms governing your use of the RevPhlo sales analytics platform, including subscriptions, data ownership, integrations, and acceptable use.",
  path: "/terms-of-service",
  noindexFollow: true,
});

export default function Layout({ children }) {
  return children;
}
