import type { TrainingQuestion } from "./business-training";

export const modernCourse = { title: "Modern Sales Channels", minutes: 360, sourceDate: "1 November 2026", storageKey: "socialdesk-modern-sales-training-v1" };
export const lifecycleStages = [
  { id: "leads", title: "Leads", question: "How does a stranger become a known, appropriately contactable prospect?" },
  { id: "sales", title: "Sales", question: "How does a qualified prospect complete an eligible purchase?" },
  { id: "marketing", title: "Marketing", question: "What useful content attracts prospects and re-engages permitted audiences?" },
  { id: "implementation", title: "Implementation", question: "How do delivery and onboarding produce first successful use?" },
  { id: "support", title: "Post-sales support", question: "How do we resolve problems, retain customers, and learn from feedback?" }
] as const;
export type LifecycleStage = typeof lifecycleStages[number]["id"];
export const teamRoles = ["Channel owner", "Lead and sales owner", "Fulfilment and onboarding owner", "Support and community lead", "Data owner"] as const;
export const roleResponsibilities = [
  "Own the publishing calendar, channel-specific community, accurate offer promise, and conversion path.",
  "Qualify permitted enquiries, receive context, agree the next action, and close within the stated offer scope.",
  "Confirm capacity, delivery promises, setup materials, and the customer's first-use milestone.",
  "Handle tickets, moderation, escalation, returns, cancellation, and recurring feedback.",
  "Maintain permitted identity links, consent records, event definitions, source tags, and reporting quality."
];
export const courseSources = [
  { id: "retail-dive", title: "Retail Dive / eMarketer: social commerce forecasts", url: "https://www.retaildive.com/news/tiktok-shop-drives-social-commerce-growth/807665/" },
  { id: "modern-retail", title: "Modern Retail: brand livestream examples", url: "https://www.modernretail.co/technology/big-name-brands-like-crocs-and-pacsun-are-powering-tiktok-shops-livestream-bet-but-us-shoppers-still-favor-short-videos/" },
  { id: "momentum", title: "Momentum Works: TikTok Shop US 2025", url: "https://momentum.asia/insights/detail/tiktok-shop-in-the-us-2025" },
  { id: "whatnot", title: "Value Added Resource: Whatnot", url: "https://valueaddedresource.net/whatnot-20-billion-valuation/" },
  { id: "goldman", title: "Goldman Sachs: creator economy forecast", url: "https://www.goldmansachs.com/insights/articles/the-creator-economy-could-approach-half-a-trillion-dollars-by-2027" },
  { id: "patreon", title: "Axios: Patreon", url: "https://www.axios.com/2025/08/05/patreon-10-billion-creator-economy-ai" },
  { id: "substack", title: "Axios: Substack", url: "https://axios.com/2025/07/17/substack-newsletter-funding-creator-economy" },
  { id: "feastables", title: "Fortune / Bloomberg: Feastables", url: "https://fortune.com/2025/03/11/youtube-biggest-star-mrbeast-makes-more-money-chocolate-videos" },
  { id: "prime", title: "Tubefilter: Prime Hydration", url: "https://www.tubefilter.com/2025/07/22/prime-hydration-sales-decline-year-over-year-creator-product/" },
  { id: "movistar", title: "WhatsApp Business: Movistar Mexico", url: "https://whatsappbusiness.com/resources/success-stories/movistar-mexico/" },
  { id: "confer", title: "WhatsApp Business: Confer On", url: "https://whatsappbusiness.com/resources/success-stories/confer-on/" },
  { id: "thrasio", title: "CNBC: Thrasio bankruptcy", url: "https://www.cnbc.com/2024/02/28/top-amazon-aggregator-thrasio-files-for-bankruptcy.html" },
  { id: "faire", title: "Faire: company milestone statement", url: "https://www.faire.com/news/2025-11-17-a-milestone-for-faire" },
  { id: "warc", title: "The Desk / WARC: retail media forecast", url: "https://thedesk.net/2026/08/warc-retail-media-ad-market-to-top-200-billion-as-growth-slows/" }
];
export const marketEvidence = [
  { id: "social-us", metric: "US social commerce", figure: ">$87B; >$100B forecast for 2026", period: "2025–2026", type: "Forecast", scope: "US; the supplied definition includes some consumer-to-consumer activity.", source: "retail-dive", limit: "Not comparable to a narrower in-platform checkout definition without checking methodology." },
  { id: "social-global", metric: "Global social commerce", figure: "~$1.48T", period: "2025", type: "Estimate", scope: "Global; broader research scope attributed to Grand View in the guide.", source: null, limit: "No direct report link supplied. Do not cite externally without locating the definition and primary report." },
  { id: "tiktok-gmv", metric: "TikTok Shop GMV", figure: "$64.3B global (+94% as supplied); $15.1B US; an unnamed-source report claims nearly $100B", period: "2025", type: "Third-party estimate", scope: "Platform GMV, not platform revenue or merchant profit.", source: "momentum", limit: "Contested estimate. Check geography, cancellations, returns, and the underlying report before using it." },
  { id: "whatnot-gmv", metric: "Whatnot GMV", figure: ">$3B (2024); >$8B (2025)", period: "2024–2025", type: "Company-stated", scope: "One company's merchandise value; not a live-commerce market total.", source: "whatnot", limit: "Company statements and a media reference are not independent market measurement." },
  { id: "creator-economy", metric: "Creator economy", figure: "~$250B to ~$480B", period: "2023 base; 2027 forecast", type: "Estimate / forecast", scope: "Creator activity broadly; not only product sales or influencer advertising.", source: "goldman", limit: "Future projection with a different definition from social commerce. Do not add the two." },
  { id: "influencer-spend", metric: "Influencer marketing spend", figure: "$32.55B", period: "2025", type: "Labelled actual in guide", scope: "Brand spending, not creator profit or total creator-economy revenue.", source: null, limit: "No direct primary source supplied; the guide's 'actual' label has not been independently verified." },
  { id: "patreon-payouts", metric: "Patreon creator payouts", figure: ">$2B per year", period: "2025", type: "Company-stated", scope: "Payouts to creators, not Patreon's company revenue.", source: "patreon", limit: "Payouts cannot be compared directly with advertising revenue or platform GMV." },
  { id: "amazon-ads", metric: "Amazon advertising", figure: "$68.63B", period: "2025", type: "Labelled actual in guide", scope: "Advertising revenue; includes activity outside a narrow retail-media definition.", source: null, limit: "Locate the company filing and the reporting category before quoting this supplied figure." },
  { id: "retail-media", metric: "Global retail media", figure: "$200.4B; growth forecast slowing to 11.5% in 2027", period: "2026–2027", type: "Forecast", scope: "Advertising-market forecast; not merchandise sales.", source: "warc", limit: "A forecast is not an audited market actual. Categories can overlap with retailer advertising disclosures." },
  { id: "live-share", metric: "Reported TikTok live share", figure: "26% to 18%; pre-recorded creator video about two-thirds", period: "July 2024–July 2025", type: "Third-party estimate", scope: "Historical platform-format share as described in the guide; verify geography and the denominator.", source: "modern-retail", limit: "Not a current conversion forecast, not a global live-commerce total, and not additive to other market figures." }
];
export type SalesCase = { id: string; name: string; kind: "Reported opportunity" | "Caution" | "Evidence gap"; claim: string; lesson: string; limit: string; sources: string[] };
export const salesCases: SalesCase[] = [
  { id: "feastables", name: "Feastables", kind: "Reported opportunity", claim: "The guide reports about $250M of 2024 revenue after building a YouTube audience.", lesson: "Evaluate whether attention converts into distribution, repeat demand, and reliable fulfilment.", limit: "Not proof of YouTube Shopping revenue or a causal result for Shorts.", sources: ["feastables"] },
  { id: "benefit", name: "Benefit Cosmetics", kind: "Evidence gap", claim: "The guide attributes 46% of one product's first-week sales to Instagram during exclusive launches.", lesson: "A launch can concentrate attention, but the attribution window and denominator matter.", limit: "Platform-published, undated, and no direct supporting link supplied.", sources: [] },
  { id: "pacsun", name: "PacSun", kind: "Reported opportunity", claim: "Supplied claims: 11,000 jeans in 48 hours via a 5,000-follower creator; about 10% of e-commerce from TikTok.", lesson: "Test product/audience fit instead of selecting creators only by follower count.", limit: "Related brand article supplied; check the exact transactions, period, and attribution before citing.", sources: ["modern-retail"] },
  { id: "crocs", name: "Crocs", kind: "Reported opportunity", claim: "The guide cites >$1M for Super Brand Day and about $1.5M across 744 Croctober live hours.", lesson: "Plan events on top of repeatable content and operational capacity.", limit: "Different events and periods; do not combine them or infer net profit.", sources: ["modern-retail"] },
  { id: "medicube", name: "Medicube", kind: "Evidence gap", claim: "The guide cites 219% GMV growth and 864,000 hashtag posts.", lesson: "Separate attention volume from completed orders, margins, and retention.", limit: "No direct brand-level source for these exact claims supplied.", sources: [] },
  { id: "whatnot", name: "Whatnot", kind: "Reported opportunity", claim: "The guide reports company-stated live GMV above $8B in 2025.", lesson: "Recurring seller shows can be an operating model; verify category and fulfilment fit.", limit: "One platform's GMV is not the live-commerce market or seller profit.", sources: ["whatnot"] },
  { id: "midjourney", name: "Midjourney", kind: "Evidence gap", claim: "The guide cites ~$200M annual revenue and 40 staff while using Discord for onboarding and community.", lesson: "Look at the joined-up first-use experience, not an unverified productivity ratio.", limit: "Single anonymous source, explicitly unverified; no direct citation supplied.", sources: [] },
  { id: "patreon", name: "Patreon", kind: "Reported opportunity", claim: "The guide cites >$2B annual payouts and 700,000+ monthly free-to-paid conversions.", lesson: "A free sample and an onboarding milestone can support recurring value.", limit: "Company-reported payouts and conversions are not platform revenue or guaranteed retention.", sources: ["patreon"] },
  { id: "substack", name: "Substack", kind: "Reported opportunity", claim: "The guide reports more than 5M paid subscriptions.", lesson: "Define an editorial promise and measure paid renewal, not just total accounts.", limit: "Subscriptions are not necessarily unique people; confirm the date and definition.", sources: ["substack"] },
  { id: "plouise", name: "P.Louise", kind: "Evidence gap", claim: "The guide cites $2.71M one-day TikTok Shop GMV and quadrupled order value.", lesson: "Test gift options, bundles, and founder demonstrations against contribution and returns.", limit: "No direct supporting source supplied; GMV and order-value changes are not profit.", sources: [] },
  { id: "ltk", name: "LTK", kind: "Evidence gap", claim: "The guide says LTK drives nearly $6B annual sales.", lesson: "Creator networks need defined attribution, disclosures, and commission approval.", limit: "Company claim without a direct source in the guide; not creator take-home income.", sources: [] },
  { id: "shopmy", name: "ShopMy", kind: "Evidence gap", claim: "The guide cites about $1B in sales.", lesson: "Compare creator fit and tracking definitions before comparing networks.", limit: "Period, calculation, and direct source were not supplied.", sources: [] },
  { id: "prime", name: "Prime Hydration", kind: "Caution", claim: "The guide reports a $250M first year followed by a 42% decline in US sales.", lesson: "Attention and launch hype do not replace distribution depth, repeat demand, and service.", limit: "Different periods and geographic scopes; the reported decline does not establish a single cause.", sources: ["prime"] },
  { id: "movistar", name: "Movistar Mexico", kind: "Reported opportunity", claim: "The supplied vendor case reports 3× monthly sales and 4× leads after WhatsApp number-porting signup.", lesson: "Reduce unnecessary handoffs while retaining a human route for complex cases.", limit: "Vendor success story; examine baseline, timeframe, population, and attribution.", sources: ["movistar"] },
  { id: "messenger", name: "2016 Messenger bots", kind: "Caution", claim: "The guide says bots completed only about 30% of requests without a human in 2016.", lesson: "Measure completed tasks and unresolved cases; give customers a clear human escalation path.", limit: "Historical example without a direct source. It is not a claim about 2026 bot accuracy.", sources: [] },
  { id: "anker", name: "Anker", kind: "Caution", claim: "The guide cites RMB 9.4B to RMB 30.5B revenue growth (2020–2025), with 52% from Amazon.", lesson: "Measure concentration alongside growth and build a permitted backup route.", limit: "No filing supplied; source share and overall revenue use different denominators.", sources: [] },
  { id: "thrasio", name: "Thrasio", kind: "Caution", claim: "The guide cites $3.4B raised for Amazon brands and bankruptcy in 2024.", lesson: "Channel concentration, financing, integration, and operations all deserve risk review.", limit: "Bankruptcy does not establish that platform dependence alone caused the outcome.", sources: ["thrasio"] },
  { id: "grainger", name: "Grainger", kind: "Evidence gap", claim: "The guide compares 15.7% self-serve Endless Assortment growth with 2.0% high-touch growth.", lesson: "Routine reorders and complex rep-led deals can need different service paths.", limit: "No direct filing and comparison period supplied; segments may not be comparable.", sources: [] },
  { id: "faire", name: "Faire", kind: "Reported opportunity", claim: "The guide cites nearly $3B of 2025 GMV.", lesson: "B2B portals require account setup, delivery reliability, and clear repeat-order workflows.", limit: "Company statement; check whether the source actually supports this exact GMV period.", sources: ["faire"] },
  { id: "amazon", name: "Amazon advertising", kind: "Evidence gap", claim: "The guide cites $37.74B in 2022 and $68.63B in 2025 advertising revenue.", lesson: "Advertising scale does not determine a merchant's return on spend or contribution.", limit: "No filing supplied; reporting includes non-retail advertising.", sources: [] },
  { id: "walmart", name: "Walmart advertising", kind: "Evidence gap", claim: "The guide cites 46% growth to about $6.4B in fiscal 2026.", lesson: "Align content, stock, pricing, and campaign measurement before increasing bids.", limit: "Fiscal-year reporting, scope, and direct supporting filing need verification.", sources: [] },
  { id: "trade-risk", name: "Temu and Shein", kind: "Caution", claim: "The guide reports US daily-user declines of 52% and 25% following a trade-rule change.", lesson: "Test a policy-change scenario and define an operational backup.", limit: "No direct source supplied; user activity is not revenue and timing does not prove causation.", sources: [] },
  { id: "confer", name: "Confer On", kind: "Reported opportunity", claim: "The guide cites a 3.9× purchase result in a messaging campaign.", lesson: "Review purchases, delivery, and support rather than stopping at click-to-message volume.", limit: "Vendor case; confirm the baseline, campaign window, and attribution method.", sources: ["confer"] },
  { id: "glossier", name: "Glossier", kind: "Evidence gap", claim: "The guide describes fan groups supporting retention and feedback.", lesson: "Treat community feedback as a product/support input, not a substitute for service ownership.", limit: "Post-sales outcomes are thinly documented in the supplied public sources.", sources: [] },
  { id: "fastenal", name: "Fastenal", kind: "Evidence gap", claim: "The guide cites digital activity at 61.6% of sales in Q2 2026.", lesson: "Define what 'digital' includes before using the share to justify a self-serve portal.", limit: "No direct filing supplied; digital participation is not necessarily pure self-serve checkout or unique digital customers.", sources: [] }
];
const question = (prompt: string, options: TrainingQuestion["options"], answer: number, explanation: string): TrainingQuestion => ({ prompt, options, answer, explanation });
type Channel = { id: string; name: string; bestFor: string; stages: [string, string, string, string, string]; connection: string; risk: string; caseIds: string[]; check: TrainingQuestion };
export const salesChannels: Channel[] = [
  { id: "youtube", name: "YouTube Shorts", bestFor: "Searchable demonstrations and an audience willing to explore longer explanations.",
    stages: ["Invite a permitted, voluntary sample signup through supported profile or related-video paths. Views and comments are engagement, not automatically contactable CRM leads.",
      "Use eligible Shopping features or a clear route to a review, product page, or booking. Check region, seller eligibility, and actual link behaviour.",
      "Publish a consistent tutorial cadence and repurpose useful long-form demonstrations into accurate Shorts with one clear next step.",
      "Send an ordered unboxing, setup, and first-use playlist through an appropriate order-confirmation channel.",
      "Maintain a searchable troubleshooting/FAQ library and route private account or billing issues to a human service channel."],
    connection: "With an appropriate basis, record the content reference and the customer's question against a verified customer identity. Do not assume an anonymous viewer is identified.",
    risk: "Do not assume links in Shorts descriptions or pinned comments are clickable; verify current supported link paths.", caseIds: ["feastables"],
    check: question("A Short viewer comments 'interesting'. What do you actually know?", ["They opted into promotional email", "They engaged; contactability and marketing permission still need establishing", "They completed a purchase"], 1, "Engagement is not a purchase, verified identity, or marketing opt-in.") },
  { id: "instagram", name: "Instagram Reels & Shopping", bestFor: "Visual demonstrations and customers asking product-fit questions.",
    stages: ["Use permitted Stories/profile/signup paths. A DM keyword can initiate a service interaction, but does not automatically authorise ongoing promotion.",
      "Use supported product tags or an eligible website checkout; answer sizing and availability questions with a clear human sales route.",
      "Schedule Reels, useful Stories, truthful drops/restock notices, and disclosed creator collaborations.",
      "Provide permitted order confirmations, tracking, and a care/setup guide. Highlights can explain shipping and first use.",
      "Use saved replies for routine questions, escalate private or complex issues, and obtain permission before resharing buyer content."],
    connection: "Carry question, offer, consent scope, and order reference forward so a DM customer need not repeat their problem.",
    risk: "The source records Meta's 2025 native-checkout change. Verify current feature availability rather than promising an in-app checkout.", caseIds: ["benefit"],
    check: question("How should you present Instagram checkout in a launch plan?", ["Guaranteed native checkout everywhere", "No need to test it", "Verify the current region/product/account flow and test the actual checkout"], 2, "The guide's historical platform change is a warning to verify today's eligible flow.") },
  { id: "tiktok", name: "TikTok Shop / Live", bestFor: "Demonstrable, impulse-friendly offers with dependable fulfilment.",
    stages: ["Distinguish followers and live attendance from qualified enquiries and permitted opt-ins. Use only buyer-contact mechanisms allowed by the platform.",
      "Where eligible, test video/live product links and the actual checkout. Use accurate bundles and genuine availability rather than fabricated urgency.",
      "Combine short demonstrations, creator content, disclosed affiliates, and scheduled live teasers. Do not make live the only discovery bet.",
      "Confirm stock, tracking, shipping capacity, and permitted setup materials before promoting a drop.",
      "Respond within applicable service windows, own the returns process, and pass recurring complaints to product/content owners."],
    connection: "Keep permitted order and content references in one operational record; off-platform invitations must comply with seller rules and consent.",
    risk: "Source figures describe past sales shares, not a forecast for your product or permission to redirect marketplace buyers.", caseIds: ["pacsun", "crocs", "medicube"],
    check: question("A viral video exceeds your packing capacity. What is the responsible next step?", ["Promise every order will ship immediately", "Confirm stock/capacity and adjust the offer or ordering window", "Ignore support until the campaign ends"], 1, "An accurate delivery promise matters more than maximising unserviceable orders.") },
  { id: "twitch", name: "Twitch", bestFor: "Niche live communities that value long demonstrations and discussion.",
    stages: ["Invite voluntary newsletter or community signup through supported commands and profile paths; chat participation alone is not marketing permission.",
      "Use accurate stream offers and eligible external checkout paths, tagged with a campaign code to distinguish attributed orders.",
      "Maintain a predictable stream schedule, appropriate collaborations, and useful clips for other discovery channels.",
      "Demonstrate real first-use steps and provide an orderly guide or scheduled onboarding session.",
      "Train moderators, answer common questions publicly, and escalate private/account issues to a staffed support route."],
    connection: "Link Twitch and community identities only with a reliable verification process and appropriate permission; matching handles alone is insufficient.",
    risk: "The source found no verified brand-level Twitch sales result. Treat commercial fit as a bounded pilot.", caseIds: [],
    check: question("Two accounts share a handle. Can you automatically merge their customer records?", ["Yes", "Only when the handle is short", "No; verify identity and a lawful purpose first"], 2, "Handles can be reused, shared, or changed; an unverified merge can expose another person's history.") },
  { id: "live", name: "Live commerce", bestFor: "Real-time product questions that materially affect a buying decision.",
    stages: ["Use a scheduled-show registration with clear reminder permissions and an optional relevant sample.",
      "Demonstrate one coherent offer, answer questions, and pin supported purchase links. Test checkout and honest time limits.",
      "Publish teasers and reminders, then reuse accurate highlights and replays as always-on discovery content.",
      "Rehearse the run-of-show, stock, checkout, moderation, packing capacity, and human support fallback before going live.",
      "Provide permitted replay/setup follow-up, a live-order service route, and a review of questions and fulfilment outcomes."],
    connection: "Carry event ID, product, question, and permitted order context into follow-up. Use live questions to improve FAQs and scripts.",
    risk: "Live is a format spanning platforms, not an independent additive market total or a substitute for always-on content.", caseIds: ["whatnot", "crocs"],
    check: question("What belongs in a live-show readiness check?", ["Only the host's follower count", "Stock, checkout, run-of-show, moderation, fulfilment, and backup", "A guaranteed sales claim"], 1, "The event requires an operational system, not just audience attention.") },
  { id: "discord", name: "Discord", bestFor: "Moderated peer communities, early-access conversations, and first-use guidance.",
    stages: ["Invite voluntary participation through permitted paths, explain rules, and assign interest roles without assuming a marketing opt-in.",
      "Offer eligible member access or drops through a tested external purchase path; verify role/access delivery.",
      "Run useful announcements, polls, AMAs, and feedback activities with clear moderation and disclosure rules.",
      "Provide a start-here path, setup threads, office hours, and a visible first-success milestone.",
      "Support routine public questions, but move private, account, payment, or sensitive issues to a staffed private service route."],
    connection: "Community roles can represent verified journey status, but Discord is hosted infrastructure, not an independently owned contact database.",
    risk: "Do not post sensitive customer history in public channels or infer buyer status from an unverified handle.", caseIds: ["midjourney", "glossier"],
    check: question("Where should a member's billing dispute be handled?", ["A public Discord thread containing account details", "A verified private support route with a responsible owner", "A promotional announcement"], 1, "Public peer support is not appropriate for sensitive billing or identity information.") },
  { id: "membership", name: "Community & membership tools", bestFor: "Recurring value with a sustainable service and renewal promise.",
    stages: ["Use useful free previews, optional trials, and accurate invitations; distinguish free accounts from paying members.",
      "Describe tiers, billing periods, access, renewal, cancellation, and capacity. Test purchase and access lifecycle events.",
      "Offer truthful previews and disclosed referrals, with permission before featuring member stories.",
      "Provide a welcome sequence, perk access, introductions, and a first-win milestone within a realistic support capacity.",
      "Own billing/cancellation support, voluntary check-ins, and renewal feedback. Avoid treating activity alone as consent to market."],
    connection: "Use permitted activation and renewal data to identify support needs, with defined access and retention rules.",
    risk: "Membership growth does not show recurring value, unique users, margins, or sustainable moderation.", caseIds: ["patreon", "substack"],
    check: question("Which membership signal is most actionable?", ["Only total signup count", "Activation, renewal, cancellation reasons, and support workload", "A fabricated testimonial"], 1, "Recurring value and service burden are central to sustainability.") },
  { id: "inapp", name: "Social marketplaces & in-app shopping", bestFor: "Eligible catalog-driven products and high-intent browsing.",
    stages: ["Measure browsing, saves, and permitted alerts separately from contactable leads; respect marketplace buyer-data limitations.",
      "Keep product details and stock accurate; enable only currently supported checkout/catalog capabilities.",
      "Use truthful catalog imagery, useful seasonal collections, eligible ads, and permission-based retargeting where allowed.",
      "Check feed health, stock, order handling, and delivery deadlines with a named fulfilment owner.",
      "Handle returns, messages, and disputes within applicable rules; improve listings from recurring complaints."],
    connection: "Plan one authoritative product/inventory/policy source. Do not claim SocialDesk currently syncs external shops.",
    risk: "Listing visibility is not a buyer-contact export right, and platform availability varies by location and category.", caseIds: ["plouise"],
    check: question("What should remain consistent across shopping surfaces?", ["Different stock promises on every page", "Only logo size", "Product facts, inventory, delivery promises, and returns policy"], 2, "Conflicting operational promises create avoidable support and fulfilment problems.") },
  { id: "multistream", name: "Live events & multi-platform streams", bestFor: "A launch moment supported by a coherent year-round customer journey.",
    stages: ["Use a shared event registration with source tags and clearly scoped reminders.",
      "Present one hero offer with a tested inventory/checkout process and traceable platform-specific links.",
      "Coordinate a countdown, guests, reminders, and replay clips rather than independent conflicting campaigns.",
      "Rehearse moderators, run-of-show, backup stream, service route, and order capacity; integrations must actually exist before being promised.",
      "Provide permitted replay and setup follow-up, a named event support inbox, and review unresolved questions."],
    connection: "Use one event ID and record source/context at each supported handoff; a unified chat view is a capability to verify, not assume.",
    risk: "Do not oversell shared inventory or imply cross-platform automation merely because links use the same event name.", caseIds: ["crocs"],
    check: question("What is an event ID useful for?", ["Guaranteeing profit", "Joining permitted touches and source-tagged orders for one event", "Replacing customer consent"], 1, "A consistent event reference supports analysis; it does not confer permission or guarantee causation.") },
  { id: "creators", name: "Creator, influencer & affiliate ecosystems", bestFor: "Trusted demonstrations from relevant creators under clear commercial terms.",
    stages: ["Use creator-specific links/codes and permitted landing-page capture; followers do not automatically become your list.",
      "Define flat fees, approved commissions, attributable actions, refund/reversal treatment, and payment conditions.",
      "Brief factual claims, disclosure rules, prohibited statements, and usage rights. Never require fabricated reviews.",
      "Provide samples, permitted assets, FAQs, tracking references, a named contact, and an agreed payout schedule.",
      "Offer creator support, replacement/return handling, and a review of customer questions and campaign quality."],
    connection: "Creators and internal teams should use the same product facts and policies. Clicks and pending actions are not payable commission.",
    risk: "Borrowed attention cannot replace distribution depth; disclose material relationships near recommendations.", caseIds: ["ltk", "shopmy", "prime"],
    check: question("Which creator plan is responsible?", ["Purchase only follower count", "Require a fake positive review", "Agree claims, disclosure, rights, approval rules, and support"], 2, "Commercial content needs truthful claims, permission, clear compensation, and customer support.") },
  { id: "messaging", name: "Conversational & messaging commerce", bestFor: "Considered or personalised buying with contextual human assistance.",
    stages: ["Explain how a service enquiry will be used. Record identity and permission scope; an inbound message is not blanket promotional consent.",
      "Use supported qualification/catalog/payment paths and give warm or complex enquiries a named human sales route.",
      "Send only appropriately permitted messages under channel rules and applicable law; distinguish transactional updates from promotions.",
      "Keep confirmations, tracking, and setup context together where permitted, with a human fallback for exceptions.",
      "Handle routine questions, create a service case where supported, escalate unresolved issues, and honour opt-outs."],
    connection: "A thread can preserve context, but CRM synchronisation is a capability to implement and verify, not something this course performs.",
    risk: "Consent purpose, opt-outs, sensitive information, and human escalation must be explicit. Check relevant local rules such as CASL, not just a checkbox.", caseIds: ["movistar", "messenger", "confer"],
    check: question("A customer asks for delivery status. May you automatically send future promotions?", ["Yes, because they sent a message", "No; establish appropriate separate permission", "Yes, if a bot sends them"], 1, "Service communication and ongoing marketing can have different permission requirements.") },
  { id: "marketplace", name: "Digital marketplaces & B2B self-serve portals", bestFor: "High-intent discovery and routine business reorders with a rep route for complexity.",
    stages: ["Use eligible search, listings, reviews, and enquiry mechanisms; respect restrictions on buyer-data capture/export.",
      "Maintain accurate listings and stock. B2B can require account pricing, reorder lists, quotes, approvals, and agreed contracts.",
      "Coordinate marketplace promotion with useful owned-site content and only permitted review/email activity.",
      "Own delivery accuracy and returns; B2B also needs account roles, setup, verified integrations, training, and a first-success owner.",
      "Handle reviews and Q&A responsibly, run the required return process, and provide an account manager or support portal where promised."],
    connection: "Route recurring complaints to product/listing owners. Marketplace, self-serve, and rep-led paths are complementary—not automatic data-sharing rights.",
    risk: "Channel concentration, account permissions, marketplace policies, financing, and integration work need separate risk review.", caseIds: ["anker", "thrasio", "grainger", "faire"],
    check: question("A complex B2B account needs negotiated terms. What should a portal offer?", ["An ordinary impulse checkout only", "A clear rep/quote/approval route with context", "Unverified account access"], 1, "Complex commercial terms need a named decision path rather than an unsuitable generic checkout.") },
  { id: "retail", name: "Retail media & commerce media networks", bestFor: "Eligible offers aimed at shoppers near an actual buying decision.",
    stages: ["Use retailer-supported advertising and reporting; moving buyers to other channels is permitted only where policy and consent allow.",
      "Tie bids to stock, contribution assumptions, and a tested product page—not retailer advertising-market size.",
      "Coordinate keyword/audience campaigns with accurate off-platform product content and consistent promises.",
      "Check pricing, feed content, delivery capacity, and stock before spending; define when ads pause for unavailable items.",
      "Review returns, ratings, and service issues by retailer and improve the product/listing instead of amplifying unresolved problems."],
    connection: "Retailer reporting and your permitted first-party data can inform content and stock decisions, but attribution is not proof of incrementality.",
    risk: "ROAS is revenue divided by spend, not profit; retailer ad revenue is not a forecast for your own campaign.", caseIds: ["amazon", "walmart"],
    check: question("ROAS is 4×. What does that establish?", ["Four times profit", "All costs are covered", "Attributed revenue is four times ad spend; profit and causality still need evaluation"], 2, "ROAS omits delivery, fees, returns, overhead, and attribution uncertainty.") }
];
export type ModernLesson = { id: string; module: string; title: string; minutes: number; outcomes: string[]; concepts: { title: string; copy: string }[]; practice: string; rubric: string[]; quiz: TrainingQuestion[]; channel?: string };
const foundationLessons: ModernLesson[] = [
  { id: "model", module: "model", title: "One customer journey, five responsibilities", minutes: 15,
    outcomes: ["Map all five lifecycle responsibilities.", "Separate engagement, identity, and permission.", "Define an accountable handoff."],
    concepts: [
      { title: "Content + community + convenience", copy: "Modern selling combines useful discovery, trusted interaction, and a workable purchase path. The five stages are responsibility lanes, not a claim that marketing starts only after a sale. Marketing feeds discovery and retention; support informs the next product promise." },
      { title: "Make a lead genuinely contactable", copy: "A follow, comment, or community role is not automatically a consented marketing contact. Use permitted capture, explain purpose, record opt-outs, and link identities only through reliable verification. 'Owned' means an appropriately permissioned and portable relationship—not ownership of a person or control of a hosted platform." },
      { title: "Give the next owner context", copy: "Each handoff should carry the verified customer reference, source/content/event reference, question, permission scope, next action, and accountable owner. Use one consistent catalog and service promise, but only claim integrations that actually operate. Plan a backup for a platform change." }
    ],
    practice: "Map one fictional product across leads, sales, marketing, implementation, and post-sales support. Explain one permission boundary and one point where an owner must pass context.",
    rubric: ["Cover all five stages with a concrete action.", "Distinguish engagement from permitted contactability.", "State owner, next action, and fallback."],
    quiz: [
      question("Are the five lifecycle stages a strict timeline with marketing only after sales?", ["Yes", "No; they are connected responsibility lanes", "Only for B2B"], 1, "Marketing feeds multiple points of a journey and support creates feedback for earlier decisions."),
      question("What establishes a contactable marketing lead?", ["A public comment", "A matching handle", "Appropriate permission and a reliably verified contact relationship"], 2, "A public interaction alone does not establish identity or promotional permission."),
      question("What belongs in a handoff?", ["Source, verified reference, question, permission scope, owner, and next action", "Only a follower count", "An unexplained screenshot"], 0, "An operational handoff lets the next owner act without making the customer repeat context.")
    ] },
  { id: "market", module: "market", title: "Read market numbers without misleading your team", minutes: 15,
    outcomes: ["Distinguish forecasts, estimates, GMV, payouts, and revenue.", "Identify scope and source gaps.", "Write a defensible evidence question."],
    concepts: [
      { title: "Definitions come before a headline", copy: "The supplied guide uses US and global social-commerce figures, platform GMV, creator payouts, and advertising revenue. These have different geography, timing, populations, and accounting definitions. They are not additive rows in a single market total." },
      { title: "A source label is not verification", copy: "The evidence table below preserves the guide's figures and classifications as source-provided claims. A row called 'actual' has not thereby been audited by SocialDesk. Locate the original report or filing, confirm period and denominator, and inspect its methodology before external use." },
      { title: "Use uncertainty in the decision", copy: "The guide reports an 18% TikTok live-sales share for July 2025 and about two-thirds for pre-recorded creator video, with unclear comparability requiring source review. These are historical claims, not current probabilities for your offer. No reliable aggregate live-commerce total was supplied." }
    ],
    practice: "Critique the statement 'social commerce is a $1.5 trillion market'. Identify geography, definition, period, source strength, and two questions to resolve before quoting it externally.",
    rubric: ["Separate sales, GMV, payouts, and advertising.", "Name a period and geography.", "Flag estimates, forecasts, and missing primary support."],
    quiz: [
      question("May you add creator payouts, platform GMV, and ad revenue as one market total?", ["Yes", "Only if all use USD", "No; definitions and overlaps differ"], 2, "A shared currency does not make unlike accounting measures additive."),
      question("The source guide labels a figure actual. What should you do before citing it externally?", ["Find and verify the underlying definition and primary evidence", "Treat the label as an audit", "Remove the year"], 0, "SocialDesk's educational rendering is not independent verification."),
      question("What does the guide's 18% July 2025 live share mean for your forecast?", ["Your live show has an 18% success chance", "It is a historical source claim, not your product's forecast", "All live markets total 18%"], 1, "A historical platform share cannot be converted into an individual outcome or a global market total.")
    ] },
  { id: "segments", module: "segments", title: "B2C convenience, B2B account complexity", minutes: 15,
    outcomes: ["Adapt all five stages to buyer context.", "Separate routine reorders from negotiated deals.", "Define onboarding and service ownership."],
    concepts: [
      { title: "B2C makes fit and delivery easy", copy: "Visual discovery, relevant creator content, product questions, and eligible checkout can reduce friction. But impulse demand still requires truthful availability, tracking, first-use guidance, returns, and human support. A fast checkout does not excuse a weak delivery promise." },
      { title: "B2B needs permissioned account operations", copy: "Self-serve can suit repeat orders. Larger or unusual deals may require account pricing, quotes, approvals, contracts, a named rep, and account roles. Onboarding can include setup, training, and verified integrations. Never grant access by guessing an organisation from an email or handle." },
      { title: "Choose a hybrid handoff", copy: "The guide's Grainger and Fastenal references suggest different service paths, but incomplete source details limit external numerical claims. Design the handoff around decision complexity, authorised roles, and a first-success milestone—not a universal belief that every buyer prefers one channel." }
    ],
    practice: "Describe the same fictional offer for a consumer and a business account across all five stages. State the trigger for rep-led quotes/approvals and name a first-use owner.",
    rubric: ["Cover both buyer types across the lifecycle.", "Include B2B account roles and a rep path.", "Keep delivery and post-sales ownership explicit."],
    quiz: [
      question("What commonly distinguishes B2B self-serve from ordinary B2C checkout?", ["Only different colours", "Account pricing, roles, reorder lists, quotes, and approvals", "No support"], 1, "Business account operations can require authorised roles and negotiated terms."),
      question("Which B2B purchase is a candidate for self-serve?", ["An authorised routine reorder under agreed terms", "An unverified request for admin access", "A deal with unknown contract requirements"], 0, "Routine, authorised reorders can be simpler than complex negotiated buying."),
      question("Who owns first-use success?", ["Nobody after payment", "A platform logo", "A named fulfilment/onboarding role with a measurable milestone"], 2, "Implementation needs accountability after checkout.")
    ] },
  { id: "journey", module: "journey", title: "Join the journey without losing context or consent", minutes: 15,
    outcomes: ["Design three-channel handoffs.", "Verify identity and purpose before linking records.", "Close the support-to-content feedback loop."],
    concepts: [
      { title: "One verified record, not one guessed identity", copy: "Email, phone, handles, and community identities can belong to different people or shared accounts. Establish a reliable link and appropriate processing purpose. Carry only the minimum relevant context; do not export restricted marketplace data or publicise private support history." },
      { title: "Tag references and define readiness", copy: "Use channel, campaign, creator, content, and event references where supported. Specify the trigger that makes a lead sales-ready, the next owner, permission scope, and fallback. A tag is not permission, and an attributed touch is not proof that it caused the purchase." },
      { title: "Close the loop", copy: "A discovery clip can lead to registration, purchase, first-use guidance, community help, and a permitted repeat offer. Feed recurring questions and returns into truthful FAQs and product fixes. Keep one catalog/policy source and distinguish a manual workflow from an implemented integration." }
    ],
    practice: "Create a fictional three-channel journey with at least three handoffs. For each, state trigger, role, minimum context, permission scope, and human/operational fallback.",
    rubric: ["Use three distinct channels and a verified demo reference.", "Carry context and permission, not unnecessary personal data.", "Include support feedback and an accountable fallback."],
    quiz: [
      question("What is unsafe identity matching?", ["A verified customer-authorised link", "Merging two accounts solely because their handles match", "A documented minimal-purpose record"], 1, "Unverified matching can mix customers and expose private history."),
      question("Does a campaign code prove incremental revenue?", ["Yes", "Only during live events", "No; attribution and causal effect are different"], 2, "A tagged order supports attribution, not a controlled comparison of what would have happened otherwise."),
      question("What should recurring support complaints inform?", ["Product fixes, truthful content, and service decisions", "More identical ads without review", "Public posting of private customer details"], 0, "The closed loop improves the promise and delivery without exposing customers.")
    ] },
  { id: "cases", module: "cases", title: "Learn from reported wins, failures, and missing evidence", minutes: 15,
    outcomes: ["Extract a testable pattern from a case.", "Identify concentration and delivery risks.", "Avoid inferring causality from a headline."],
    concepts: [
      { title: "Patterns are hypotheses", copy: "The guide highlights content volume, relevant creators, launch events, easier onboarding, and community support. Reported revenue or GMV does not prove a single tactic caused a result. Success stories can omit costs, selection effects, returns, and unsuccessful campaigns." },
      { title: "Risk has several dimensions", copy: "Prime Hydration, Thrasio, and trade-rule cases are prompts to examine distribution depth, concentration, financing, and policy shocks. Historical bot failures prompt a human fallback. Do not claim a business failed for one reason unless the evidence actually supports that explanation." },
      { title: "Honesty is part of the case analysis", copy: "Several source claims are company- or platform-published; others lack direct supporting links or depend on anonymous reporting. Midjourney's supplied revenue figure is explicitly unverified. Post-sales outcomes are especially thinly documented. Record gaps instead of inventing confidence." }
    ],
    practice: "Choose one reported opportunity and one cautionary case. Identify a pattern, a source limitation, an alternative explanation, and a small test with a downside guardrail.",
    rubric: ["Separate the claim from the lesson.", "Name a missing source or confounding factor.", "Design a bounded test instead of promising the same result."],
    quiz: [
      question("A brand reports a high-GMV event. What remains unknown?", ["Nothing", "Profit, baseline, returns, costs, and causal impact", "Only its logo colour"], 1, "A sales-value headline omits operational and accounting details."),
      question("What can a bankruptcy case establish on its own?", ["Platform concentration caused everything", "All marketplaces are unsuitable", "An outcome requiring multi-factor investigation"], 2, "A reported outcome does not identify one exclusive cause."),
      question("How should the anonymous Midjourney revenue claim be used?", ["As an explicitly unverified discussion prompt, not an audited benchmark", "As guaranteed productivity", "As a primary filing"], 0, "The supplied guide explicitly marks the claim unverified.")
    ] },
  { id: "rollout", module: "rollout", title: "Measure the handoff and write a 90-day rollout", minutes: 15,
    outcomes: ["Choose meaningful measures at each stage.", "Assign phases and accountable owners.", "Set review and rollback conditions."],
    concepts: [
      { title: "Define each denominator", copy: "Track qualified lead capture, lead-to-first-purchase, conversion, order value, delivery, first use, response/resolution, returns, and repeat behaviour. Zero denominators mean a measure is unavailable, not zero performance. ROAS is attributed revenue/spend, not profit; lifetime value needs longitudinal assumptions and evidence." },
      { title: "Foundation → launch → improve", copy: "Days 1–30: choose two or three primary channels, design verified identity/consent records, tags, handoffs, and support. Days 31–60: publish consistently, rehearse one live/Q&A pilot, and onboard relevant creators or community where suitable. Days 61–90: inspect the weakest evidenced handoff, test a change, and expand only within capacity." },
      { title: "Assign owners and guardrails", copy: "Use channel, lead/sales, fulfilment/onboarding, support/community, and data owners. Set baseline, target, review point, and rollback for each phase. Align product claims, catalog, inventory, and returns. Do not treat views, CRM tags, or a self-study score as proof of business readiness." }
    ],
    practice: "Finish the three-phase 90-day brief. Assign fictional roles, actions, one stage metric with a baseline/target, review timing, rollback, support, consent, and shared-catalog rules.",
    rubric: ["Cover foundation, launch, and improvement.", "Define owner, metric, baseline/target, and rollback.", "Include delivery, support, consent, and truthful claims."],
    quiz: [
      question("Ad-attributed revenue is $400 and spend is $100. What is ROAS?", ["4× revenue/spend, not 4× profit", "4× guaranteed profit", "400% incremental growth"], 0, "ROAS does not include all costs or prove incremental impact."),
      question("No leads were observed. What is cost per lead?", ["$0", "Unavailable because the denominator is zero", "Guaranteed to improve"], 1, "An undefined ratio should not be silently displayed as zero."),
      question("What makes a 90-day phase operational?", ["A channel logo", "Only a sales target", "Actions, owner, measured baseline/target, review, and rollback"], 2, "An actionable phase connects responsibilities to observable outcomes and downside limits.")
    ] }
];
const channelLessons: ModernLesson[] = salesChannels.map(channel => ({
  id: channel.id, module: "channels", channel: channel.id, title: channel.name, minutes: 9,
  outcomes: [`Judge fit for ${channel.name}.`, "Map actions across all five lifecycle stages.", "Specify context, permission, and a failure fallback."],
  concepts: [
    { title: "Choose the job, not just the platform", copy: `${channel.bestFor} Use the five-stage playbook to connect discovery with delivery and support. Test product, geography, account eligibility, workload, and actual feature availability before committing. This is an educational design, not a connected store.` },
    { title: "Carry the customer context", copy: channel.connection },
    { title: "Check the constraint before launch", copy: `${channel.risk} Treat reported cases as evidence to inspect, not proof of a guaranteed outcome. A useful launch includes a named owner, a measurable first-use milestone, and a supported human service route.` }
  ],
  practice: `Build a fictional ${channel.name} plan: one action, accountable role, tool, and minimum handoff context for each lifecycle stage. Explain the permission boundary and a backup if a feature or channel rule changes.`,
  rubric: ["Cover all five stages, including delivery and support.", "Assign a role and a real capability to verify.", "State consent, source limits, and fallback."],
  quiz: [
    question(`Which purpose best matches ${channel.name}?`, [channel.bestFor, "Guaranteed sales for every product and region.", "A substitute for stock, support, and customer permission."], 0, "Channel fit depends on audience behaviour and the operating job—not a universal promise."),
    question(`Which action is implementation rather than discovery or promotion on ${channel.name}?`, [channel.stages[0], channel.stages[2], channel.stages[3]], 2, "Implementation is the delivery/onboarding work that gets a paying customer to first successful use."),
    channel.check
  ]
}));
export const modernLessons: ModernLesson[] = [foundationLessons[0], foundationLessons[1], ...channelLessons, ...foundationLessons.slice(2)];
type WorkshopField = { id: string; label: string; prompt: string; minimum: number; choices?: { value: string; label: string }[] };
type WorkshopDefinition = { id: string; title: string; minutes: number; instructions: string[]; discussion: string[]; fields: WorkshopField[] };
const field = (id: string, label: string, prompt: string, minimum = 40): WorkshopField => ({ id, label, prompt, minimum });
export const modernWorkshops: WorkshopDefinition[] = [
  { id: "model", title: "Map today's five-stage operating model", minutes: 15, instructions: ["Choose a fictional product and audience.", "Write one concrete action per stage, then identify a repeated-information handoff.", "Discuss who is responsible and which permissions are actually established."], discussion: ["Which stage has no clear owner?", "Where would the customer repeat information?"], fields: lifecycleStages.map(stage => field(stage.id, stage.title, `${stage.question} Include an action and fictional owner.`)) },
  { id: "market", title: "Challenge a market-size claim", minutes: 15, instructions: ["Choose a supplied evidence row below.", "Separate definition, geography, period, and evidence strength.", "Write two checks before external use; do not present the source date as independent verification."], discussion: ["Which rows overlap?", "Which 'actual' labels lack a primary source?"], fields: [field("claim", "Claim being evaluated", "Identify the source-provided statement and its period."), field("scope", "Scope and definition", "Explain geography, GMV/revenue/payout/spend, and denominator."), field("quality", "Evidence strength and missing support", "Identify forecast/estimate/company claim and what needs checking."), field("question-1", "First verification question", "Ask a concrete scope or methodology question."), field("question-2", "Second verification question", "Ask for the primary report, period, or filing.")] },
  { id: "channels", title: "Select two or three channels and map the lifecycle", minutes: 33, instructions: ["Choose two or three primary channels using audience fit, buying intent, capacity, permission, and measurability.", "Complete the five-stage action/role/tool/context map for each selected channel.", "Describe a backup and current feature/eligibility checks. Overlapping formats are not diversified automatically."], discussion: ["Which choice creates a new job for the team?", "Which two choices depend on the same platform?"], fields: [field("choice", "Why this shortlist fits", "Explain audience, intent, capacity, costs, and measurement.", 80), field("backup", "Concentration and fallback", "State a permitted backup if rules or availability change.", 80), field("eligibility", "Permission and feature checks", "List country/product/account rules and actual capabilities to verify.", 80)] },
  { id: "segments", title: "Adapt the offer to B2C and B2B", minutes: 15, instructions: ["Use the same fictional offer for a consumer and a business account.", "Cover all five responsibilities for each.", "Identify the quote/approval trigger and named first-use role."], discussion: ["Which reorder can be self-serve?", "What requires a rep and an authorised account role?"], fields: [field("b2c", "B2C lifecycle", "Describe discovery, purchase, promotion, delivery, and support.", 100), field("b2b", "B2B lifecycle", "Add account pricing, roles, approvals, setup, and renewals where relevant.", 100), field("rep", "Rep-led trigger and first-success owner", "Explain the complexity threshold and who receives context.", 80)] },
  { id: "journey", title: "Design a three-channel context handoff", minutes: 30, instructions: ["Use DEMO-CUSTOMER-001 only; do not enter real customer information.", "Create at least three ordered touches across three distinct channels.", "For each touch, state trigger, minimum context, role, permission, and fallback. Service permission is not promotional permission."], discussion: ["Where could identity be guessed incorrectly?", "Which support detail must stay private?"], fields: [field("identity", "Identity verification and minimum data", "Describe verification and processing purpose; no real identifiers.", 80), field("feedback", "Support-to-content feedback", "Explain how a recurring issue becomes a truthful FAQ or product fix.", 80), field("policies", "Catalog, consent, and access boundaries", "Name the consistent promise, opt-out path, and capability checks.", 80)] },
  { id: "cases", title: "Turn a reported case into a bounded experiment", minutes: 15, instructions: ["Choose one opportunity case and one cautionary case from the library.", "Separate reported claim, interpretation, and source limitation.", "Write one test with a baseline, alternative explanation, and downside guardrail."], discussion: ["Would the same tactic work for a different buyer?", "Which missing cost could change the conclusion?"], fields: [field("opportunity", "Opportunity case and transferable pattern", "Name the case; state the reported claim and a testable lesson.", 80), field("caution", "Cautionary case and risk", "Name the case without assuming one exclusive cause.", 80), field("source-gap", "Source limits and alternative explanation", "Identify evidence you would need before quoting the result.", 80), field("experiment", "Small test and guardrail", "State baseline, one change, review, and rollback.", 100)] },
  { id: "rollout", title: "Write the 90-day operating brief", minutes: 30, instructions: ["Complete all three phases using fictional role names.", "Define metric, baseline/target, review, and rollback for each phase.", "Check service, consent, and catalog promises, then complete the final knowledge check."], discussion: ["What will you not launch until capacity is ready?", "Which handoff will you improve before adding another channel?"], fields: [
    ...["foundation", "launch", "improve"].flatMap((phase, index) => [
      field(`${phase}-goal`, `Days ${index * 30 + 1}–${(index + 1) * 30}: goal`, index === 0 ? "Choose channels, identity/consent, tags, handoffs, and support." : index === 1 ? "Plan a cadence, one rehearsed event/pilot, and appropriate creator/community onboarding." : "Review evidence, fix a weak handoff, and expand within capacity."),
      field(`${phase}-actions`, "Actions and dependencies", "State concrete tasks, tools/capabilities to verify, and dependencies.", 80),
      field(`${phase}-owner`, "Accountable fictional role", "Use role names, not personal contact details.", 3),
      field(`${phase}-metric`, "Metric, baseline, and target", "Define the measurement window and denominator; state a baseline and target.", 60),
      field(`${phase}-review`, "Review point and rollback", "Specify when to review and a downside condition that stops/reverses the test.", 60)
    ]),
    field("support-policy", "Support and human escalation", "Name response/exception ownership, returns, first-use support, and escalation.", 80),
    field("consent-policy", "Permission, opt-out, and identity policy", "Separate service from promotion; verify identity and honour opt-outs.", 80),
    field("catalog-policy", "Shared catalog and truthful promises", "State stock, claims, delivery, returns, and source/eligibility checks.", 80)
  ] }
];
export const modernModules = [
  { id: "model", title: "The operating model" }, { id: "market", title: "Market context & evidence" },
  { id: "channels", title: "13 channel playbooks" }, { id: "segments", title: "B2C & B2B" },
  { id: "journey", title: "One customer experience" }, { id: "cases", title: "Reported wins & cautions" },
  { id: "rollout", title: "Measure & roll out" }
];
export const finalQuestions: TrainingQuestion[] = [
  question("Which set covers the five lifecycle responsibilities?", ["Leads, sales, marketing, implementation, post-sales support", "Views, likes, logos, colours, tags", "Advertising and checkout only"], 0, "The five responsibilities connect discovery with delivery, support, and repeat value."),
  question("Why can there be several incompatible social-commerce market totals?", ["They all measure identical transactions", "Definitions, geography, periods, and accounting measures differ", "The largest number is always right"], 1, "US/global scope and checkout/GMV/payout/spend definitions need checking before comparison."),
  question("How should the guide's historical 18% TikTok live share be treated?", ["As today's guaranteed conversion", "As a universal market total", "As a dated source claim needing scope verification"], 2, "A July 2025 platform share is not a present product forecast or independently verified figure."),
  question("What is a responsible contact-capture rule?", ["Seek permitted, voluntary contactability and record purpose/opt-outs", "Import every commenter into marketing", "Assume community membership permits SMS"], 0, "Permission, verified identity, and platform rules matter before promotional follow-up."),
  question("What do cautionary cases teach without proving a single cause?", ["All creators fail", "Investigate concentration, hype, policy, financing, and operations", "Copy the biggest reported launch"], 1, "Reported outcomes are prompts for multi-factor risk analysis, not causal proof."),
  question("What distinguishes a useful B2B portal?", ["An ordinary impulse checkout only", "No accountable onboarding", "Account pricing, reorder/quote/approval paths, roles, and a rep route"], 2, "B2B complexity can require authorised account operations and human commercial decisions."),
  question("What should marketing pass to a sales-ready lead's owner?", ["Verified demo reference, source/touches, question, readiness trigger, permission, and next action", "Only total reach", "A guessed matching handle"], 0, "Context and a named next action prevent repetition without conflating identity or consent."),
  question("Why keep a human handoff and monitor unresolved support?", ["To avoid recording outcomes", "Because automated task failure and complex/private cases need accountable resolution", "To guarantee every bot is wrong"], 1, "Historical bot examples do not measure today's accuracy; an explicit fallback protects actual task completion.")
];
export const metricDefinitions = [
  ["Leads", "Cost per lead", "Relevant acquisition spend / appropriately captured leads from the same paid scope."],
  ["Leads", "Owned-contact capture", "Permitted contact captures / eligible visitors; followers are not automatically contacts."],
  ["Leads", "Lead-to-first-purchase", "Captured leads with a first purchase / eligible captured leads, in a defined cohort/window."],
  ["Sales", "Purchase conversion", "Purchasing visitors / eligible visitors; define deduplication and the window."],
  ["Sales", "Average order value", "Gross order revenue / original paid orders; label refund/tax treatment."],
  ["Sales", "Revenue per live hour", "Attributed event revenue / staffed live hours; not profit."],
  ["Marketing", "Content-to-lead / reach-to-registration", "Appropriately captured outcomes / eligible content visitors or reach, with scope stated."],
  ["Marketing", "Creator ROI", "Incremental contribution after included creator costs / creator costs; attribution alone is insufficient."],
  ["Marketing", "ROAS", "Ad-attributed gross revenue / ad spend; excludes other costs and does not prove incrementality."],
  ["Implementation", "Time to ship / on-time delivery", "Elapsed handling time and on-time deliveries / delivered orders in a defined cohort."],
  ["Implementation", "First-use / onboarding completion", "Eligible customers reaching a defined success milestone / eligible customers."],
  ["Support", "First response / resolution time", "Measure responded/resolved cases separately and disclose unanswered/unresolved backlog."],
  ["Support", "Satisfaction / NPS", "Use a stated survey, eligible respondents, response rate, and time window; avoid treating self-selected replies as all customers."],
  ["Support", "Return / repeat-purchase rate", "Returned original orders or repeat buyers / the respective eligible order or buyer cohort."],
  ["Support", "Community retention", "Eligible cohort still active/renewed at a defined interval; account counts alone are insufficient."],
  ["Whole journey", "Lifetime value", "A longitudinal contribution model with retention, refund, cost, and horizon assumptions—not one order value."],
  ["Whole journey", "Cross-channel purchase / cost to serve", "Verified permitted cross-channel activity and attributable service cost, with identity/scope limitations."]
];
export const salesGlossary = [
  ["GMV", "Gross merchandise value. Usually gross transaction value before fees; cancellation/return treatment varies and must be checked."],
  ["Social commerce", "Buying and selling associated with social platforms; research definitions can include different off-platform discovery or checkout activity."],
  ["Live commerce", "A live-video selling format with real-time questions and supported purchase paths; it spans platforms."],
  ["Retail media", "Advertising offered by retailers or commerce networks; advertising revenue is not merchandise value."],
  ["Click-to-message ads", "Advertising that opens a service conversation; starting a conversation does not imply blanket promotional consent."],
  ["CRM", "A customer-record system with verified identity links, context, appropriate access, and permission records—not automatic platform integration."],
  ["UGC", "User-generated content. Obtain suitable rights/permission before reuse and disclose material relationships where applicable."],
  ["AOV", "Average order value: revenue divided by eligible orders, with gross/net/refund and period definitions stated."],
  ["Attribution", "Assigning an outcome to a tracked source under a stated model; it is not proof of causal or incremental effect."],
  ["Handoff", "An accountable transfer of a next action, verified reference, minimum relevant context, permission scope, and fallback."],
  ["ROAS", "Return on ad spend: attributed revenue / ad spend, not profit."],
  ["First success", "The defined customer milestone after delivery/onboarding that demonstrates a useful first outcome."]
];
