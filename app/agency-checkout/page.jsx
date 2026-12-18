import Checkout from "../checkout/Checkout";
import { getAppOrigin } from "../checkout/checkout-contract.mjs";
import { pageMeta } from "../seo";

export const metadata = pageMeta({
  title: "Start your RevPhlo agency",
  description: "Pay $2,000 for agency setup and your first 30 days, then $597 per month. Book your onboarding call after payment.",
  path: "/agency-checkout",
  noindex: true,
});

export default function AgencyCheckoutPage() {
  const appOrigin = getAppOrigin(process.env.NEXT_PUBLIC_REVPHLO_APP_URL, process.env.NODE_ENV === "production");
  return <Checkout appOrigin={appOrigin} accountType="agency" />;
}
