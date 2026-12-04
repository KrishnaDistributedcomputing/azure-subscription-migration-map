---
title: SocialDesk
description: Deploy SocialDesk and use the included Azure subscription migration planning workspace.
---

## Azure subscription migration map

Visit `/migration-map` for an interactive source-to-destination Azure subscription
migration workspace. The map covers 35 components across identity, governance,
networking, compute, data, application integration, security, and operations.
Filter by resource family or readiness status, search destination actions, rename
the subscriptions, and check components during a planning session.

The workspace is a planning aid and does not connect to Azure or move resources.
See the [Azure subscription migration map guide](AZURE-MIGRATION-MAP.md) for the
migration sequence, component coverage, status model, implementation changes,
validation commands, and production checklist.

## Product direction

### Public practical business training

Visit `/training` for 15 self-paced lessons: four tea-shop operations lessons,
ten digital business-model lessons referencing all 28 platforms, and a final
launch-and-operate brief. Each lesson includes outcomes, explanation, an example,
a guided exercise, a three-point self-review rubric, and three knowledge questions.
Completion requires a reviewed answer of at least 40 characters and all three
submitted answers correct. This is self-study, not accreditation or assessed competence.

Stock worksheets, cost worksheets, reflections, and assessment results use the
versioned `socialdesk-business-training-v1` local-storage key. No enrolment,
database migration, cloud sync, learner submission API, or live platform action
is introduced. Quota/access failures are visible and current memory work can be
downloaded. Unreadable or unsupported saved records remain untouched until an
explicit, confirmed training-only reset. Backups download as JSON; no import is provided.

Use fictional data only: device storage is unencrypted and accessible on shared
devices. Worksheets save on submission; lesson work saves as you edit. The plan
comparison is session-only. Financial examples reproduce supplied assumptions
dated 31 October 2026, not independently reverified current rates. Percentage fees
round per order to cents; full refunds do not return the selected fees or delivery
costs. Contributions are not net-profit or royalty/affiliate/reward predictions.

Implementation: [curriculum and calculations](src/lib/business-training.ts),
[course storage wrapper](src/lib/training-store.ts),
[shared device adapter](src/lib/device-training-store.ts), and
[training interface](src/components/business-training.tsx).

### Modern Sales Channels training

Visit `/training/modern-sales` or use the two-course picker. The supplied
[sales-channel guide](sales-channels-training.md), dated 1 November 2026,
is adapted into a separate six-hour self-paced course: seven modules, 19 lessons,
13 five-stage channel playbooks, 57 lesson questions, and eight final questions.
Seven structured workshops cover the operating model, evidence critique,
channel shortlist, B2C/B2B, cross-channel handoffs, case experiments, and a
90-day rollout. Facilitator prompts, team-role guidance, a searchable evidence
and case library, metric definitions, and a glossary support the course.

Every lesson also contains an original fictional worked example with three
explained decisions, a five-step operational runbook, three diagnostic failure
patterns and recovery responses, consumer/business-account adaptations, and a
reusable job aid. These field guides add more than 7,000 words of instruction,
separate from the source-provided case claims. A practice shortcut avoids forcing
returning learners to scroll through the expanded reference material.
Reading a field guide does not change quiz results or workshop completion.
The core duration remains an estimate; learners can revisit the references at their own pace.

The channel workshop requires two or three full action/role/tool/context maps.
The journey workshop requires three distinct channels, synthetic customer context,
readiness triggers, scoped permissions, and fallbacks. Promotional touches cannot
use service-only or opted-out permission. Eleven calculated metrics validate
matching counts and expose zero denominators and service backlog. Gross attributed
ROAS is not profit or causal lift; no CLV or creator incrementality is invented.

Full completion requires all 19 lesson checks, seven valid self-reviewed workshops,
and a submitted final score of at least 7/8. The 360-minute estimate is authored
reading/workshop time, not tracked attendance. Source-provided market figures,
forecasts, and reported cases are not independently reverified; missing primary
sources remain explicit. Completion is self-study, not accreditation.

Progress uses `socialdesk-modern-sales-training-v1`, separate from Foundations.
Lesson/workshop/planning drafts autosave; metrics save on calculation. Download
a JSON backup or a Markdown practice brief. Incomplete briefs identify draft work.
Reset requires confirmation and clears this course only. No sign-in, cloud records,
team enrolment, backend submission, or live platform connections are introduced.

