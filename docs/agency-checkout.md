# Agency checkout

Use `/agency-checkout` to buy RevPhlo for a new agency. Use `/checkout` for a standard company account.

## Price

- $2,000 USD due today for setup and the first 30 days.
- $597 USD per month after 30 days.
- A six-month minimum term. The plan continues monthly after that until canceled.

## Pay and book your call

1. Open `/agency-checkout`. Check the agency plan and accept the payment terms.
2. Select **Continue to payment**. Enter your email and payment details.
3. Select **Pay $2,000** to pay through Stripe.
4. When the calendar opens, choose a time and confirm your booking. Use the email from checkout.

That is the last step. The RevPhlo team will create your agency account and send you an invitation.

If you already paid and closed the page, [book your onboarding call](https://link.automatedrev.com/widget/bookings/revphlo-onboarding-call). Do not pay again. If agency checkout is unavailable, select **Check again** or **Contact support**.

## App configuration and release

The backend is in `Revphlo/revphlo`. Reuse its existing Stripe billing keys, webhook, allowed website origins, and portal configuration. Add these agency price settings in the app:

- `STRIPE_AGENCY_SELF_SERVE_PRICE_ID`: the active $597 USD monthly agency price.
- `STRIPE_AGENCY_SELF_SERVE_SETUP_PRICE_ID`: the active $2,000 USD one-time agency setup price.

Use agency products in Stripe and match the app's test or live mode. The app checks price amounts and billing periods before it starts checkout. Keep secret keys and price settings out of this website. The website uses the existing `NEXT_PUBLIC_REVPHLO_APP_URL` setting.

Release the app before the website. Check the app's `docs/SELF_SERVE_CHECKOUT_SETUP.md` for the full setup process. This feature reuses the signup and company tables and adds no schema migration.

Before a live release:

1. Run checkout contract and backend tests.
2. Open both checkout pages on desktop and mobile. Check $397 monthly for standard accounts and $597 monthly for agencies.
3. Test missing agency configuration and a response with the standard plan. Agency payment must stay unavailable and must not offer a standard signup link.
4. Complete an agency payment in Stripe test mode. Verify $2,000 now and the first $597 renewal after 30 days.
5. Confirm the app records the agency plan and opens the onboarding calendar. Refresh the page and replay the webhook. Verify that checkout creates no company, users, or invitations.
6. Verify the same booking flow for a standard purchase.

This change uses the existing tax settings. It does not enable Stripe Tax or add tax registrations. If tax collection is required, complete the Stripe Tax setup before release.
