---
title: SocialDesk Food Commerce Software Specification
description: Global-ready, India-first requirements for social-driven food storefronts, scheduled drops, customer relationships, payments, and pickup fulfillment.
ms.date: 2026-11-01
ms.topic: reference
---

## 1. Product direction and document status

### Delivered training supplement

Two public courses are available. Business Foundations remains at `/training`;
Modern Sales Channels is added at `/training/modern-sales` without replacing
existing bookmarks, curriculum, or the Foundations storage key.

Public `/training` implements an original self-study course based on the supplied
tea-shop operations account and ten-category digital-platform notes.
It contains four operations lessons, ten business-model lessons referencing the
existing 28 canonical platform records, and one launch-and-operate project.
Every lesson provides three outcomes, three concept sections, an example,
an exercise, three rubric points, and three explained knowledge questions.

Acceptance boundaries:

* Modern Sales Channels adapts the supplied guide dated 1 November 2026 into
  seven modules, 19 lessons, 13 five-stage playbooks, seven structured workshops,
  57 lesson questions, and an eight-question final. The authored time totals
  360 minutes; attendance is not tracked.
* Each modern lesson uses the same reviewed-practice and three-correct-answer
  requirements. Full completion additionally requires all seven valid
  self-reviewed workshops and at least 7/8 correct on a submitted final.
* Channel planning requires two or three distinct shortlist entries and all five
  action/role/tool/context stages per selected channel. Journey review requires
  three distinct channels, synthetic identity, triggers, minimum context,
  permission scopes, owners, and fallbacks. Service-only and opted-out scopes
  cannot authorize promotional touches. Related edits revoke workshop review.
* The modern metric lab uses validated nonnegative integer counts and cent-based
  money, matching numerator/denominator ranges, and observed response/resolution
  totals. Eleven outputs show zero denominators as unavailable and keep backlog
  visible. Attributed gross ROAS is neither net profit nor causal lift.
* Searchable supplied evidence, reported cases, source gaps, glossary, metric
  definitions, and facilitator/team-role guidance are included. No supplied
  statistic, forecast, or reported outcome becomes independently verified
  SocialDesk performance data.
* Modern progress uses the separate `socialdesk-modern-sales-training-v1` key
  through the shared device adapter. Drafts autosave; metrics save on calculation.
  JSON backups and Markdown operating briefs are available. Draft briefs state
  incomplete status. Confirmed reset removes only the selected course key.
  Both courses preserve unreadable/unsupported data and surface storage failures.
* The courses are public self-study, not an accredited LMS, team enrolment,
  independent competence assessment, or cloud learner-record system.
* All 19 modern lessons include a substantive original fictional worked example,
  three explained decisions, five operational steps, three diagnostic/recovery
  patterns, consumer/business-account applications, and a reusable job aid.
  Guides are explicitly separate from reported brand results and unverified
  market claims. Reading them does not change grading, completion, or storage keys.
  Practice shortcuts and narrow-screen reference layouts remain accessible.

* A lesson completes only with a reviewed practice answer of at least 40 characters
  and all three knowledge answers submitted correctly. Review is self-reported,
  not an independent quality or competence assessment.
* Device-only progress restores reflections, answers, and stock/cost worksheets.
  Schema-invalid, unknown, missing, oversized, inconsistent, or unsupported stored
  records are not overwritten until an explicit training reset.
* Quota/access failures show that work is not saved and allow a memory-work backup.
  Confirmed reset removes only `socialdesk-business-training-v1`; other device keys,
  private CRM data, and research feedback are unchanged.
* Stock analysis shows expected counts, physical-count variances, opening continuity,
  unmet demand, lead-time review thresholds, and inventory position without hiding losses.
* Cost analysis separates platform, processing, acquisition, subscription, refund,
  delivery, promotion, operating, and other selected fees. Integer-cent calculations
  round percentage charges per original order. Full refunds retain selected fees and
  delivery costs; acquired orders and refunded orders cannot exceed original orders.
* Supplied financial schedules are dated 31 October 2026, not independently reverified
  current quotes. The plan comparison holds processing constant and shows rounded ties.
  Royalty, affiliate, and campaign models are not converted into invented checkout income.
* Narrow-screen layouts, keyboard lesson/tool navigation, explained quiz retries,
  invalid-link notices, source links, and unique accessibility IDs are required.
* The module introduces no database migration, learner submission API, account enrolment,
  cloud sync, real commerce/messages, affiliate monetisation, platform integrations,
  or certification. Use fictional data in unencrypted browser storage.

The product is pivoting from a general social lead CRM to a food-business commerce and
customer-management platform. The working name remains SocialDesk until branding is decided.

The user-approved direction is a food-business product with storefronts, scheduled drops,
payments, and pickup fulfillment. It must be generic enough for international markets while
prioritizing India. It is not a US-only or USD-only application.

Global account registration is a P0 requirement. Ask users for their operating country or
region rather than limiting access to India or inferring country from an IP address.
India remains a priority for defaults and commerce-provider integration, not an app-access gate.

The primary journey is:

```text
Instagram / TikTok / another permitted referral channel
  -> merchant storefront
  -> explicit audience subscription or preorder
  -> payment confirmation
  -> food preparation and pickup
  -> permission-based repeat purchase
```

