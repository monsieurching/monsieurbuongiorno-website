# Website analytics

PostHog project **449853**, shared with Maison Buongiorno. The public ingestion key is not an administrative credential. SDK and events live in `assets/journal-analytics.js`, included once on every published HTML page.

[Readership and recommendations dashboard](https://us.posthog.com/project/449853/dashboard/2428782)

Three daily line charts show pageviews, shopping/hotel interest, and Journal/newsletter clicks over the past 30 days. Every query filters `site = monsieurbuongiorno.com`; never aggregate this site's metrics with Maison by accident. Project reporting timezone is UTC and the current day is partial. These are operational event counts, not governed business metrics: the connector lacks data-catalog read access.

## Event contract

| Event | Trigger | Interpretation |
| --- | --- | --- |
| `$pageview` | Once after registration, per full page load | Visits, not unique people |
| `shopmy_link_clicked` | A go.shopmy.us link | Affiliate outbound intent, not a purchase |
| `hotel_link_clicked` | A direct link marked data-hotel | Official hotel referral, not a booking |
| `product_link_clicked` | External brand link in bathroom article | Direct product/brand referral |
| `shopping_category_clicked` | Shopping category anchor | Interest in category |
| `article_link_clicked` | Internal story destination | Story referral within site |
| `journal_article_clicked` | Substack /p/ article | Journal referral |
| `newsletter_link_clicked` | Subscribe CTA | Stage signup-section or substack; not completed signup |

Custom event properties: `site`, `article` (source pathname, retained for existing reports), `link` (destination without query parameters), `placement`, `item`, `category`; newsletter also has `stage`. Events are mutually exclusive for one click. Image clicks inside anchors work. Localhost and deploy previews do not initialize PostHog at all.

Autocapture and session recording remain disabled. No form contents, emails, or user identity are deliberately captured. PostHog's normal pageview/browser properties still apply. Outbound custom links use sendBeacon for navigation reliability. SDK blockers can prevent data collection.

The cross-origin Substack embed does not expose successful subscriptions to this site. ShopMy purchases and hotel bookings happen elsewhere. Do not relabel click counts as conversions. Future conversion tracking requires a verified integration from those services.

## Verification

Run `node tests/analytics.test.cjs`. Verify production event receipt after deployment with a real page visit and a category click; do not synthesize purchases or subscriptions. New event history begins with the November 29, 2026 deployment. Existing pageviews and ShopMy events retain their event names.

Official SDK reference: https://posthog.com/docs/libraries/js/usage