Implementation: [course content](src/lib/modern-sales-course.ts),
[validated progress and metrics](src/lib/modern-sales-training.ts), and
[modern course interface](src/components/modern-sales-training.tsx).

The approved product direction is now a globally accessible food-business platform
with branded storefronts, scheduled preorders, and pickup workflows.
India is prioritized for initial commerce integrations.
See the [software specification](SOFTWARE-SPECIFICATION.md) for requirements, priorities,
acceptance scenarios, regional considerations, and the implementation gap.

The public homepage now introduces an original food-business concept. Visit `/demo`
for a public interactive simulation of a fictional bakery's storefront, drop lifecycle,
inventory, pickup, orders, kitchen prep, insights, marketing previews, and loyalty card.
No live food ordering, payments, reservations, messaging, or fulfillment service is enabled.
Demo state stays in the open page and resets on refresh or confirmed reset.
The expanded storefront library includes six business categories and six social
presentation styles, with original product illustrations and a matching browser icon.
Food photography stays credited.
Each category preserves its own cart, brand, orders, and plans while you switch
within the demo; confirmed reset affects only the selected category.
External demo links and refresh start a fresh page-local session.

Try `/demo?tab=growth` for a goal-based seven-day planning board,
`/demo?tab=search` for 18 fictional social-search examples, and
`/demo?tab=retention` for consent-aware sample follow-up plans and return purchases.
The curated `/demo?tab=channels` directory covers 23 food-selling and discovery
channels across social media, owned stores, restaurant ordering, marketplaces,
delivery services, and local discovery. It does not enable those integrations or
guarantee regional food eligibility. Digital examples include food-publishing,
social-menu graphics, and meal-planning templates, without actual downloads.
See the [SocialDesk feature coverage](FEATURE-COVERAGE.md) for demo capabilities,
business-planning themes, and explicit production gaps.

The landing page includes a switchable photographic showcase, product quick views,
a four-view ordering/kitchen/insights/marketing playground, a guided walkthrough,
an illustrative batch calculator, and searchable FAQs. Its practice state is
independent of `/demo` and never writes to the CRM. Food photographs are served
locally under open Creative Commons licenses; see [photography credits](PHOTO-CREDITS.md).

The organization-based CRM described below remains available through `/organizations`
and `/org/{slug}`. In an unconfigured local preview, use `/org/studio` for the CRM;
the homepage is now the food-business landing page.

## Platform launch playbooks

The homepage's **Launch playbooks** section covers all 28 distinct requested
platforms across ten goals: downloads, social selling, software, communities,
newsletters, marketplace courses, branded training, consulting, affiliates, and
promotional-content rewards. Each section includes an original selling strategy,
three launch steps, three audience-building steps, a useful measure, operating
caveats, and official information links. The playbooks are organized into ten visible,
color-coded category sections. Gumroad, Payhip, and Whop appear in both applicable
categories, with checklist progress shared across their appearances.

Filter by goal or platform name and mark steps planned locally. These marks survive
filter changes but reset on refresh. No store is created, content published, account
connected, or performance measured by these guides. Skillshare royalties, affiliate
programs, LinkedIn discovery, and Content Rewards campaigns are distinguished from
ordinary checkout stores. Current fees, eligibility, and permissions must be verified.

The playbooks display unchanged official logos for Circle, Lemon Squeezy, and Kit,
whose published guidance permits this informational use. Names remain visible and
all other platforms retain text labels. Logos are stored locally with original
dimensions and SHA-256 checksums in the playbook asset registry.
No recoloring, cropping, generated brand marks, or merchant/payment badges are used.
The section explicitly disclaims affiliation, endorsement, and integration.