This specification defines the target commerce product, not functionality already delivered.
The existing organization-based CRM is a starting point, not the completed commerce platform.
Country selection and account-level regional preferences are implemented in the existing CRM.
Production implementation of the food-commerce pivot still requires a separate phase.
The approved current implementation is a public landing page and interactive food-business
demo only, without live ordering or payments. `/demo` simulates storefront branding,
drop status, stock limits, pickup capacity, orders, packing, sales summaries, local
marketing plans, and illustrative retention features. It does not create food orders
in the database, collect payments or personal contact details, send messages, reserve
inventory across shoppers, or enable merchant payouts.
See the [SocialDesk feature inventory and coverage mapping](FEATURE-COVERAGE.md).
The authenticated CRM and its organization isolation remain unchanged.

The public landing page additionally offers product-photo switching and quick views,
an inline four-view practice-order playground, guided navigation, an illustrative
batch projection calculator, and searchable FAQs. Playground views share local
inventory, order, prep, and summary state; they do not share orders with `/demo`.
Photography is self-hosted with open-license attribution and modification notices.
The calculator floors projected whole units and excludes costs, taxes, and fees.

## 2. Product capabilities and implementation priorities

### Live product-research feedback

The public main page accepts no-login feedback about SocialDesk, not individual
sample products. Capture buying interest, maximum comfortable price, currency,
monthly/yearly/one-time basis, optional comments, and explicit research consent.
Allow unpriced tentative responses; do not invent zero budgets for missing prices.

Store responses privately, outside customer CRM organizations. Product-team review
uses the authenticated Supabase dashboard and a currency/period-separated pricing
summary. Collection requires a server-only feedback key, bounded validated requests,
transactional hourly abuse limits, and idempotent retries. It must not claim success
until persistent storage returns a confirmed identifier. No purchase, charge,
contact collection, public response feed, or marketing enrollment is introduced.

### Expanded public demonstration

The homepage hero retains food ordering previews and adds ten product models with
28 original platform-correlated offers. Product layouts, names, prices, and metrics
are explicitly fictional SocialDesk concepts, not replicas of native platform UI.
The public visual refresh adds violet, berry, mint, yellow, and lavender treatments;
it does not change private CRM styling or live integration scope.
Gemini-created SVG artwork supplies ten distinct model-specific scenes across all
28 offers. Graphics use responsive 16:9 framing, layered gradients, tinted shadows,
and restrained texture, with descriptive accessible labels. All visual-effect IDs
are unique per component instance; every SVG reference resolves locally when the
same offer appears in both the hero and scenario studio. Artwork is illustrative
and does not embed external images, platform logos, or interactive native screens.

The use-case studio supports platform/product search, primary-model filtering,
sample funnel inspection, launch/audience guidance, editable projections, and reset.
Visits are whole numbers from 0 to 100,000, outcome rates are 0 to 100 percent,
and promotion is whole USD from 0 to 5,000. Outcomes round down; money uses integer
cents. Contribution subtracts sample unit costs and promotion but excludes fees,
overhead, tax, refunds, and other costs. Negative contribution remains visible.
Skillshare, affiliate programs, and Content Rewards have null revenue/contribution,
not fabricated sale prices, payouts, or zero-valued earnings claims.

Matching-case URLs include the case, digital/services category, social presentation,
and Growth plan tab. Unsupported or category-mismatched case parameters show an
explicit warning. The existing 12-tool demo includes the studio under Growth plan;
scenarios do not seed commerce state or save research responses.

The main page includes 28 distinct platform playbooks mapped to ten monetization
goals. Every platform has original selling guidance, three launch steps, three
audience-building steps, a meaningful metric, limitations, and official references.
Ten named, color-coded category sections make the business goals visible without
filtering. Shared recommendations such as Gumroad, Payhip, and Whop appear in each
applicable category. Their checklist progress is shared, and each appearance has a
unique anchor. The catalog contains 28 distinct platforms and 31 category listings.
Only Circle, Lemon Squeezy, and Kit currently display official logos, based on their
published informational-use guidance. Original bytes and dimensions are recorded
in the asset registry and checked in tests. Images retain aspect ratio, color, and
clear space; no merchant badges or inferred partnerships are introduced. All names
remain visible, other platforms keep text labels, and failed images trigger a
visible message and text fallback. The section disclaims affiliation, endorsement,
and integration and provides links to each displayed logo's usage rules.

The original SocialDesk conversational S logo is reused across public, authentication,
organization, onboarding, and CRM pages and the browser icon. Coordinated cream,
sage, peach, and coral treatments distinguish base, elevated, and interactive
surfaces without changing semantic CRM status colors.

Search, goal filtering, and page-local planning checkboxes are interactive. This is
educational planning only: no native store creation, publishing, affiliate approval,
account connection, or live measurement is performed. Distinguish subscription
royalties, referral programs, discovery channels, and campaign rewards from direct
checkout stores. Fees and regional eligibility are not hard-coded promises.

The landing and full demo additionally illustrate six business categories and six
social-platform presentation styles. This does not expand the production commerce
scope or imply native social catalog integrations. Food selling remains the target.

The demo includes goal-based growth planning, a fictional social-search library,
sample customer retention segmentation, and a curated directory of 23 food channels.
Saved plans, mock consent checks, sample follow-up review, and return purchases
operate only in memory. Return purchases use the selected catalog's prices, stock,
and window-capacity checks and update orders and insights together.

Search interaction counts are illustrative snapshots, not live engagement.
Retention purchase ages and opt-in flags are fictional. The directory distinguishes
social/local discovery from owned checkout, restaurant ordering, product marketplaces,
and delivery marketplaces. Official links are informational; food eligibility,
regional availability, legal obligations, fees, and onboarding must be checked separately.

Each category has isolated sample state during internal switches. Platform selection
changes presentation only. Confirmed reset restores just the selected category;
refresh or external demo navigation starts fresh. No durable commerce or messaging
endpoint is introduced.

### Scope

The capabilities below describe the intended SocialDesk commerce platform.
They are requirements, not claims that production ordering, payments, or messaging
are already available. The current delivery remains a demo-only experience.

| Capability | Requirement for this product | Initial priority |
|------------------------------|------------------------------|------------------|
| Shareable, branded storefronts that collect subscribers | Mobile-first storefront with explicit consent and referral attribution | P0 |
| Scheduled menus or drops with ordering and pickup windows | Drop lifecycle, item limits, pickup capacity, and timezone-safe scheduling | P0 |
| Automatic drop alerts and reminders | Consent-aware messaging with delivery status and regional provider support | P0, provider-gated |
| Timed in-cart inventory reservations | Transactional stock holds and payment reconciliation | P0 |
| Online payments and alternative payment methods | Provider-backed checkout, prioritizing UPI and cards in India | P0 |
| Prep summaries, packing tickets, and labels | Accurate production totals and printable order tickets | P0 |
| Customer history and sales insights | Food-specific CRM with repeat-purchase and sales reporting | P0 |
| Waitlists and built-in customer conversations | Opt-in waitlists and an order-linked inbox | P1 |
| Reviews, loyalty, discounts, and gift cards | Retention features with their own consent and financial rules | P1 or P2 |
| Instant or next-day payouts | Show actual provider settlement information; do not promise unapproved payout timing | P1 |

The subscription, platform-fee, and merchant-fee model remains a commercial decision.
Payment methods, fees, and settlement timing require regional provider verification.
Use original SocialDesk branding, assets, copy, and implementation.

## 3. Audience, markets, and operating model

### Target businesses

Independent bakers, home chefs, meal-prep sellers, pop-up kitchens, small food brands,
and similar preorder-led businesses. Initial Indian examples include regional snack makers,
home bakeries, festive-specialty sellers, and neighborhood meal-prep businesses.

The core model must not depend on one cuisine, country, social platform, or food category.

### Users and access

| Role | Access |
|------|--------|
| Merchant owner | Business configuration, staff access, payments, refunds, exports, and all operational records |
| Merchant manager | Catalog, drops, orders, customers, and approved operational actions; no payment credentials or ownership changes |
| Fulfillment staff | Assigned pickup locations, minimum necessary order details, preparation, packing, and pickup confirmation |
| Customer | Public storefront, guest checkout, their own secure order access, and their own subscription preferences |
| Platform support | Audited, least-privilege support access; no unrestricted default access to merchant customer data |

A business is a tenant. A user can belong to more than one business.
Staff access comes from explicit memberships, not ownership of a social account.
The platform is not an open food marketplace or delivery aggregator in the MVP.

The implemented CRM uses four initial organization roles: owner, admin, member, and viewer.
Owners control ownership, users, integrations, and CRM records. Admins manage non-owner
memberships, integrations, and CRM records. Members can edit CRM records. Viewers can read
and export them but cannot write. The merchant operational roles above remain future
commerce requirements, not additional permissions already granted by the CRM.

Signed-in users create organizations by entering one name. The system generates a unique
workspace URL, assigns the creator as owner, records the audit event atomically, and opens
the workspace without an invitation or platform-administrator dependency.
Platform administrators can also provision customer organizations and invite their first owners.
Each organization has `/org/{slug}/login`; signing in there is not permission to join.
Invitations are privately shared links with seven-day expiry, single-use acceptance,
authenticated username matching, and revocation. Owners and admins manage users inside their
organization. Only owners can grant or remove ownership; the final owner is protected.
One account can switch among organizations with independent roles and isolated customer data.
Provisioning authority does not grant default access to customer CRM data.
Custom domains, uploaded branding assets, SSO, and custom permission builders are outside
the current implementation.

### Global access with country-aware configuration

* Ask for country/region at registration with no preselected country.
* Offer only Singapore, Canada, United Kingdom, Malaysia, Indonesia, United States,
  Sri Lanka, and Australia in country dropdowns, displayed in alphabetical order.
  Preserve existing preferences from other countries without relabeling historical data.
* Persist country, default currency, formatting locale, and operating timezone per account.
* Default the operating timezone from the selected country, allow manual overrides, and
  preserve saved timezone choices until the country or timezone is explicitly changed.
* Ask existing accounts without saved preferences to complete onboarding.
* Let users update preferences in Settings without losing their account or historical data.
* Do not require a supported payment provider merely to register or sign in.
  CRM access additionally requires an explicit organization membership.
* Require customers to supply relevant billing/fulfillment country information during the
  future commerce flow; do not assume the merchant's country is the customer's country.
* Respect applicable legal restrictions; country selection is not a means of bypassing them.

| Concern | India launch behavior | Global requirement |
|---------|-----------------------|--------------------|
| Currency | Default INR for an Indian merchant | One configured currency per store, with ISO currency code and correct minor-unit exponent |
| Time | Default `Asia/Kolkata` during Indian onboarding | Merchant-selected IANA timezone; UTC storage and DST-aware display |
| Language | English and Hindi customer-facing core journeys | Translation catalogs, locale-aware formatting, and no embedded English in transactional templates |
| Phone | Country selector defaults to +91 for Indian stores | E.164 normalization and verification; never assume all numbers have ten digits |
| Address | Indian states, PIN codes, and useful pickup landmarks | Country-specific address validation; do not impose Indian fields globally |
| Payments | Provider-enabled UPI and cards; additional methods only when available | Provider selection by merchant country, currency, eligibility, and supported capabilities |
| Taxes | Configurable Indian tax and invoice details after merchant/legal review | Country-specific tax configuration; no universal GST or sales-tax assumption |
| Messaging | Provider-approved Indian routing and applicable registration/templates | Per-market capabilities, consent requirements, sender configuration, and delivery status |
| Social acquisition | Instagram, share links, WhatsApp, QR codes, and other permitted sources | Platform availability varies by country; no essential dependence on TikTok access in India |