| Logo | Original asset | Published guidance |
| --- | --- | --- |
| Circle | [Color logo](https://circle.so/images/brand-guidelines/Circle%20Logo%20-%20Color.png) | [Brand guidelines](https://circle.so/brand-guidelines) |
| Lemon Squeezy | [Official website icon](https://cdn.prod.website-files.com/6347244ba8d63489ba51c08e/6347244ba8d63469e851c0d6_footer%20small%20logo.svg) | [Brand resources](https://www.lemonsqueezy.com/brand) |
| Kit | [Soft-black SVG](https://media.kit.com/images/logos/kit-logo-soft-black.svg) | [Brand assets](https://kit.com/brand) |

Review current usage rules before adding or replacing an asset. LinkedIn, Content
Rewards, and Collabstr assets are not enabled merely because downloads or website
images exist. A failed logo request shows a message and restores the text mark;
the guide and its checklists remain usable.

## Platform-correlated product previews

The homepage keeps its interactive food hero and adds ten product-model choices:
downloads, social-audience offers, software, communities, newsletters, marketplace
courses, branded training, services, affiliates, and creator content.
Each of the 28 platforms has one original, fictional offer preview.
These are SocialDesk concepts, not native platform screens or existing products.
Gemini-created vector artwork gives each product model its own layered scene:
resource bundles, creator shelves, software workspaces, communities, editorial
letters, marketplace classes, branded training, services, comparisons, and video
campaigns. Inline SVG stays sharp on mobile and uses instance-scoped visual effects.

Select **Use cases** to search the 28 examples, compare sample funnels, and change
visits, outcome rate, and promotion budget. Projections use whole outcomes and
cent-based USD prices. Contribution excludes platform/payment fees, overhead,
tax, refunds, and other costs; it is not net profit. Skillshare, affiliate programs,
and Content Rewards have no invented direct price or earnings estimate.
**Open matching practice demo** carries the chosen case into the existing
**Growth plan** tool without populating orders or connecting accounts.

## SocialDesk visual identity

An original conversational S logo is shared by the homepage, demos, sign-in,
organization directory, onboarding, CRM sidebar, and browser icon. Cream backgrounds,
sage and peach color grading, warm photographic treatment, and deeper coral action
buttons provide a consistent identity. Public homepage/demo surfaces add playful
violet actions, berry accents, mint and butter-yellow panels, lavender grading,
and brighter original graphics. Private CRM styling is unchanged by this public
refresh. Category names accompany every category color; semantic CRM status colors
remain distinct.

## Public product feedback

The main page's **Give feedback** button saves real product-research responses
without sign-in or contact details. Visitors indicate whether they would buy
SocialDesk, their maximum comfortable price, currency, billing period, and optional
comments. Explicit research consent is required. This is not a purchase or marketing signup.

Apply migration `007_product_feedback.sql` and configure the private
`FEEDBACK_SUBMISSION_SECRET` plus its SHA-256 verification hash in
`feedback_private.settings`. Never publish this key or use a Supabase administrator
key in the browser. Collection fails explicitly if setup or storage is unavailable.
The submission key must be exactly 64 lowercase hexadecimal characters.
Send it to environment-management tools without an appended newline or whitespace;
malformed configuration is rejected rather than silently normalized.

Review responses in the authenticated Supabase Table Editor under `product_feedback`.
The private `product_feedback_pricing_summary` view separates buying interest,
currency, and billing period; unpriced answers are not treated as zero.
Raw responses, summaries, and abuse-limit settings are not accessible to public
or ordinary CRM accounts. The feature does not require a dedicated CRM workspace.
Hourly limits and idempotent retries protect collection. Expired abuse-limit entries
are cleaned during later submissions; research-response deletion remains a team task.

## Current CRM capabilities

For sign-in, workspace navigation, daily CRM tasks, sample data, and administrator
workflows, see the [detailed user guide](USER-GUIDE.md).

SocialDesk is an organization-based lead-management CRM for businesses working across Instagram and TikTok.
It runs on Next.js and deploys to Vercel, with Supabase PostgreSQL and administrator-created
username/password accounts. No user email address or SMTP service is required.

* Create, search, update, and permanently delete leads
* Track six pipeline stages, per-lead currencies, notes, and scheduled follow-ups
* View calculated pipeline metrics, acquisition trends, and channel breakdowns
* Export the filtered lead list to a spreadsheet-safe CSV
* Connect an Instagram professional account or TikTok account using official OAuth
* Receive opted-in leads through a scoped, idempotent server-to-server ingestion API
* Manage account access, connection verification, and ingestion keys
* Choose a country/region during onboarding and save account-level currency, formatting locale, and timezone
* Record lead currencies individually and report monetary totals without mixing currencies
* Provision customer organizations with dedicated `/org/{slug}/login` pages
* Invite verified users, manage organization roles, revoke access, and switch organizations

Each organization has an isolated workspace with owner, admin, member, and viewer roles.
Messaging, bulk outreach,
native advertising-lead retrieval, and automatic background token refresh are not included.
Follow-ups are an in-app list, not email or push notifications.

## Organizations, invitations, and access

Signed-in users create their own organization by entering one name. The system generates its
workspace URL and assigns the creator as owner in the same transaction. No invitation,
platform administrator allowlist, or server secret is required for this flow.
Public account signup remains disabled; administrators create username/password accounts.
One account may belong to multiple organizations with independent roles.
Creating an account or signing in at an existing organization's URL never grants membership to it.

To start, sign in, open `/organizations`, enter your organization name, and choose
**Create & open workspace**. Your new workspace opens immediately. To join somebody else's
organization, use an invitation from its administrator instead.

| Role | CRM data | Users and invitations | Connections and ingestion keys | Ownership |
|------|----------|-----------------------|-------------------------------|-----------|
| Owner | Read, create, update, delete, export | Manage all roles | Manage | Add owners and transfer ownership |
| Admin | Read, create, update, delete, export | Manage non-owner roles | Manage | No owner changes |
| Member | Read, create, update, delete, export | No access | No access | No access |
| Viewer | Read and export | No access | No access | No access |

### Isolated sample workspace

After applying migration 006, sign in, open `/organizations`, and choose
**Open sample workspace**. Your separate **SocialDesk Demo** organization contains
24 fictional leads across the eight supported countries and currencies, Instagram,
TikTok, manual sources, and all six pipeline stages. The same records populate
Overview, All leads, Pipeline, Follow-ups, charts, reporting currencies, and CSV exports.
Sample notes and reserved `example.invalid` contact addresses identify fictional data.
Dates are relative to creation time (UTC), including overdue and upcoming follow-ups.

The authenticated creator becomes its only owner. Each account gets one demo; reopening
returns the same workspace without overwriting edits or duplicating records. Creation is
transactional and does not accept a target organization or user. Existing customer data
and account regional preferences are unchanged. Choose a reporting currency to inspect
its totals; amounts are not converted.

No fake Auth users, social connections, invitations, access tokens, or ingestion keys are
created. Users & access and Connections show actual membership and authorized integrations.
Settings remains your real account-wide preferences screen, not fictional configuration.
Demo edits persist in Supabase and are protected by the same membership/RLS rules as
other organizations. A visible sample-data notice distinguishes the demo from customer work.
Account signup remains administrator-controlled; the demo does not bypass login.

### Optional platform administration

Platform administrators can still provision customer workspaces with first-owner invitations:

1. Apply migrations 001 through 006 in order.
2. In an interactive local terminal, run `npm run bootstrap:admin`. Enter the replacement
   server key if prompted, then a username and password. Secret inputs are hidden.
   The command creates an administrator account and saves its UUID and server key privately
   in the ignored `.env.local` file. No customer organization membership is granted.
3. Configure the same server-only `SUPABASE_SECRET_KEY` and `PLATFORM_ADMIN_USER_IDS`
   privately in Vercel Production. Multiple administrator UUIDs can be comma-separated.
   Do not put passwords or server keys in chat, command arguments, or `NEXT_PUBLIC_` settings.
4. Restart or redeploy, sign in, and open `/platform`.
5. Create the first owner's username account, then create an organization with its name,
   unique URL slug, and first owner's username.
   Copy the returned invitation link and share it privately with that recipient.
6. Share the username, initial password, and invitation privately. The recipient signs in
   with those credentials and explicitly accepts the matching username invitation.
7. Owners and admins use **Users & access** inside `/org/{slug}` to invite users,
   change roles, and remove memberships. Use the workspace picker to switch organizations.

Invitation links contain 256-bit random tokens, expire after seven days, and are shown only
once. Only SHA-256 hashes are stored. Acceptance checks the current authenticated account in
Supabase Auth, not caller-supplied identity or user metadata. Used, expired, revoked,
replaced, and username-mismatched invitations are rejected. Email delivery of invitations
is not implemented: admins copy and share the links themselves.
There are no signup-verification or password-reset emails. Users can change their own
password after supplying their current password. Only platform administrators can reset
global account passwords; organization administrators cannot reset existing accounts,
because an account may also belong to other organizations.

Generate another invitation for the same username to replace a lost pending link.

Usernames are globally unique, case-insensitive, and contain 3 to 32 ASCII letters,
digits, underscores, or hyphens, starting with a letter or digit. For example, `alex_123`
is valid; spaces, dots, and email addresses are not. Invalid input shows readable guidance
instead of serialized validation details. Passwords require at least
12 characters and at most 72 UTF-8 bytes. Supabase Auth hashes passwords in its private
database and issues the existing secure sessions used by PostgreSQL RLS.

When creating an Owner or Admin inside an organization, **Suggest admin username**
uses its name with an admin suffix and six random digits, such as
`acme_studio_admin_123456`. Names are normalized and shortened to fit the 32-character
username limit. If a name cannot be represented in Latin characters, the workspace URL
identifier supplies the prefix. Existing accounts are never renamed.
Changing between administrative and non-administrative roles refreshes generated
suggestions, but leaves manually entered usernames unchanged.

Members, viewers, and accounts not yet assigned to an organization use **Suggest fun username**.
These suggestions use
curated, family-friendly Star Wars or Harry Potter-inspired names plus six random digits,
such as `yoda_yogurt_123456` or `dobby_doodles_654321`. They remain editable and are not
reserved until account creation; generating a suggestion does not create an account or
grant organization access. Password-reset forms never generate or replace target usernames.
The local preview allows trying draft roles and suggestions, but cannot create accounts
or change actual memberships.

A private, RLS-protected username registry enforces uniqueness without modifying managed Auth indexes.
Internally, Auth uses a reserved, non-deliverable `username@accounts.socialdesk.invalid`
identifier and trusted server-managed username metadata. This is not a user email address.
Migration 004 prevents public signup from claiming those identifiers and revokes pending
legacy email invitations. Existing CRM records and memberships are preserved; legacy
email accounts must be converted through trusted Auth administration before username login.
Before the first owner joins, a platform administrator can renew the first-owner
invitation in `/platform`; renewal is refused after an owner has joined.
Only owners can grant or remove owner roles. The last owner cannot be removed or demoted;
promote another member to owner first. Removing membership leaves the account and
organization's customer records intact.
Removing or demoting an administrator revokes pending invitations they no longer have
permission to issue. Review previously accepted memberships separately.
Organization-owned ingestion keys and external provider grants are independent secrets:
rotate/revoke any shared with an offboarded user in Connections and the provider's settings.

PostgreSQL RLS derives roles from current memberships. Leads, social connections,
ingestion keys, and deduplication are organization-scoped. Record organization and creator
identities cannot be edited. The browser also filters by the active organization, and
workspace state is remounted when switching organizations or roles. Server mutations
recheck organization access; service-backed OAuth saving rechecks current admin membership
inside its database transaction. An organization ID or URL is never authorization by itself.
Platform provisioning access does not automatically grant membership or CRM read access.

Organization names and slugs are public branding for login pages. Memberships, invitation
hashes, integration credentials, and customer records are not included in that public lookup.
Provisioning, invitations, and membership changes append organization audit events.
Country, currency, locale, and timezone preferences remain personal to the signed-in account.
SSO, custom domains, uploaded logos, and configurable custom roles are not implemented.

Migration 003 backfills each existing CRM data owner's records into a private organization,
using the old owner's UUID as the organization's UUID and a unique `workspace-{uuid-without-hyphens}`
slug. Existing lead IDs, values, currencies, social credentials, and ingestion keys remain intact.
New accounts receive no automatic organization. Test the migration on a staging restore,
back up production before applying it, and deploy the migration and matching app version
together during a maintenance window. Roll back by restoring that backup with the previous
app version; do not strip organization columns from a database already receiving team edits.
In-progress pre-migration OAuth attempts must be restarted.

 Global registration and regional preferences

Signup, regional onboarding, and Settings offer only Australia, Canada, Indonesia,
Malaysia, Singapore, Sri Lanka, United Kingdom, and United States, in alphabetical order.
No country is preselected and there is no IP-based country inference.
The full country reference remains available for reading existing records. Preferences
saved for other countries are preserved; the edit form asks for a listed country before saving.
Country metadata during onboarding is a suggestion, not a financial or regulatory authorization.
After signing in, users confirm country, default currency, formatting locale, and operating
timezone. Existing accounts without preferences complete the same setup.

Authenticated preferences persist in PostgreSQL under row-level security and can be changed
in Settings. Preview preferences use the `socialdesk-region-v1` browser-local storage key
and never claim to be saved to a live account.

Country selection automatically selects the first supported currency mapped to that country
in the bundled country data. The currency dropdown groups mapped currencies first and shows
ISO codes with currency names. You can override the suggestion with any supported currency;
your override persists until you change it or select another country.
Country selection also suggests a formatting locale and automatically selects an operating
timezone: Singapore uses `Asia/Singapore`, Canada `America/Toronto`, United Kingdom
`Europe/London`, Malaysia `Asia/Kuala_Lumpur`, Indonesia `Asia/Jakarta`, United States
`America/New_York`, Sri Lanka `Asia/Colombo`, and Australia `Australia/Sydney`.
These are defaults, not a claim that each country has only one timezone. You can override
the timezone to match your location. Saved overrides remain unchanged when opening Settings,
reloading, or changing currency/locale; selecting another country applies its default.
Date and number formatting follow the saved preferences using IANA timezone and DST rules.
The interface remains English; choosing a Hindi formatting locale does not translate it.

Existing leads retain USD when migration 002 is applied. New leads default to the selected
account currency, which can be changed explicitly when creating a lead. Existing lead
currencies are read-only in the editor. Country changes never relabel or convert amounts.
Dashboard monetary totals use the selected reporting currency, while pipeline column totals
are grouped by currency. CSV exports include the recorded currency.

Global registration does not enable globally available payments, food ordering, SMS, or
WhatsApp. Those commerce services are not implemented yet. Social connections still require
approved platform apps and lawful availability in the user's operating market.

## Local development

Use Node.js 22.13 or newer and npm.

```powershell
npm install
Copy-Item .env.example .env.local
node serve.mjs
```

Open <http://localhost:3000>. Without Supabase configuration, the application explicitly runs
as a local preview with fictional sample contacts. Preview edits persist in this browser's
local storage; no login, OAuth connection, ingestion key, or external synchronization is simulated.
Use Settings to restore the preview data. Do not enter real personal data in a shared browser.

The supplied development server binds only to localhost. Vercel uses Next.js directly.
For a local production build:

```powershell
npm run build
npm start
```

## Configure PostgreSQL and user accounts

1. Create a project in the [Supabase dashboard](https://supabase.com/dashboard).
2. Run [migration 001](supabase/migrations/001_socialdesk.sql), then
   [migration 002](supabase/migrations/002_global_preferences.sql), then
   [migration 003](supabase/migrations/003_organizations.sql), then
   [migration 004](supabase/migrations/004_local_username_accounts.sql), then
   [migration 005](supabase/migrations/005_self_service_organizations.sql), in the SQL editor.
   Apply each once. Existing installations must apply only migrations not already applied.
   Migration 002 adds regional preferences and currencies; 003 adds organization tenancy and roles;
   004 adds the private username registry and administrator-managed username accounts;
   005 adds one-step, signed-in organization creation with immediate ownership.
3. Keep Supabase's password provider enabled for the internal Auth identifiers, disable
   public user signup, and set a minimum password length of 12 characters.
   Do not configure email confirmation or password-reset delivery for application accounts.
   Configure appropriate authentication rate limits.
4. Set the Supabase Site URL to your production application origin.
   Allow authentication callback URLs including the permitted `next` query:
   `https://YOUR-DOMAIN/auth/callback` and `https://YOUR-DOMAIN/auth/callback?next=**`.
   Replace the host with your exact production host; do not wildcard the host.
   The application only accepts organization paths, invitation tokens, organization selection,
   platform administration, and password reset as authentication destinations.
   Add equivalent localhost URLs only for development.
5. Set the environment variables below, then restart the development server or redeploy Vercel.

The server refreshes Supabase sessions, validates the user before rendering the live workspace,
and relies on PostgreSQL row-level security for every browser query.
Users cannot read another organization's customer records without membership.
Only owners and admins can read their organization's connection and key metadata.
Integration credentials are unavailable to authenticated browser clients.

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Recommended public `sb_publishable_` key, protected by RLS |
| `SUPABASE_SECRET_KEY` | Recommended server-only `sb_secret_` key for provisioning, integrations, and ingestion |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional legacy alternative to the publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional legacy alternative to the server secret key |
| `PLATFORM_ADMIN_USER_IDS` | Server-only verified Supabase Auth user UUID allowlist for organization provisioning |
| `APP_URL` | Canonical app origin, without a trailing path |
| `TOKEN_ENCRYPTION_KEY` | Base64-encoded 32-byte encryption key |
| `INSTAGRAM_APP_ID` | Instagram app ID from Meta's Instagram product |
| `INSTAGRAM_APP_SECRET` | Instagram app secret |
| `TIKTOK_CLIENT_KEY` | TikTok developer application client key |
| `TIKTOK_CLIENT_SECRET` | TikTok developer application client secret |

Generate the encryption key locally:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Publishable and secret keys work with the existing Supabase clients; legacy keys remain
supported for existing deployments. A populated new key takes precedence over its legacy
alternative. Set the project URL as `NEXT_PUBLIC_SUPABASE_URL` and the publishable key as
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` so Next.js can include public configuration in the browser.
The application's `getUser()` calls validate sessions through Supabase Auth; a separate
`SUPABASE_JWKS_URL` environment variable is not required.

Never put the Supabase secret key, service-role key, encryption key, or platform secrets in a `NEXT_PUBLIC_` variable,
source control, screenshots, chat, or client-side code.
Access and refresh tokens are encrypted with AES-256-GCM before database storage.
Back up the encryption key securely. Changing it requires reconnecting existing social accounts.

The two public Supabase variables support accounts and manual CRM access for existing members.
Provisioning requires the server secret key (or legacy service-role key) and platform administrator allowlist.
Integration features explicitly report missing server configuration.
Missing public Supabase configuration enables the labeled preview, not a live production workspace.

## Instagram connection

1. Create a Meta developer app and add the Instagram product with Instagram API using Instagram Login.
2. Configure Business Login and register this exact OAuth redirect URI:
   `https://YOUR-DOMAIN/api/connect/instagram/callback`.
3. Set the Instagram app ID and app secret. These are the credentials for the Instagram product,
   not an unrelated Facebook Login app.
4. Use an Instagram professional account. In development, add the appropriate app roles
   and accept tester invitations.
5. Obtain Advanced Access and app review for `instagram_business_basic` before onboarding users
   outside your app roles. Publish your own privacy policy and terms, and complete Meta's
   required data-deletion and business-verification setup.
6. Sign in to SocialDesk, open Connections, and choose Connect account.

The adapter requests only `instagram_business_basic`, exchanges the authorization code for a
short-lived token, exchanges that for a long-lived token, and verifies the account username
using the Graph Instagram API. It does not import followers, messages, or advertising leads.

See Meta's [Business Login documentation](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login).

## TikTok connection

1. Register an app at [TikTok for Developers](https://developers.tiktok.com/).
2. Add Login Kit and the Display API, configure `user.info.basic`, and register the exact redirect URI:
   `https://YOUR-DOMAIN/api/connect/tiktok/callback`.
3. Set the client key and client secret.
4. Configure sandbox target users during development and obtain approval for production use.
   Complete TikTok's domain-verification, privacy-policy, terms, and review requirements.
5. Sign in to SocialDesk and connect the account from Connections.

The adapter uses the v2 authorization and token endpoints and fetches `open_id` and `display_name`.
Login Kit is not TikTok API for Business. It does not grant ad-lead retrieval, messaging,
or arbitrary follower access.

See the official [Login Kit web guide](https://developers.tiktok.com/doc/login-kit-web),
[token management guide](https://developers.tiktok.com/doc/oauth-user-access-token-management),
and [user information API](https://developers.tiktok.com/doc/tiktok-api-v2-get-user-info).

## Connection lifecycle

OAuth requests use a random, short-lived, HTTP-only, same-site state cookie bound to the
authenticated user and organization. The callback validates state, user identity,
and current organization administrator access before saving tokens.
Database metadata and encrypted credentials are committed atomically.

Use Verify to check the platform profile and refresh TikTok credentials or an Instagram
token nearing expiration. Verification is manual; no background refresh job is configured.
Expired Instagram grants may require a new authorization. The UI displays recorded expiration.
If a token is revoked externally, verification reports the failure and the user must reconnect.

Disconnect removes the locally stored connection and credentials. It does not revoke the
grant in the platform's account settings; remove SocialDesk there too when ending access.

## Connect a lead source

The ingestion endpoint is a SocialDesk API, not a native Meta or TikTok webhook.
Use an approved connector, your own opt-in forms, or your own server integration to transform
permitted lead data into this contract.

Meta Lead Ads requires separate permissions, typically including `leads_retrieval`,
appropriate Page/ad account access, and any additional permissions for the chosen retrieval flow.
TikTok advertising leads require a separately approved TikTok API for Business integration.
Do not send either platform's native webhook payload directly to this endpoint.
No advertising API access is implied by connecting a profile.

In Connections, create an ingestion key. The full key is returned once and never stored
in plaintext. An organization can have up to five active keys, shared across creators.
Owners and admins can revoke keys created by any administrator in their organization.
Keep this key in your connector's server-side secret store.

```http
POST /api/integrations/leads
Authorization: Bearer YOUR_INGESTION_KEY
Content-Type: application/json

{
  "leads": [
    {
      "external_id": "your-source-unique-lead-id",
      "name": "A consenting customer",
      "email": "customer@example.com",
      "handle": "",
      "phone": "",
      "company": "Example Studio",
      "platform": "instagram",
      "value": 0,
      "currency": "INR",
      "notes": "Requested a consultation through our opt-in form.",
      "next_follow_up": null
    }
  ]
}
```

Requests accept 1 to 50 leads and at most 64 KB of JSON. `platform` is `instagram`, `tiktok`,
or `manual`. Values must be non-negative amounts in the supplied ISO currency, using that
currency's decimal precision. For compatibility with existing connectors, omitted currency
means USD, not the account's default currency. New connectors should always send currency explicitly.
Follow-up dates are ISO dates or null.
The server derives the organization and original creator from the ingestion key and sets stage to `new`.
Caller-supplied organization, ownership, and stage are ignored.

Duplicates are matched on organization, platform, and external ID. They are ignored rather
than overwriting notes or pipeline changes. Send retries with the same external ID.

```json
{
  "received": 1,
  "created": 1,
  "duplicates": 0
}
```

Missing or revoked credentials return 401; invalid JSON/schema returns 400; oversized
payloads return 413; unavailable ingestion infrastructure returns 503.

## Deploy to Vercel

Canonical hosted origin: [SocialDesk](https://socialdesk-global-krishna.vercel.app).
The workspace is linked to the `socialdesk-global-krishna` Vercel project.
The local `.vercel/` link metadata is ignored by Git.

The `.vercelignore` file excludes local environment files, build output, and test
artifacts from deployment uploads. Configure production variables separately in
Vercel; saving `.env.local` does not update a hosted deployment. Store server keys
as sensitive production variables and redeploy after changing them.

1. Put this project in your own Git repository and import it into Vercel.
2. Select the Next.js framework preset and Node.js 22 or newer.
3. Add the environment variables to the intended Vercel environment.
   `APP_URL` must match that deployment's canonical HTTPS origin.
4. Apply migrations 001 through 005, in order, to the database used by that environment.
5. Configure Supabase and platform callback allowlists for that exact origin.
6. Deploy, provision two organizations, and verify each role and cross-organization isolation with real accounts.
7. Test a real approved Instagram and TikTok authorization, reconnect, and disconnect.
8. Test the ingestion endpoint with an actual key, a duplicate delivery, and a revoked key.

Use a stable domain for platform review. Preview deployments require separate callback
configuration and should not receive production credentials by default.
No Vercel or Supabase resources are provisioned by this source tree.

Before public release, configure Vercel firewall/rate-limit rules for authentication,
organization lookup, invitation creation/acceptance, provisioning, and ingestion endpoints,
Supabase backups and monitoring, a retention policy, your own legal pages,
and operational alerting. Keep dependency updates current.
The local preview is not a substitute for this deployment verification.

## Validation

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Unit tests cover validation, regional preferences, currency-safe metrics, formatting, filtering,
CSV formula escaping, token encryption, ingestion keys, and provider/API boundaries.
PostgreSQL tests execute the migrations using PGlite
and check RLS isolation, credential restrictions, duplicate delivery, atomic connection saving,
the active-key limit, all listed country codes, preference ownership, and preservation of
historical USD values. Organization tests check shared access, viewer write denial,
cross-tenant reads/writes, immutable tenant identity, role escalation, last-owner protection,
username-matched invitation acceptance, expiry/revocation/replacement/reuse, ownership handoff,
initial-owner renewal, and organization-scoped deduplication and key limits.
PGlite tests are local PostgreSQL checks, not a hosted Supabase test.

Browser tests cover preview lead creation/editing/deletion, persistence, CSV export,
pipeline movement, follow-up completion, country onboarding/persistence, currency preservation,
closed username login, current-password change fields, missing-configuration errors, and mobile overflow.
They also check organization login branding, switching, and explicitly disabled preview
provisioning and membership controls.
Live Supabase authentication and platform OAuth require your configured services and approvals;
the local suite does not claim to verify those external services.

Playwright needs Chromium. If it is not installed:

```powershell
npx playwright install chromium
```

You can use an existing compatible Chromium through `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.
With the local server running, capture an incremented screenshot:

```powershell
node screenshot.mjs http://localhost:3000
```

Screenshots are written to the ignored `temporary screenshots` directory.