Global registration does not mean every country can accept payments on launch day.
Commerce and messaging capabilities in a market become enabled only after the relevant
payment, messaging, tax, privacy, and operational review. Unavailable features need a clear
status and explanation; they must not make the entire application unavailable.
Do not use VPNs, unofficial APIs, or other workarounds for unavailable platforms.

Cross-border selling, foreign-exchange conversion, and multiple currencies within one order
are outside the MVP. Each merchant sells domestically in its configured currency.

## 4. Scope and release boundaries

### P0: Global app access and an India-prioritized commercial pilot

1. Global registration with country selection, regional preferences, tenant memberships, and staff permissions
2. Branded public storefront and country-aware subscription capture
3. Product catalog, food disclosures, variants, and per-drop quantities
4. Scheduled preorder drops and pickup slots
5. Transactional cart reservations and provider-backed payments
6. Order management, customer purchase history, and refund tracking
7. Prep totals, packing tickets, and pickup confirmation
8. Approved order notifications and opt-in drop announcements
9. Sales, sell-through, customer, and attribution reporting
10. Privacy controls, audit trails, reconciliation, and operational monitoring

Marketing SMS must remain disabled until the merchant and provider have completed the
applicable onboarding. Core checkout must not silently depend on marketing consent.

### P1: Retention and operating depth

* Opt-in sold-out waitlists and controlled availability alerts
* Discount codes with eligibility, redemption limits, and tax-safe calculations
* Verified-purchase reviews and moderation
* Order-linked customer conversations through approved messaging channels
* More customer segments and reusable campaign audiences
* Additional approved country and payment-provider integrations
* Optional native social lead connectors where platform permissions permit

### P2: Expansion

* Loyalty points, referrals, and gift cards with explicit ledger and liability rules
* Recurring meal plans or subscriptions with provider-supported mandates
* Local delivery with service areas, capacity, fees, and delivery-specific compliance
* Advanced production planning, recipes, ingredient purchasing, and POS integrations

### Explicitly excluded from the MVP

Delivery, shipping, multi-vendor carts, social follower scraping, unsolicited bulk messaging,
unapproved DM automation, native TikTok advertising-lead retrieval, gift cards, stored-value wallets,
platform-held merchant funds, and promises of instant settlement.

## 5. Functional requirements

### 5.1 Merchant onboarding and business settings

* Create a business with display name, unique store slug, operating country, currency,
  timezone, language preferences, contact details, and pickup locations.
* Carry account regional preferences into business setup as editable suggestions.
  The current CRM provisions organization identity and memberships; regional preferences
  remain account-scoped until merchant commerce configuration is implemented.
* Register users from every listed country/region without promising payment or messaging
  availability. A missing provider blocks only the affected capability.
* Collect and display applicable merchant identity, food-business registration/license,
  GST/tax details, and customer-support information. Requirements depend on the merchant's
  legal status and jurisdiction; do not declare every seller subject to identical rules.
* Record refund, cancellation, pickup, no-show, and food-disclosure policies before publishing.
* Complete approved payment-provider onboarding and show capability states such as
  pending, enabled, restricted, and action required.
* Require an owner to authorize financial configuration changes; audit those changes.
* Provide readiness checks for storefront, payments, pickup, and notifications.
  An incomplete setup must never appear live or connected.

### 5.2 Public storefront

* Serve a mobile-first page at `/s/{storeSlug}` with branding, business information,
  current and upcoming drops, pickup information, and required policies.
* Offer optional Instagram, TikTok, WhatsApp, and website links only where appropriate.
  A shareable storefront must work without connecting a social developer app.
* Support source attribution through explicit UTM tags, campaign links, and QR codes.
  Keep unknown attribution as unknown.
* Allow customers to browse without registration.
* Collect only the contact information necessary for the requested action.
* Separate audience subscription consent from order-service contact information.
  Marketing boxes are never preselected.
* Verify a contact channel before activating a marketing subscription.
  Clearly disclose OTP and communication purposes.
* Show closed, upcoming, available, sold-out, and canceled states accurately.

### 5.3 Catalog and food information

* Manage names, original product images, descriptions, variants, prices, and availability.
* Record ingredients, declared allergens, vegetarian/non-vegetarian indicators,
  storage guidance, and other applicable food disclosures.
* Never infer an allergen-free guarantee from an empty field or a vegetarian flag.
* Treat customer allergy notes as safety-relevant information, not marketing segmentation data.
* Define inventory for each drop and sellable variant.
* Preserve product, price, food-disclosure, tax, and pickup snapshots on every order.
  Later catalog edits must not rewrite historical orders.
* Prevent deletion of referenced records; archive products used by historical orders.

### 5.4 Scheduled drops

A drop contains its menu, ordering window, fulfillment dates, pickup locations,
pickup slots, inventory, customer limits, and notification settings.

* Drafts are not publicly orderable.
* Validate opening time before closing time, and close ordering before the relevant
  pickup cutoff.
* Use server time for ordering eligibility, not the customer's device clock.
* Let merchants set item limits and maximum order count per pickup slot.
* Show dates in the merchant's timezone with an explicit timezone label.
* Restrict changes that would invalidate paid orders. Canceling a published drop
  requires an affected-order review and a refund/notification workflow.
* Jobs may publish or notify, but server-side time checks remain authoritative
  if a scheduled job is delayed.

### 5.5 Cart, inventory, and checkout

* Restrict each checkout to one merchant, one drop, one currency, and one pickup slot.
* Validate quantities, item limits, slot capacity, prices, fees, and taxes on the server.
* Reserve stock and pickup capacity atomically in PostgreSQL.
  The proposed initial hold duration is ten minutes, shown clearly to the customer.
  Reconfirm this value before implementation.
* Never extend holds indefinitely through page refreshes or repeated API retries.
* Expired or released holds must stop consuming capacity.
* Limit reservation abuse by customer/session and source, without making device identity
  the only way to distinguish customers.
* Create payment attempts with idempotency keys and a server-calculated total.
* Use provider-hosted or provider-tokenized payment collection.
  Never collect card PAN/CVV, UPI PINs, or banking passwords on our servers.
* Show the full payable total, currency, tax treatment, and all fees before payment.
* Do not treat a screenshot, typed UPI reference, client callback, or return-page visit
  as proof that an order was paid.
* Allow secure guest order access without exposing predictable public order IDs.

### 5.6 Payments, refunds, and reconciliation

An India-capable provider such as Razorpay is the proposed first adapter, subject to approval
of the merchant onboarding and settlement model. Additional providers are separate integrations.
Do not assume Stripe, Razorpay, or a particular payment method is available in every country.

* Settle merchant funds through a provider-approved arrangement.
  Do not build an unlicensed platform wallet or route funds through a shared informal account.
* Bind every provider order, payment, refund, and merchant-account reference to a stored tenant.
* Validate webhook signatures against the raw request body.
* Verify provider account, order reference, captured/settled payment state as appropriate,
  amount, and currency before confirming a paid order.
* Persist webhook events and deduplicate them by provider event ID.
  Support duplicates, retries, and events arriving out of order.
* Acknowledge webhooks only after durable receipt; process them idempotently.
* Reconcile pending payments through provider APIs when webhooks are delayed.
* Handle payment success after a stock hold expires through an exception workflow.
  Confirm only if stock and slot capacity can be atomically reacquired; otherwise
  initiate a refund or manual exception process. Never silently oversell.
* Track full and partial refunds independently of order fulfillment.
  A refund is pending until confirmed by the provider.
* Do not automatically restock prepared food or reopen expired pickup windows after a refund.
* Expose payment failures, reconciliation exceptions, and refund failures to the merchant.
* Keep fees, taxes, gross receipts, refunds, provider charges, and settlement amounts distinct.

Cash, bank-transfer screenshots, and manual UPI settlement are not P0 payment-confirmation paths.
If offline payments are added later, they need explicit unpaid/manual-verification states.

### 5.7 Orders and pickup fulfillment

* Provide searchable order lists by drop, location, slot, payment state, and fulfillment state.
* Generate an aggregated prep list from confirmed, non-canceled quantities.
* Generate printable packing tickets with order reference, item variants, quantities,
  pickup slot, necessary customer information, and prominent safety notes.
* Update prep and packing progress without conflating them with financial settlement.
* Confirm pickup using an order code or QR token plus authorized staff action.
  A QR code alone must not disclose full customer records.
* Make repeated pickup confirmations idempotent and audit the responsible staff member.
* Support explicit no-show handling without automatically treating a customer as refunded.
* Require additional authorization for paid-order edits and refunds.
* Recompute operational views after cancellations or quantity changes.
  Preserve the history and reason for every material change.

### 5.8 Food-specific customer CRM

Replace the generic sales pipeline as the main operating model with customer relationships:

* Subscriber, first-time buyer, repeat buyer, and lapsed-buyer views derived from actual activity
* Per-merchant customer history, total order value, refunds, favorite purchased items,
  pickup preferences, and consent records
* Merchant notes and optional customer-provided preferences
* Follow-up tasks for operational support and explicitly permitted relationship outreach
* Opt-out, contact correction, export, and deletion/anonymization workflows

Subscription status, payment status, and customer lifecycle are separate concepts.
Buying once does not imply marketing consent.
An unsubscribe must not erase a necessary tax invoice or block essential order-service access.

Deduplication is tenant-scoped and must not silently merge customers based on similar names.
Phone/email changes require verification appropriate to the action.
Historical orders must remain correctly attributable after a contact update.

### 5.9 Messaging and consent

* Support order confirmation, pickup reminder, ready-for-pickup, cancellation/refund,
  and opt-in drop-announcement events.
* Separate transactional templates from promotional templates.
* Store consent purpose, channel, business, timestamp, source, and policy/template version.
* Evaluate consent, suppression, sender readiness, and regional rules again at send time.
* Record queued, provider-accepted, delivered, failed, and suppressed states.
  Provider acceptance is not proof of delivery.
* Make unsubscribing straightforward and localize preference and opt-out instructions.
* Use approved templates, sender identities, and applicable DLT registrations for Indian
  domestic messaging routes. Validate the actual provider route and use case.
* Review quiet hours, DND requirements, OTP categories, and promotional restrictions
  with the chosen provider and qualified counsel.
* Treat WhatsApp Business messaging as a separate provider integration with its own
  opt-in and template rules. A WhatsApp share link does not authorize outbound automation.
* Provide bounded retries, a failed-message queue, and merchant-visible errors.
* Do not use a sender route as a workaround for applicable consent or registration requirements.

### 5.10 Reporting

Provide per-drop and per-business reporting for:

* Gross order value, discounts, taxes, refunds, net sales, and provider settlement status
* Sold quantity and sell-through against committed drop inventory
* Paid orders, average order value, cancellations, and no-shows
* Verified audience growth and consented, deliverable subscriber counts
* First-time versus repeat purchasers and repeat-purchase rate
* Explicit referral source and campaign performance
* Pickup-slot utilization and fulfillment progress

Define reporting periods in the merchant's timezone.
Do not combine currencies without an explicit exchange-rate policy.
Do not report payment authorizations, expired reservations, or pending refunds as completed sales.
CRM exports must neutralize spreadsheet formulas and respect the requesting staff role.

## 6. State models and invariants

### Drop lifecycle

```text
draft -> scheduled -> open -> closed -> fulfilling -> completed
                         \-> sold_out display condition
draft / scheduled / open / closed -> canceled through controlled workflow
```

Sold out is derived from inventory and capacity, not a substitute for the ordering window.
A canceled or closed drop cannot accept new reservations.

### Order, payment, and fulfillment

Maintain separate state machines:

```text
Reservation: active -> consumed | expired | released
Order: pending_payment -> confirmed | canceled | payment_exception
Payment attempt: created -> pending -> authorized -> captured | failed | canceled
Refund: requested -> pending -> succeeded | failed
Fulfillment: unprepared -> preparing -> packed -> ready -> picked_up | no_show
```

Providers can report asynchronous transitions; adapters must map them explicitly.
Do not infer a failed payment from a temporarily missing callback.

### Non-negotiable invariants

1. Confirmed quantities plus valid active holds never exceed committed sellable stock.
2. Confirmed orders plus valid active holds never exceed pickup-slot order capacity.
3. A verified payment event is applied at most once.
4. Every order belongs to exactly one business, drop, currency, and pickup slot.
5. Totals are calculated using integer minor units and currency metadata, not binary floats.
6. Order and invoice snapshots are immutable except through audited adjustment workflows.
7. Customer marketing opt-out prevents future promotional sends for that business and channel.
8. Staff cannot read or modify another tenant's private data.
9. No payment or provider outage produces a success-shaped UI.
10. Financial, consent, and fulfillment history survives ordinary catalog edits.

## 7. Data model and migration approach

| Entity | Core responsibility |
|--------|---------------------|
| businesses | Tenant, slug, country, currency, timezone, branding, compliance settings |
| memberships | User, business, role, invitation and access state |
| customers | Tenant-scoped contact identity and customer profile |
| consent_events / suppressions | Purpose-specific subscription evidence and opt-out enforcement |
| products / variants | Catalog, food information, and archival state |
| drops / drop_items | Scheduled offers, item snapshots, prices, and stock limits |
| pickup_locations / pickup_slots | Location details, schedule, and order capacity |
| reservations / reservation_items | Timed stock and slot holds |
| orders / order_items | Immutable commercial snapshots and customer relationship |
| payment_attempts / refunds | Provider references, amounts, currency, and verified status |
| webhook_events | Durable receipt, signature outcome, deduplication, and processing state |
| notification_outbox / deliveries | Scheduled communication, retries, suppression, and delivery state |
| audit_events | Actor, tenant, action, affected record, timestamp, and safe change metadata |
| social_connections / attribution | Optional approved account connections and referral information |

All private business records need a `business_id` and ownership enforcement.
Foreign keys and constraints must prevent cross-tenant references, not rely only on UI filtering.
Public storefront data is an explicitly limited projection; it never includes customer records.

Migration 003 adds organizations, memberships, invitations, management audit events,
and organization-scoped RLS to existing CRM tables. Each existing data owner receives a
private organization while retaining record identifiers, history, currencies, and credentials.
The current tenant column is `organization_id`; `owner_id` records the original creator,
not the authorization boundary. Future commerce tables must consistently reference these
organizations rather than create a separate tenant identity. Regional preferences remain
account-scoped until merchant commerce configuration is introduced.
Map existing leads to prospects only after checking provenance and consent.
Do not turn every existing CRM contact into a marketing subscriber.

Add incremental migrations with staging verification and rollback/restore procedures.
Do not edit an already-applied migration to retrofit the new model.

## 8. Architecture and integration boundaries

Retain the selected Vercel and hosted PostgreSQL direction:

* Next.js for merchant dashboard, public storefront, and server-side API handlers
* Supabase PostgreSQL and Auth for persistent records, merchant identities, and tenant-aware RLS
* Object storage for merchant-owned product images, with upload validation and access controls
* A provider adapter for payments and a separate adapter for messaging
* PostgreSQL transactions or carefully scoped database functions for stock and capacity
* Durable outbox/queue processing for notifications, reservation cleanup, and reconciliation
* Structured, redacted operational logs and alerts

Vercel request handlers must not run sleeping timers or depend on a request staying alive.
Use authenticated scheduled triggers and a durable worker/queue service.
Claim jobs atomically, make handlers idempotent, cap retries, and route persistent failures
to an operational queue. Reservation expiry must also be enforced during checkout transactions,
not solely by a periodic cleanup job.

The queue and messaging provider are selection gates, not silently installed dependencies.
Keep the first release to one approved payment provider and one approved messaging route.

### Proposed API surfaces

| Route | Authorization and behavior |
|-------|----------------------------|
| `GET /api/storefronts/{slug}` | Public, safe published-storefront projection |
| `POST /api/storefronts/{slug}/subscriptions` | Rate-limited verification and explicit consent capture |
| `POST /api/reservations` | Server-side cart validation, atomic inventory/slot hold, idempotency key |
| `POST /api/checkouts` | Valid reservation and server-calculated provider payment creation |
| `POST /api/webhooks/payments/{provider}` | Signature verification, durable deduplication, tenant/account mapping |
| `GET /api/customer/orders/{accessToken}` | Expiring, scoped customer access; no arbitrary order enumeration |
| `POST /api/businesses/{id}/orders/{orderId}/refunds` | Authorized financial role, validated amount, idempotency key |
| `POST /api/businesses/{id}/orders/{orderId}/pickup` | Authorized fulfillment role and idempotent confirmation |
| `POST /api/webhooks/messages/{provider}` | Verified provider delivery events and suppression handling |
| `POST /api/internal/jobs` | Authenticated scheduler/worker access, never a public admin endpoint |

Finalize request and response schemas before implementation.
Document 400, 401, 403, 404, 409, 422, 429, and provider-unavailable errors consistently.
Do not trust caller-supplied prices, tenant identifiers, captured-payment claims, or role names.

## 9. India launch and international compliance gates

This section defines review and configuration requirements, not legal advice or a claim that
the application already complies with every law.

Before enabling an Indian merchant:

* Verify gateway onboarding, merchant eligibility, enabled payment methods, refund behavior,
  and the approved settlement relationship.
* Determine applicable food-business licensing/registration and product-labeling obligations
  with qualified reviewers. Support required FSSAI details where applicable.
* Determine applicable GST registration, invoice fields, tax-inclusive/exclusive presentation,
  HSN/SAC treatment, and retention. Do not hard-code a universal food tax rate.
* Review applicable Indian personal-data protection requirements and their current
  commencement rules, including notice, purpose, rights, retention, and processor arrangements.
* Complete applicable Indian messaging registration, template, consent, and routing requirements.
* Review cancellation/refund disclosures, grievance/support information, and consumer obligations.

For every additional country, repeat the payment, tax, food-safety, messaging, privacy,
and consumer-law review. International availability requires explicit enablement,
not changing an INR label to another currency.

Supporting sources:

* [Razorpay supported payment methods](https://razorpay.com/docs/payments/payment-methods/)
* [Razorpay webhook validation, idempotency, and event ordering](https://razorpay.com/docs/webhooks/validate-test/)
* [Twilio India SMS routing and registration guidance](https://www.twilio.com/en-us/guidelines/in/sms)

These are provider documents, not substitutes for legal review.
Actual route capabilities and policies must be reconfirmed before launch.

## 10. Experience and nonfunctional requirements

### Merchant navigation

Overview, Drops, Orders, Customers, Products, Fulfillment, Communications, Reports,
Connections, and Business Settings.

The generic CRM pipeline becomes a secondary prospect-management tool, if retained.
The default dashboard centers on the next drop, paid orders, production, pickup readiness,
and repeat customers.

### Customer experience

Storefront, drop details, product selection, pickup selection, checkout, payment status,
order confirmation, secure order tracking, and communication preferences.
Every buying flow must work from an ordinary mobile browser opened through a shared link.

### Launch targets

These are acceptance targets, not measured claims about the existing application.

| Area | Target |
|------|--------|
| Responsive layout | Core customer flows work at 360 CSS pixels without page-level horizontal overflow |
| Accessibility | WCAG 2.2 AA for core journeys, including contrast, keyboard use, focus, errors, and status announcements |
| Localization | English/Hindi customer checkout and notifications tested; dates, money, and text expansion handled |
| Performance | Public storefront p75 LCP at or below 2.5 seconds under an agreed representative mobile measurement |
| Read APIs | p95 below 500 ms for indexed first-party reads under the agreed pilot load, excluding external-provider latency |
| Concurrency | No oversell when 100 concurrent attempts compete for the last ten units |
| Recovery | Duplicate, delayed, and out-of-order webhooks cannot duplicate charges, confirmed orders, or refunds |
| Data handling | No credentials, payment-sensitive fields, or raw customer bodies in logs or analytics |
| Operations | Alerts for payment exceptions, job failures, notification failures, and database/queue unavailability |
| Backup | Documented backup policy and a successful staging restore before taking live paid orders |

Define pilot load, supported browsers, measurement conditions, and production recovery
objectives during implementation planning. Use a staged concurrency test, not a UI animation
or a single successful checkout as evidence.

## 11. Acceptance scenarios

| ID | Scenario | Required result |
|----|----------|-----------------|
| AC-01 | An Indian merchant completes onboarding | INR and `Asia/Kolkata` default correctly; required missing capabilities block publication with clear actions |
| AC-02 | A non-Indian user registers | Account registration works for every listed country/region; invited members can access CRM; regional preferences persist and unavailable commerce services are explained, not simulated |
| AC-03 | A visitor follows an Instagram or WhatsApp campaign link | Storefront loads without OAuth and preserves explicit referral attribution |
| AC-04 | A customer buys without marketing consent | Checkout and service notifications work; promotional subscription remains inactive |
| AC-05 | A customer changes a promotion preference | Consent history is preserved and future sends recheck the updated suppression |
| AC-06 | Ordering opens or closes while a scheduler is delayed | API accepts/rejects reservations according to authoritative server time |
| AC-07 | One hundred checkouts target the final ten units | At most ten units are held/confirmed; rejected attempts receive a stock conflict rather than overselling |
| AC-08 | Two buyers compete for the last pickup slot | The capacity invariant holds in the same transaction as the stock reservation |
| AC-09 | A payment callback is forged | No paid order, inventory consumption, or fulfillment ticket is created |
| AC-10 | The same valid payment webhook arrives repeatedly | One financial transition, one confirmed order, and no duplicate logical notification |
| AC-11 | Payment succeeds after its reservation expires | Capacity is revalidated; the order either confirms safely or enters a visible refund/exception workflow |
| AC-12 | A partial refund completes | Financial totals update once; prep quantities and restocking follow the explicit adjustment policy |
| AC-13 | Staff opens another business's order | Database and API deny access, including indirect cross-tenant references |
| AC-14 | Product or tax settings change after purchase | Historic order and invoice snapshots remain unchanged |
| AC-15 | A scheduled SMS fails | Delivery is not reported as successful; bounded retries and a visible failure state are recorded |
| AC-16 | A pickup code is used twice | The second confirmation is idempotent and cannot fulfill another order |
| AC-17 | A customer requests deletion | Personal data is removed/anonymized according to policy while required financial records are retained lawfully |
| AC-18 | A Hindi-speaking mobile customer places an order | Core labels, totals, dates, validation, payment status, and order-service messages are understandable and usable |
| AC-19 | A new or existing account has no country preferences | The app asks for a country, suggests its currency, formatting locale, and default IANA timezone, permits overrides, and saves the confirmed choices before opening the workspace |
| AC-20 | A user changes country or default currency | Existing amounts keep their recorded currency; new leads use the new default; reporting never silently mixes or converts currencies |
| AC-21 | A user chooses a formatting locale | Dates/numbers use the selected locale and timezone; untranslated interface text is not advertised as translated |
| AC-22 | A customer receives an organization invitation | The authenticated matching username can accept once before expiry; wrong accounts, reused, revoked, replaced, and expired links are denied |
| AC-23 | A viewer submits a CRM write outside the UI | PostgreSQL denies writes; editing controls are disabled or absent |
| AC-24 | An admin attempts ownership escalation | Only an existing owner can grant or remove owner roles; the last owner cannot be removed or demoted |
| AC-25 | A multi-organization member switches teams | The URL, role, CRM queries, integrations, keys, and client workspace state use the selected organization without merging data |
| AC-26 | A platform administrator provisions a customer | Organization and first-owner invitation are created atomically; provisioning access does not automatically grant CRM membership |
| AC-27 | A signed-in user has no organization or wants a new workspace | Entering one organization name creates a unique workspace, assigns only that user as owner, and records the audit event atomically; existing organizations remain inaccessible without membership |

## 12. Existing implementation versus required work

| Area | Current codebase | Work required by this specification |
|------|------------------|------------------------------------|
| Application | Next.js organization-based CRM scaffold and labeled browser preview | Merchant operations and separate public storefront |
| Authentication | Administrator-created username/password accounts with professional organization-based Owner/Admin suggestions and curated fun Member/Viewer suggestions, unchanged existing logins, Supabase password hashing and sessions, one-name organization creation, organization login URLs, username invitations, platform-only password recovery, organization switching, four roles, and regional onboarding | Hosted-service verification, operational commerce permissions, customer access flows, and optional SSO |
| Storage | Organization-scoped leads, social metadata, encrypted tokens, ingestion keys, memberships, invitation hashes, management audit events, and personal regional preferences | Tenant commerce tables, inventory, slots, orders, payments, consent, financial audit, and outbox |
| Leads | Manual CRUD, notes, stages, follow-ups, CSV export | Food-customer profiles, order history, consent provenance, customer lifecycle |
| Social | Instagram/TikTok OAuth adapters and a generic ingestion endpoint | Preserve optional approved connections; add share-first acquisition and market-aware availability |
| Currency | Country-suggested defaults, saved formatting preferences, per-lead currencies, isolated reporting totals, and legacy USD preservation | Commerce ledger with integer minor units, tax-safe rounding, and country/provider-supported checkout |
| Payments | Not implemented | Approved gateway integration, signed webhooks, refunds, reconciliation, settlement visibility |
| Commerce | Not implemented | Products, drops, cart holds, storefront, checkout, pickup, and prep operations |
| Notifications | In-app follow-up list only | Provider-backed order messages, consented campaigns, delivery receipts, retries, suppression |
| Localization | English interface with configurable date/number locale and operating timezone | Actual translated interface/templates and India launch languages |
| Verification | CRM tests plus local PostgreSQL organization isolation, role/invitation lifecycle tests, API permission checks, and preview browser tests; hosted services remain unverified | Complete commerce acceptance suite, real multi-account Supabase checks, staging provider tests, concurrency tests, and launch review |

The existing generic ingestion endpoint is not a food-order API and must not be used
to create paid orders or bypass consent.

No live payment integration, food storefront, preorder engine, or messaging service has
been implemented by this specification update.

## 13. Implementation sequence and outstanding decisions

1. Approve the P0 scope and merchant operating model.
2. Design incremental tenant, consent, catalog, drop, and financial migrations.
3. Implement merchant onboarding and the read-only public storefront.
4. Implement transactional reservations, slots, and provider sandbox checkout.
5. Implement verified payment processing, reconciliation, and refunds.
6. Implement prep, packing, pickup, and customer history.
7. Add approved messaging and localization.
8. Execute all acceptance scenarios, restore testing, and country-specific launch review.
9. Keep registration open globally; run a small India commerce pilot before enabling
   additional payment/messaging markets or P1 commerce features.

Resolve these decisions before production implementation:

* Brand name and merchant onboarding criteria
* First Indian payment provider and approved direct-settlement/onboarding arrangement
* Messaging provider, approved domestic route, templates, and WhatsApp scope
* Queue/worker service and production support responsibility
* Platform pricing and whether any permitted fees are charged to merchants or customers
* Reservation duration, customer quantity limits, and anti-abuse limits
* Refund cutoff, cancellation, no-show, and late-payment exception policies
* Applicable business licenses, tax configuration, privacy/retention rules, and legal notices
* Initial Indian pilot regions and the first additional countries to enable

Do not expand the MVP into a delivery marketplace, global tax engine, or unrestricted
social messaging platform while those decisions remain unresolved.
