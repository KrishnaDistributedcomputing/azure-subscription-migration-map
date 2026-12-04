type GuideStep = { title: string; copy: string };
type FailurePattern = { symptom: string; diagnosis: string; response: string };
export type ModernLessonGuide = {
  example: { title: string; situation: string; decisions: [GuideStep, GuideStep, GuideStep]; debrief: string };
  runbook: [GuideStep, GuideStep, GuideStep, GuideStep, GuideStep];
  failures: [FailurePattern, FailurePattern, FailurePattern];
  application: { consumer: string; business: string };
  jobAid: string;
};

export const modernLessonGuides: Record<string, ModernLessonGuide> = {
  model: {
    example: {
      title: "A Saturday bake becomes an operating system",
      situation: "A fictional neighbourhood bakery receives questions after posting a sourdough clip. The baker is also answering messages, taking orders, and arranging pickup. The team wants fewer repeated questions, not merely more followers. Start with the promise the business can reliably fulfil.",
      decisions: [
        { title: "Define the conversion, not just the interaction", copy: "A comment asking about pickup is an enquiry. A permitted signup for the bake announcement is a contactable lead for that stated purpose. A confirmed paid order is a different event. Record these separately so the team does not report comments as customers." },
        { title: "Make the handoff actionable", copy: "The sales owner passes the product, agreed pickup window, verified demo reference, payment status, and unresolved question to fulfilment. Support receives that same limited context if collection is missed. Nobody needs to copy an entire private conversation into a public planning sheet." },
        { title: "Use support to improve the next promise", copy: "Repeated questions about storage become a care card and a clearer product page. Missed pickups prompt a review of reminder timing and collection instructions. Marketing changes the promise only after the operational owner confirms that the new wording is accurate." }
      ],
      debrief: "A strong model connects five responsibilities even when one person performs several roles. The useful output is a shared definition of each event and a named next owner. More tools will not repair an undefined pickup promise or a handoff that contains no next action."
    },
    runbook: [
      { title: "Start with one offer and one customer need", copy: "Write the buyer's desired result, eligibility, price basis, delivery window, first-use milestone, and support route. Keep the exercise fictional. Do not map an entire catalogue before the team agrees what a successful journey means." },
      { title: "Name observable stage events", copy: "Specify what counts as a permitted lead, qualified sales opportunity, original order, first successful use, and resolved issue. State the source and review window for each event. Avoid using a follower count as every stage's denominator." },
      { title: "Assign responsibility and backup", copy: "Name the role that acts, the role that approves exceptions, and the backup when that owner is unavailable. Ownership is an operational obligation, not permission to access every customer field or every social account." },
      { title: "Specify the minimum handoff packet", copy: "Carry a verified reference, source, requested product, permission scope, next action, deadline, and unresolved exception. List what must not travel, such as unnecessary personal details. Explain whether the packet moves manually or through a verified integration." },
      { title: "Review one broken transition", copy: "Choose a repeated-information point or missed promise, inspect actual evidence, and agree one small change. Record a review date and rollback condition. A weekly discussion should produce a decision, not simply a larger dashboard." }
    ],
    failures: [
      { symptom: "Lots of engagement, no usable lead list", diagnosis: "The team counted attention without defining voluntary capture or its permitted purpose.", response: "Separate engagement reporting from contactable leads and test a clear, supported signup path." },
      { symptom: "Customers repeat their question after paying", diagnosis: "The order moved to fulfilment without the unresolved question or agreed next action.", response: "Add the minimum context and receiving-owner acknowledgement to the handoff." },
      { symptom: "The same complaint keeps returning", diagnosis: "Support resolves individual tickets but nobody owns the underlying promise or product fix.", response: "Assign a product/content owner and check whether the change reduces recurrence." }
    ],
    application: { consumer: "Use a simple product-fit, checkout, delivery, care, and return path. Make the delivery promise easy to understand before the consumer commits.", business: "Add qualification, authorised account roles, approval or quote steps, first-use ownership, and a renewal review when the commercial relationship requires them." },
    jobAid: "DEMO reference | source/event | buyer question | permitted purpose | offer and promise | next action + deadline | acting role | receiving role | exception + fallback"
  },
  market: {
    example: {
      title: "Replace a giant market headline with a local decision",
      situation: "A fictional food-kit team is told to launch immediately because social commerce is a trillion-dollar market. Its actual decision is narrower: whether a specific audience will buy a deliverable kit through an eligible channel at a sustainable cost. A global headline cannot answer that question.",
      decisions: [
        { title: "Unpack what the figure measures", copy: "Ask whether the number includes marketplace resale, in-platform transactions, purchases influenced by social content, or advertising spend. Establish geography, year, currency, and accounting definition. Two USD figures may describe completely different populations and cannot automatically be compared." },
        { title: "Check the strength of the reference", copy: "Locate the primary methodology or filing, not only the article repeating the number. Distinguish an observed period from a forecast and a company statement from independent measurement. If the primary report is absent, leave the claim unresolved rather than inventing precision." },
        { title: "Turn uncertainty into a bounded test", copy: "The team interviews eligible buyers, tests a truthful product page, and checks fulfilment capacity before buying broad reach. It chooses a pilot question such as whether qualified visitors understand the offer and proceed to a valid order, with a predefined spending limit." }
      ],
      debrief: "Market context can justify investigating a channel, but it does not establish your addressable audience, conversion rate, profit, or legal eligibility. Keep an evidence ledger that records what is known, what is assumed, and what observation would change the launch decision."
    },
    runbook: [
      { title: "Write the decision first", copy: "State the specific audience, product, geography, channel, and operating constraint. This prevents a broad research figure from silently becoming a forecast for a small business with different capacity and buyer behaviour." },
      { title: "Classify the claim", copy: "Label each number as estimate, forecast, company-stated result, or observed measurement with a traceable method. Record the publication and measurement dates separately. The guide's use of 'actual' is not a SocialDesk audit." },
      { title: "Inspect definition and overlap", copy: "Identify GMV versus recognised revenue, gross versus net, geography, included transactions, cancellations, and returns. List overlaps with other rows. Do not sum creator payouts, platform sales, and ad revenue into one market." },
      { title: "Challenge transferability", copy: "Ask whether the audience, product category, account eligibility, and economics resemble your offer. Look for omitted costs and adverse examples. A large seller's campaign is not automatically a useful benchmark for a neighbourhood maker." },
      { title: "Record a verification and test plan", copy: "Assign a research owner, primary-source question, deadline, and decision consequence. Where evidence remains weak, use a limited pilot with a baseline and stop condition rather than presenting an unsupported numerical business case." }
    ],
    failures: [
      { symptom: "Different reports appear to contradict each other", diagnosis: "They may use different definitions, periods, geography, or treatment of transactions.", response: "Reconcile scope before choosing a preferred figure; retain unresolved differences." },
      { symptom: "A market total becomes a sales target", diagnosis: "No audience, capacity, conversion, or cost model connects the headline to the offer.", response: "Build a bottom-up test from eligible visitors and serviceable orders." },
      { symptom: "An impressive case has no accessible primary source", diagnosis: "The team is relying on a repeated claim rather than inspectable evidence.", response: "Label the gap and do not cite the result externally as verified." }
    ],
    application: { consumer: "Investigate product fit, delivery geography, buyer understanding, and permitted checkout. Category popularity cannot substitute for a credible delivery promise.", business: "Investigate account eligibility, procurement needs, contract scope, reorder behaviour, and rep-led exceptions. Broad digital-sales participation does not equal pure self-serve purchasing." },
    jobAid: "Decision | claim | definition + geography | measured period | publication date | primary reference | evidence class | missing support | testable assumption | owner + review"
  },
  youtube: {
    example: {
      title: "A cold-brew lesson leads to a useful first-use journey",
      situation: "A fictional maker sells a reusable cold-brew bottle with a preparation guide. Viewers often ask about cleaning, brew strength, and storage. The offer benefits from a short demonstration followed by a longer explanation, but the maker must verify the actual supported purchase and signup paths.",
      decisions: [
        { title: "Show one observable result", copy: "The Short demonstrates a specific preparation step, names the limitation, and gives one supported next action. The longer tutorial answers cleaning and usage questions. Avoid a vague lifestyle montage that hides what the buyer receives or makes unsubstantiated health claims." },
        { title: "Preserve the buyer's question", copy: "A voluntary guide request can record the content reference and the stated permission purpose. A product-fit enquiry goes to the sales owner. Anonymous views remain anonymous; the team does not assign a customer identity because someone watched several videos." },
        { title: "Reuse teaching after checkout", copy: "The order confirmation points to the correct setup sequence through an appropriate service channel. Support can reference a cleaning chapter and escalate a defective-item complaint privately. A recurring question becomes an improved tutorial, not a public exposure of an individual order." }
      ],
      debrief: "Evaluate whether viewers reach a usable next step and buyers achieve first use, not only whether a Short attracts attention. A content library earns its place when it reduces uncertainty before purchase and preventable confusion afterward. Tagged visits support attribution, not proof of causal sales lift."
    },
    runbook: [
      { title: "Choose a high-friction buyer question", copy: "Collect recurring product-fit or first-use questions without copying private identifiers. Pick one question that can be answered truthfully in a brief demonstration and expanded in a searchable companion explanation." },
      { title: "Script the demonstration and next step", copy: "Show the product in use, explain who it suits, state one constraint, and choose a single call to action. Verify supported profile, related-video, Shopping, or website paths for the actual account and region." },
      { title: "Test on a buyer's device", copy: "Check the full journey from the viewing surface to product details or voluntary capture. Do not assume a pasted description link is clickable. Confirm stock, delivery promises, accessibility, and the landing page's consent wording." },
      { title: "Build an ordered help library", copy: "Prepare unboxing, setup, care, and troubleshooting material before promoting the offer. Give each asset a content reference and version owner. Keep account, billing, and sensitive service conversations on a private human route." },
      { title: "Review useful progression", copy: "Compare qualified visits, permitted guide requests, original purchases, and first-use questions over a labelled window. Inspect drop-off and support burden. Improve one confusing step rather than adding several competing calls to action." }
    ],
    failures: [
      { symptom: "Many views but almost no qualified visits", diagnosis: "The topic attracts a broad audience or the next step is unsupported or unclear.", response: "Check the link path and match the demonstration to a specific buying question." },
      { symptom: "Buyers still ask how to begin", diagnosis: "Promotional clips exist, but the setup sequence is incomplete or hard to find.", response: "Provide an ordered first-use guide in the appropriate confirmation flow." },
      { symptom: "The team claims identified viewers", diagnosis: "Anonymous engagement has been mistaken for verified customer identity.", response: "Use voluntary, purpose-limited capture and leave anonymous viewing data separate." }
    ],
    application: { consumer: "Demonstrate product fit and care, then support eligible checkout and first use. Avoid making personal health or performance promises from a demonstration alone.", business: "Teach an equipment or workflow problem, then route qualified interest to a verified demo or quote request. Publish setup guidance for authorised users, not confidential account details." },
    jobAid: "Buyer question | Short reference | companion tutorial | supported next step | eligible audience | permission purpose | setup asset | service owner | review measure"
  },
  instagram: {
    example: {
      title: "A gift hamper moves from a Reel to a clear delivery promise",
      situation: "A fictional tea-and-cookie maker posts a Reel showing a gift hamper. Prospects ask about ingredients, gift notes, and delivery timing. The visual content is useful, but a customer cannot make a responsible choice unless product facts and ordering constraints are clear.",
      decisions: [
        { title: "Answer fit before requesting payment", copy: "The Reel shows the actual contents, while the product page explains ingredients, declared allergens, sizes, and delivery coverage. A message requesting details starts a service conversation; it is not automatically permission for a continuing promotional sequence." },
        { title: "Test the actual purchase surface", copy: "The team checks the currently eligible product-tag and website flow on its own account. It does not promise native checkout simply because an older tutorial showed it. Gift-note details and availability are confirmed before an order is accepted." },
        { title: "Keep the handoff consistent", copy: "The receiving owner gets the verified order reference, agreed delivery date, permitted gift-note instructions, and unresolved exception. Support uses those facts privately. Buyer photos are reshared only with appropriate permission and any material commercial relationship is disclosed." }
      ],
      debrief: "Visual appeal reduces uncertainty only when the rest of the journey carries the same promise. Review product-fit questions, valid orders, delivery exceptions, and recurring complaints together. A successful Reel that produces preventable fulfilment disputes is not a complete sales strategy."
    },
    runbook: [
      { title: "Choose a visual proof point", copy: "Show a real portion, packaging detail, process, or use case that helps the intended buyer decide. Keep the demonstration representative. Do not hide an important product limitation behind editing or an unsupported testimonial." },
      { title: "Create a consistent facts pack", copy: "Align the Reel caption, Stories, product listing, Highlights, and reply guidance on contents, availability, shipping, and returns. Assign a facts owner so a restock or policy change is corrected across the planned surfaces." },
      { title: "Route enquiries by intent", copy: "Separate routine questions, qualified buying interest, and private service issues. State what information is necessary and who responds. Use saved replies as a starting point, not as a substitute for understanding an exception." },
      { title: "Verify eligibility and disclosure", copy: "Test the account's actual product and checkout capabilities, region rules, and creator disclosures. Verify permission before using customer imagery. Do not describe a manual message-to-order workflow as an existing SocialDesk integration." },
      { title: "Measure the complete promise", copy: "Review qualified enquiries, purchase progression, delivery accuracy, and service recurrence using consistent windows. Investigate whether high-volume questions reveal missing product information before simply increasing publishing frequency or paid reach." }
    ],
    failures: [
      { symptom: "The same product question appears in every DM", diagnosis: "The offer's public facts are incomplete or difficult to find.", response: "Improve the listing and Highlights, then check whether repeated questions decline." },
      { symptom: "An advertised checkout path does not work", diagnosis: "The plan relies on historical or ineligible account capabilities.", response: "Test today's supported flow and provide a truthful alternative where allowed." },
      { symptom: "A delivery complaint becomes a public argument", diagnosis: "The team lacks a verified private escalation route and clear service ownership.", response: "Move the issue to appropriate private support without publishing customer details." }
    ],
    application: { consumer: "Use visual proof, clear product facts, a tested ordering path, and a delivery/care promise. Separate optional marketing from customer service.", business: "Show process and quality evidence, qualify order volumes and lead times, and route custom or negotiated orders to an authorised commercial owner." },
    jobAid: "Reel/Story reference | product facts version | supported checkout | enquiry intent | permission scope | agreed promise | receiving owner | private escalation"
  },
  tiktok: {
    example: {
      title: "A snack-bundle spike meets a packing constraint",
      situation: "A fictional snack maker prepares a demonstrable bundle for an eligible TikTok selling flow. A popular clip could create more orders than the packing team can handle. The objective is serviceable demand with honest expectations, not an uncontrolled order count.",
      decisions: [
        { title: "Demonstrate an accurate offer", copy: "Show what the bundle contains, its portion and packaging, and the applicable ordering window. Check the actual product-link and checkout journey. Avoid fabricated scarcity, unsupported claims, and a product description that differs from the package customers will receive." },
        { title: "Make capacity a release condition", copy: "The fulfilment owner confirms sellable stock, packing slots, collection or carrier arrangements, and exception coverage. If capacity is uncertain, reduce the release or change the promised window before promotion. The illustrative limit is a business decision, not a platform guarantee." },
        { title: "Use complaints as operating evidence", copy: "Support records the permitted order reference and issue category, then routes shortages or packaging problems to the product owner. Repeated questions improve the next demonstration. Seller contact rules still apply; an order is not unrestricted permission to redirect a buyer into promotions elsewhere." }
      ],
      debrief: "The guide's historical platform-format shares are context, not a demand forecast for this bundle. Compare original orders with fulfilment accuracy, returns, and support workload. Gross order value can rise while contribution or service quality falls; the team must inspect those outcomes separately."
    },
    runbook: [
      { title: "Check the offer's eligibility", copy: "Verify account, country, category, product, shipping, and seller requirements for the actual planned flow. Treat a lesson's example as a capability to investigate, not evidence that your account already has that capability." },
      { title: "Rehearse the full buyer path", copy: "Test video or live product access, accurate listing details, stock availability, checkout, confirmation, and the promised service route. Include a failed-payment or unavailable-item scenario so the team knows how to respond." },
      { title: "Prepare content and creator facts", copy: "Build short demonstrations around a specific buyer question. Give creators the same factual claims, delivery limits, disclosure expectations, and support information. Separate approved paid content from permission to reuse a creator's assets." },
      { title: "Limit the release to fulfilment capacity", copy: "Confirm stock and packing capacity with the receiving owner. Set a pause trigger for late orders, shortages, or an unexpected backlog. Increasing visibility is not responsible when the business cannot keep its existing promise." },
      { title: "Review orders and service together", copy: "Use a labelled campaign window and distinguish attributed orders from incremental demand. Inspect returns, on-time delivery, recurring issues, and costs. Improve one constraint before adding another offer, live event, or creator cohort." }
    ],
    failures: [
      { symptom: "Orders arrive faster than the team can pack", diagnosis: "Publishing and fulfilment plans were made independently.", response: "Pause or adjust the release, state truthful timing, and staff the exception route." },
      { symptom: "The campaign looks strong but repeat demand is weak", diagnosis: "The offer may attract one-time attention without adequate first-use value or service.", response: "Review buyer fit, returns, and first-use complaints before repeating the promotion." },
      { symptom: "Off-platform follow-up is assumed to be unrestricted", diagnosis: "Seller rules and permission purpose were omitted from the plan.", response: "Verify applicable restrictions and use only appropriately permitted contact paths." }
    ],
    application: { consumer: "Demonstrate a concrete benefit while accurately stating contents, availability, delivery, and returns. Keep impulse purchasing compatible with responsible fulfilment.", business: "Use brief demonstrations for discovery, then qualify specifications and buying authority through permitted routes. Do not force negotiated or regulated purchases into an unsuitable impulse checkout." },
    jobAid: "Offer + facts | eligibility check | video/event ID | tested checkout | sellable stock | packing capacity | pause trigger | seller contact rules | service owner"
  },
  twitch: {
    example: {
      title: "A niche stream tests product fit without inventing a success story",
      situation: "A fictional desk-accessory maker is invited to a small creator's live setup discussion. Viewers value detailed conversation rather than a fast sales pitch. No verified brand-level sales result was supplied for this channel, so the team treats the session as a limited learning pilot.",
      decisions: [
        { title: "Earn the demonstration's place", copy: "The host explains a relevant setup problem and shows how the accessory works, including limitations. The commercial relationship is clear. Questions guide the conversation; the session does not demand positive reviews or pretend sponsorship is independent advice." },
        { title: "Separate community participation from capture", copy: "A supported command or profile path may point to a useful guide or eligible store. Visitors choose whether to provide contact details for a stated purpose. The team does not infer identities, marketing permission, or buying authority from chat handles." },
        { title: "Prepare first-use and service coverage", copy: "A moderator can point buyers to setup instructions, while account, payment, or defective-item problems go to an appropriate private human route. A matching handle on another platform is not sufficient evidence to merge service histories." }
      ],
      debrief: "A useful pilot may reveal product questions, workload, and audience fit without producing a large sales total. Record what was learned and what remains unknown. A campaign code can identify attributed orders; it cannot show how many purchases would have happened without the stream."
    },
    runbook: [
      { title: "Choose a relevant community", copy: "Assess the audience's actual topic, participation norms, geography, and likely product questions. Discuss moderator expectations with the host. Audience size alone does not establish commercial fit or permission to access member information." },
      { title: "Agree a truthful commercial brief", copy: "Define the demonstration, disclosures, factual claims, compensation, asset rights, and prohibited statements. Plan how the host will describe limitations. Keep sponsorship terms separate from the customer's purchase and service promises." },
      { title: "Verify supported paths", copy: "Check commands, profile links, external checkout, and voluntary capture on the actual account and device. Give the audience a single useful next action. Do not assume every viewing surface exposes the same links." },
      { title: "Rehearse moderation and escalation", copy: "Prepare answers to routine product questions, setup guidance, and a private escalation route. Decide who handles harassment, misleading claims, or payment problems. Moderation authority does not confer access to confidential customer records." },
      { title: "Review a bounded pilot", copy: "Evaluate qualified visits, useful questions, attributable orders, and support effort within a defined window. Record a spending and workload limit. Continue only if the evidence and operational fit justify another session." }
    ],
    failures: [
      { symptom: "The audience treats the offer as an interruption", diagnosis: "The product or presentation does not fit the community's actual interests.", response: "Revisit the buyer problem and host expectations before buying another placement." },
      { symptom: "Chat questions become unmanageable", diagnosis: "No moderator ownership or escalation rules were rehearsed.", response: "Assign routine answers, moderation decisions, and a staffed private service route." },
      { symptom: "A community identity is linked to the wrong buyer", diagnosis: "The workflow trusted a matching handle instead of reliable verification.", response: "Stop the merge and require appropriate verification and processing purpose." }
    ],
    application: { consumer: "Use a considered demonstration and transparent recommendation, then provide clear setup and return guidance. Do not convert chat attendance into a promotional contact list.", business: "Use expert sessions to surface technical questions and route authorised buyers to a demo or quote. Keep contracts, account access, and implementation details outside public chat." },
    jobAid: "Community fit | host brief + disclosure | supported command/link | pilot limit | moderator | setup resource | verified identity rule | private fallback | review"
  },
  live: {
    example: {
      title: "A pantry-kit show answers the questions that block a purchase",
      situation: "A fictional pantry-kit business schedules a short live demonstration. Buyers want to understand the contents, preparation effort, and storage requirements. The team uses live interaction where it improves the decision, while keeping evergreen product information available for people who cannot attend.",
      decisions: [
        { title: "Build a question-led run-of-show", copy: "The host demonstrates one kit, addresses common fit questions, states limitations, and repeats a tested purchase path. A moderator groups repeated questions. Genuine ordering deadlines are explained without suggesting that fabricated urgency makes the offer more valuable." },
        { title: "Rehearse failure as well as success", copy: "Before launch, the team tests checkout, stock, sound, captions where supported, service routing, and a connection-loss plan. It agrees who pauses the offer if availability or delivery timing becomes inaccurate. A backup must be an actual workable route, not an untested diagram." },
        { title: "Close the loop after the broadcast", copy: "The replay and preparation instructions are shared through appropriately permitted channels. Order exceptions go to a named owner. Useful questions inform product facts and future content; private order details do not become public replay material." }
      ],
      debrief: "Live is a format, not an independent market that can be added to its host platform's sales. Review attendance and questions alongside qualified visits, valid orders, fulfilment, and service. A successful rehearsal includes a safe response to an interruption, not just an attractive presentation."
    },
    runbook: [
      { title: "Choose a decision live can improve", copy: "Identify a question that benefits from demonstration or real-time explanation. If the product facts are simple and the audience cannot attend, an evergreen tutorial may be a better first investment than a live show." },
      { title: "Prepare the offer and reminders", copy: "State contents, eligibility, availability, delivery, returns, and supported purchase links. Use clearly scoped registration and reminders. Attendance registration does not automatically authorise unrelated ongoing promotions." },
      { title: "Assign the production roles", copy: "Name host, moderator, stock/checkout watcher, fulfilment owner, and private service contact. Small teams may combine roles, but the responsibilities still need coverage. Agree who can stop a misleading or unserviceable offer." },
      { title: "Run an exception rehearsal", copy: "Test connection loss, an unavailable item, repeated questions, and a failed purchase path. Prepare the customer-facing wording and alternative route where permitted. Do not promise a backup integration that has not been implemented." },
      { title: "Review and reuse responsibly", copy: "Check order accuracy, delivery, returns, unanswered questions, and attributed traffic. Obtain necessary rights for replay clips and avoid exposing private participants. Choose one operational or explanatory improvement for the next event." }
    ],
    failures: [
      { symptom: "Attendance is high but buyers remain confused", diagnosis: "The show entertains without answering the product's actual fit questions.", response: "Rewrite the sequence around contents, use, limitations, and the next decision." },
      { symptom: "A pinned offer becomes unavailable", diagnosis: "Stock monitoring and authority to pause were not assigned.", response: "Pause the purchase prompt and state the verified alternative or updated availability." },
      { symptom: "Follow-up overwhelms support", diagnosis: "Replay, setup guidance, and exception ownership were not planned.", response: "Provide permitted instructions and route unresolved issues to a named service owner." }
    ],
    application: { consumer: "Demonstrate fit and first use, support a tested checkout, and keep delivery accurate. Let viewers decide without invented urgency or unsupported product claims.", business: "Run a technical Q&A with a clear qualification and authorised demo/quote path. Make implementation and contract exceptions visible instead of promising immediate generic checkout." },
    jobAid: "Event ID | buyer questions | run-of-show | offer facts | reminder scope | stock/checkout watcher | moderator | failure trigger | backup | service review"
  },
  discord: {
    example: {
      title: "A coffee community helps members reach first use",
      situation: "A fictional specialty-coffee business creates a moderated learning community for people experimenting with brewing. Its value is organised guidance and useful peer conversation, not unrestricted access to a database of members. Commerce remains a separate, tested path with clear responsibilities.",
      decisions: [
        { title: "Make joining understandable", copy: "A start-here area explains rules, optional interests, conduct, and the support boundary. New members can find a preparation guide without reading every channel. Joining or selecting an interest role is not automatically consent to off-platform promotional email." },
        { title: "Keep access and purchase distinct", copy: "Where an eligible paid-access or external purchase route is used, the team verifies purchase and role delivery through an appropriate process. It explains what the membership includes and how access problems are resolved. A server role is not proof of customer identity for unrelated records." },
        { title: "Moderate advice and private exceptions", copy: "Moderators organise recurring questions and correct misleading claims. Account, billing, and sensitive support issues go to verified private service. Useful patterns become a clearer guide without copying an individual's confidential history into community announcements." }
      ],
      debrief: "Community value should be visible in successful onboarding, useful participation, and manageable support, not just membership count. Discord is hosted infrastructure; portability, access, data handling, and platform dependency require deliberate review. Do not describe the community as an independently owned customer database."
    },
    runbook: [
      { title: "Define the community's useful job", copy: "Choose a specific learning or support outcome and explain who the community suits. State what it cannot provide. An unstructured server with many empty channels creates work without necessarily helping a customer." },
      { title: "Create the first-session path", copy: "Prepare rules, an introduction, interest choices, a first-use resource, and the next useful activity. Check that a new member can find help. Collect only information needed for the stated purpose." },
      { title: "Verify access and identity boundaries", copy: "Test any purchase-to-role process, access recovery, and cancellation handling that you promise. Link records only with appropriate verification and purpose. Do not grant account privileges because two handles appear identical." },
      { title: "Staff moderation and escalation", copy: "Define conduct rules, moderator permissions, human escalation, and sensitive-information handling. Prepare a response to misinformation or harassment. Clearly separate community moderation from access to private commerce and service records." },
      { title: "Review participation and dependency", copy: "Inspect first-use completion, unanswered questions, recurring confusion, and moderator workload. Review supported export and portability options without assuming unrestricted rights. Maintain a realistic fallback if the hosted community changes its rules." }
    ],
    failures: [
      { symptom: "Many members join but few find value", diagnosis: "The first-session path and recurring useful activity are unclear.", response: "Simplify onboarding and test whether members reach the intended first outcome." },
      { symptom: "Private support details appear in public channels", diagnosis: "The community lacks a clear service boundary or trained moderation.", response: "Remove unnecessary exposure through the appropriate process and route sensitive issues privately." },
      { symptom: "Access is inconsistent after purchase or cancellation", diagnosis: "Role delivery and recovery were assumed rather than verified.", response: "Test the actual entitlement process and give customers a named access-support route." }
    ],
    application: { consumer: "Organise product-use learning, peer discussion, and private service escalation. Keep optional promotional permission separate from community membership.", business: "Use moderated practitioner learning and implementation resources, with authorised account contacts and a contractual service route where required. Community roles must not replace business access controls." },
    jobAid: "Community purpose | start-here path | permitted interests | entitlement check | moderator scope | private escalation | first-use measure | platform dependency | fallback"
  },
  membership: {
    example: {
      title: "A meal-planning membership earns a reason to renew",
      situation: "A fictional creator offers recurring access to meal-planning templates and a monthly workshop. The membership is a digital learning service, not prepared-food delivery. The team must explain recurring value, billing cadence, access, cancellation, and support before asking someone to subscribe.",
      decisions: [
        { title: "Publish a concrete value calendar", copy: "The offer describes the materials, delivery cadence, workshop format, and limitations. A sample shows the level of detail. Avoid promising personalised dietary or medical advice when the service does not provide qualified individual assessment." },
        { title: "Make activation observable", copy: "A new member receives a clear start-here sequence and can reach the first template or workshop. The owner checks failed access and confusing instructions. Signup count alone does not show that members have used the service or found recurring value." },
        { title: "Treat cancellation as evidence", copy: "Support explains the actual cancellation path and applicable access/billing terms. The team reviews voluntary reasons and failed first use without obstructing departure. Renewal messaging must follow appropriate permissions and the real terms of the subscription." }
      ],
      debrief: "A recurring offer needs recurring delivery, not only a strong launch. Separate member revenue, platform costs, creator workload, cancellations, and support. A retained member is not automatically satisfied, and a cancelled member is not proof that the entire product is unsuitable."
    },
    runbook: [
      { title: "Specify the recurring promise", copy: "State what arrives, when it arrives, who it suits, and what is excluded. Define the billing cadence and access terms. Do not combine a digital membership with physical-product obligations without explaining the separate economics and service." },
      { title: "Show representative value", copy: "Use an original sample or clearly described introductory experience. Make the difference between a free resource and paid recurring access understandable. Testimonials and commercial recommendations require truthful representation and appropriate disclosures." },
      { title: "Design activation and recovery", copy: "Provide access instructions, the first useful resource, and a named support route. Test purchase, login or entitlement delivery, and an access failure. Choose a first-success event rather than assuming payment equals onboarding." },
      { title: "Deliver and support consistently", copy: "Assign content ownership, workshop coverage, moderation, billing support, and cancellation handling. Plan for missed delivery or owner absence. Keep product promises consistent across the landing page, messages, and member resources." },
      { title: "Review sustainable recurring value", copy: "Inspect activation, renewal, cancellation reasons, unanswered issues, and delivery effort in matching cohorts. Avoid inventing lifetime value from a short observation window. Improve the weakest evidenced step before adding more membership tiers." }
    ],
    failures: [
      { symptom: "Subscribers pay but never begin", diagnosis: "The first useful action is buried or access recovery is weak.", response: "Simplify activation and inspect where eligible members fail to reach first use." },
      { symptom: "Content quantity rises while cancellations persist", diagnosis: "The team is adding material without resolving fit, usability, or cadence problems.", response: "Review cancellation and support patterns before expanding the library." },
      { symptom: "Customers cannot understand cancellation", diagnosis: "Terms and the actual service route are inconsistent or unclear.", response: "Clarify the supported process and review billing exceptions with a responsible owner." }
    ],
    application: { consumer: "Make recurring benefits, access, cadence, limitations, and cancellation understandable. Support first use before asking for another purchase.", business: "Define seat or account authority, onboarding, delivery obligations, and renewal review. A team subscription may need different access and procurement arrangements from individual membership." },
    jobAid: "Recurring outcome | sample | cadence + billing terms | first-success event | access owner | recovery | cancellation route | renewal cohort | delivery workload"
  },
  inapp: {
    example: {
      title: "A storage-jar catalogue keeps every surface on the same promise",
      situation: "A fictional kitchenware seller lists refillable storage jars across eligible social shopping surfaces. A buyer sees an attractive collection but needs accurate dimensions, materials, stock, and delivery information. The catalogue is an operating asset, not merely a set of promotional pictures.",
      decisions: [
        { title: "Choose an authoritative facts source", copy: "The product owner maintains the SKU, dimensions, package contents, price basis, available stock, and return guidance. Planned feeds or manual updates must refer to those facts. A product change is corrected before paid or creator content amplifies the old version." },
        { title: "Treat feed and order failures separately", copy: "A rejected listing may be a content or eligibility problem; a delayed order may be a stock or fulfilment problem. Assign the appropriate owner rather than sending every issue to the person making images. Do not promise external synchronisation that has not been implemented." },
        { title: "Use complaints to improve product information", copy: "If buyers misunderstand the jar size, the team adds representative scale imagery and clearer dimensions. Returns follow the applicable process. Marketplace saves and browsing remain engagement signals unless a permitted, verified contact relationship has actually been established." }
      ],
      debrief: "A catalogue-driven experience succeeds when discovery, stock, checkout, delivery, and returns describe the same offer. Measure original orders and fulfilment outcomes in addition to listing visibility. A platform's buyer-data restrictions remain relevant even when the product is listed successfully."
    },
    runbook: [
      { title: "Create the product facts pack", copy: "Define SKU, variants, contents, dimensions, claims, price basis, stock, shipping, and returns. Use representative imagery and an owner/version reference. Resolve conflicting details before deciding which shopping surfaces to activate." },
      { title: "Check surface eligibility", copy: "Verify supported catalogue, product, checkout, and seller capabilities for the relevant account and geography. Record the current requirements and actual buyer path. A listing tool does not imply every channel supports the same checkout." },
      { title: "Test updates and exceptions", copy: "Rehearse a stock change, unavailable variant, rejected listing, and customer question. Explain whether updates are manual or automated. Confirm the owner who checks errors instead of assuming a planned feed runs correctly." },
      { title: "Coordinate promotion with capacity", copy: "Align seasonal collections, creator assets, and permitted ads with the current facts source. Pause promotion when availability or a delivery promise is inaccurate. A successful content schedule cannot compensate for a stale catalogue." },
      { title: "Close the product-information loop", copy: "Review listing issues, purchase drop-off, returns, and repeated fit questions. Improve the source facts and propagate verified changes. Keep buyer-data use within the relevant platform rules and permitted processing purpose." }
    ],
    failures: [
      { symptom: "Different surfaces show different availability", diagnosis: "The team lacks an authoritative stock source or verified update process.", response: "Reconcile stock and pause inconsistent offers until the actual process is dependable." },
      { symptom: "Returns cluster around a size misunderstanding", diagnosis: "Imagery or listing detail fails to communicate the real product.", response: "Improve dimensions and representative imagery rather than merely buying more traffic." },
      { symptom: "Saved products are reported as contactable leads", diagnosis: "Browsing signals have been confused with permitted customer capture.", response: "Keep engagement separate and verify any allowed contact relationship." }
    ],
    application: { consumer: "Prioritise understandable product fit, accurate variants, and delivery/return expectations. Make each surface reflect the same source facts.", business: "Add specifications, pack sizes, reorder identifiers, and authorised account terms where applicable. Do not replace approval or quotation needs with an ordinary catalogue checkout." },
    jobAid: "SKU + facts version | eligible surface | variant + stock | actual update method | feed-error owner | delivery promise | return reason | correction + verification"
  },
  multistream: {
    example: {
      title: "One gift launch avoids three conflicting promises",
      situation: "A fictional seasonal-gift business plans one launch event with audiences arriving from several platforms. The team has one inventory pool and one fulfilment operation. Reaching several surfaces does not create independent stock or automatically produce a unified customer record.",
      decisions: [
        { title: "Use one event and offer definition", copy: "The launch has a shared event reference, accurate gift contents, ordering window, and delivery promise. Supported source-tagged links distinguish entry points. A customer should not see incompatible prices or availability merely because they discover the event on a different platform." },
        { title: "Control inventory and moderation centrally", copy: "A stock/checkout owner monitors the actual available offer while moderators handle supported audience questions. The run-of-show specifies who pauses or corrects the message. A unified chat dashboard is used only if its capability and permissions have been verified." },
        { title: "Keep follow-up purpose limited", copy: "Registrants receive appropriately scoped reminders and replay or setup information where permitted. Order exceptions reach a named owner with event and order context. Shared campaign tags help analysis; they do not justify merging unverified identities or claiming incremental lift." }
      ],
      debrief: "The event is one coordinated operating job, not several independent sales systems. Evaluate source-tagged progression alongside stock accuracy, delivery, and support. Multi-platform publishing can increase coordination costs and concentration risk when every path depends on the same checkout or fulfilment bottleneck."
    },
    runbook: [
      { title: "Write the shared event brief", copy: "Define the audience, hero offer, schedule, product facts, support promise, and event ID. Establish one authoritative version. Confirm whether the event serves a consumer purchase, qualification, or a later rep-led decision." },
      { title: "Verify each supported entry point", copy: "Test the actual registration and purchase paths from each planned surface. Add distinguishable source references without promising cross-platform identity resolution. Check device behaviour, eligibility, and appropriate reminder permission." },
      { title: "Assign coordination roles", copy: "Name the event producer, host, moderators, stock watcher, fulfilment owner, and private service contact. Agree how corrections reach all surfaces. Combining roles is acceptable only if the responsibilities remain realistically covered." },
      { title: "Rehearse a shared failure", copy: "Simulate a stream interruption, stock shortage, conflicting offer message, and checkout failure. Test the backup and correction process. A planned integration or alternate stream is not a reliable fallback until the team verifies it." },
      { title: "Review the whole event window", copy: "Compare supported entry paths, attributable orders, duplicate records, fulfilment outcomes, and unresolved questions. Record coordination effort and dependencies. Expand only when the shared operation can keep its promise across the additional surfaces." }
    ],
    failures: [
      { symptom: "The same inventory is effectively sold several times", diagnosis: "Independent promotion paths are not aligned to a dependable stock process.", response: "Pause conflicting offers and verify one available-stock authority." },
      { symptom: "Customers receive different launch details", diagnosis: "Hosts and moderators use separate or outdated briefs.", response: "Publish a single facts version and rehearse a correction across supported surfaces." },
      { symptom: "Reports count the same buyer several times", diagnosis: "Source tags and identities were treated as interchangeable.", response: "Use appropriate verified references and distinguish events, visits, and unique buyers." }
    ],
    application: { consumer: "Keep offer facts and delivery consistent wherever a shopper arrives. Do not make channel-specific hype override a shared capacity limit.", business: "Use one event reference to route qualified interest to authorised follow-up. Separate webinar attendance from procurement authority and contractual agreement." },
    jobAid: "Event ID | offer version | supported entry paths | source tags | shared stock owner | moderator brief | pause/correction authority | verified backup | review window"
  },
  creators: {
    example: {
      title: "A tea-sampler collaboration uses a complete commercial brief",
      situation: "A fictional tea maker considers a creator who regularly demonstrates preparation methods. The team wants relevant product explanation rather than purchased praise. The collaboration needs truthful claims, clear compensation, disclosed relationships, asset rights, tracking rules, and service ownership.",
      decisions: [
        { title: "Brief product truth and creative boundaries", copy: "The maker supplies contents, preparation guidance, delivery limits, and prohibited unsupported claims. The creator can give an honest opinion within the agreement; the business does not require a fabricated positive review. Permission to publish sponsored content is not automatically permission to reuse every asset." },
        { title: "Define what earns payment", copy: "A flat fee and an approved commission are different obligations. The agreement specifies qualifying actions, attribution rules, refunds or reversals, approval, and payout timing. Clicks, pending orders, and unapproved actions are not automatically payable commissions." },
        { title: "Support the customer's actual experience", copy: "The same product facts and return guidance appear in creator content and the store. Buyers receive first-use guidance and a private support route. Recurring questions inform the next brief, while customer details remain limited to the appropriate service purpose." }
      ],
      debrief: "Judge fit through audience relevance, credible demonstrations, operating burden, and approved commercial outcomes. A large follower count or reported brand success is not a promise of profitable sales. Tagged orders support attribution; causal lift requires an appropriate comparison and stronger evidence."
    },
    runbook: [
      { title: "Choose relevance and credibility", copy: "Review the creator's topic, audience behaviour, geography, and suitability for the product. Inspect representative work and disclosure practice. Do not assume audience scale equals purchase intent or unrestricted access to follower data." },
      { title: "Write the commercial and claims brief", copy: "Define deliverables, factual claims, limitations, disclosures, compensation, approval, and prohibited statements. Agree content and reuse rights. Keep testimonials truthful and establish a named contact for product or policy questions." },
      { title: "Prepare supported tracking", copy: "Verify links or codes, qualifying actions, attribution windows, approval, refund/reversal rules, and payout conditions. Explain the limitations of each report. Do not convert every attributed click into an order or commission." },
      { title: "Deliver samples and customer support", copy: "Provide representative samples, permitted assets, FAQs, delivery information, and a customer-service route. Confirm capacity before publication. Make replacement or cancellation exceptions operational rather than leaving them to the creator's public comments." },
      { title: "Review quality before scaling", copy: "Inspect approved outcomes, customer fit, costs, returns, complaints, disclosure, and rights compliance. Record alternative explanations for apparent performance. Improve the brief or offer before expanding to more creators or promising an earnings forecast." }
    ],
    failures: [
      { symptom: "The creator promotes claims the business cannot substantiate", diagnosis: "The factual brief and approval process were incomplete.", response: "Correct the claim through an appropriate process and clarify future creative boundaries." },
      { symptom: "Commission reports do not match approved payments", diagnosis: "Pending actions, reversals, and qualifying rules were not distinguished.", response: "Reconcile approved outcomes under the agreed contract before calculating payout." },
      { symptom: "Traffic increases but returns and complaints rise", diagnosis: "The demonstration attracts poor-fit buyers or differs from the real product.", response: "Review the offer and explanation with support evidence before scaling." }
    ],
    application: { consumer: "Use relevant demonstrations, transparent recommendations, and a clear first-use and return promise. Avoid fabricated testimonials and undisclosed relationships.", business: "Use credible specialist explanation and qualified enquiries. Verify buying authority and route complex deals to a rep; an expert endorsement cannot replace procurement or implementation checks." },
    jobAid: "Creator fit | deliverables | factual claims + limits | disclosure | asset rights | fee/approved commission | tracking + reversal rules | service contact | quality review"
  },
  messaging: {
    example: {
      title: "An office tea enquiry becomes a qualified order without unsolicited promotion",
      situation: "A fictional office manager asks a tea business about delivery before an upcoming meeting. The message contains a buying question, but also a deadline and a potential procurement requirement. The team should understand the request before sending a generic checkout link or promotional sequence.",
      decisions: [
        { title: "Qualify with minimum necessary context", copy: "Ask about the required product, quantity, delivery area and timing, and any relevant approval needs. Use a verified demo reference in the exercise. Do not collect unrelated personal details or assume that the sender is authorised to place every company order." },
        { title: "Move the exception to the right owner", copy: "A routine eligible order may follow a supported purchase path. A custom quantity, invoice requirement, or uncertain delivery promise goes to a named commercial or fulfilment owner with context. A bot should acknowledge the exception and offer a human route rather than fabricate an answer." },
        { title: "Separate service from marketing", copy: "Confirmation and delivery assistance use the appropriate service purpose and channel rules. Future promotions require their own appropriate basis and opt-out handling. The original message does not grant blanket permission to add the office manager to a continuing campaign." }
      ],
      debrief: "Conversation improves conversion when it removes uncertainty and preserves context. It becomes a liability when automation invents availability, identity, or permission. Review unanswered and unresolved tickets as well as response averages; averages for handled cases can hide the people still waiting."
    },
    runbook: [
      { title: "Classify the conversation's job", copy: "Distinguish product-fit enquiry, qualified buying interest, order status, complaint, and optional promotional preference. Explain how the interaction will be used. Do not treat every inbound message as the same sales opportunity." },
      { title: "Ask only what the next decision needs", copy: "Collect the relevant offer, requested timing, eligibility, and approval context through an appropriate route. Verify identity before sharing private history. Avoid storing unnecessary sensitive information in a general sales note." },
      { title: "Define human escalation", copy: "State the questions automation or saved replies can answer reliably and the exceptions that need a person. Assign owner, handoff context, and expected next action. An uncertain answer must not become a confident fictional promise." },
      { title: "Verify supported service and purchase flows", copy: "Test qualification, catalogue, payment or booking, confirmation, and tracking capabilities that you actually promise. Check applicable channel and local rules. A thread that preserves context is not proof of a live CRM synchronisation." },
      { title: "Review permission and service quality", copy: "Inspect opt-outs, repeated contacts, unanswered cases, resolution, and recurring product questions. Separate service updates from promotions. Feed common issues into truthful content while keeping individual customer history private." }
    ],
    failures: [
      { symptom: "The bot confidently promises unavailable stock", diagnosis: "The response is not grounded in verified product and fulfilment facts.", response: "Stop the unsupported promise and provide a named human check." },
      { symptom: "Fast average response hides customers still waiting", diagnosis: "The measure includes only answered tickets without displaying backlog.", response: "Report unanswered and unresolved counts alongside the handled-case averages." },
      { symptom: "A service enquiry triggers unwanted promotions", diagnosis: "Permission purpose and opt-out handling were not separated.", response: "Review the applicable basis and stop inappropriate promotional follow-up." }
    ],
    application: { consumer: "Resolve fit, ordering, and delivery uncertainty with appropriate service context. Keep private history protected and optional promotions distinct.", business: "Qualify quantities, deadlines, account authority, invoice needs, and approvals. Route non-routine promises to a commercial owner instead of assuming a generic checkout is sufficient." },
    jobAid: "Verified demo reference | conversation intent | minimum context | permission purpose | qualified next action | owner + timing | supported tool | human fallback | opt-out"
  },
  marketplace: {
    example: {
      title: "A catering-supply reorder knows when to hand over to a rep",
      situation: "A fictional catering supplier serves both individual buyers and business accounts. A café wants to reorder a familiar item, while another asks for negotiated pricing and a new delivery arrangement. High-intent browsing is helpful, but the commercial decisions are not identical.",
      decisions: [
        { title: "Make the routine path dependable", copy: "The authorised café buyer can use accurate product identifiers and agreed terms where supported. Stock, delivery, and returns are visible. The team verifies the actual account and entitlement process rather than granting pricing or access because an email looks familiar." },
        { title: "Route complexity with context", copy: "The non-routine enquiry goes to a named quote or approval owner with specifications, quantity, requested timing, and unresolved terms. The business does not hide a negotiated deal behind an ordinary impulse checkout or promise an integration that is still only planned." },
        { title: "Keep platform obligations and concentration visible", copy: "Marketplace reviews, messages, buyer-data use, and returns follow applicable rules. Recurring complaints reach the listing or product owner. The team separately reviews dependence on one marketplace, one supplier, financing, and fulfilment capacity." }
      ],
      debrief: "Marketplace, self-serve, and rep-led routes can complement each other when they serve different decision complexity. A listing's visibility does not establish rights to export buyers or market to them elsewhere. Reported success or bankruptcy cases are prompts for multi-factor investigation, not universal verdicts."
    },
    runbook: [
      { title: "Choose the purchase job", copy: "Separate first-time discovery, an authorised routine reorder, and a negotiated or unusual deal. Define the required product information and terms. The correct path depends on complexity, not only whether the buyer is a business." },
      { title: "Maintain accurate listing facts", copy: "Align identifiers, specifications, variants, stock, delivery, and returns to an authoritative source. Check eligible promotion and review activity. Correct a repeated misunderstanding before increasing visibility for the same inaccurate listing." },
      { title: "Verify business-account authority", copy: "Test the supported roles, agreed pricing, approvals, reorder access, and account recovery that you promise. Do not infer authority from a matching handle or guessed organisation. Keep access decisions within the actual verified process." },
      { title: "Design quote and implementation handoffs", copy: "Assign an owner for custom terms, configuration, approvals, delivery exceptions, and first use. Carry only necessary context. State which integrations are implemented and which capabilities must be verified before committing." },
      { title: "Review dependency and service", copy: "Inspect marketplace concentration, operating costs, financing exposure, delivery, returns, and recurring questions. Maintain permitted alternatives without assuming off-platform buyer contact rights. Use evidence to choose a bounded improvement rather than copying a headline." }
    ],
    failures: [
      { symptom: "A routine buyer needs a rep for every reorder", diagnosis: "The supported self-serve path lacks accurate identifiers or agreed account terms.", response: "Fix the verified routine path while preserving an exception route." },
      { symptom: "A negotiated order is accepted with unresolved terms", diagnosis: "The checkout hides procurement or delivery complexity.", response: "Route the deal to the appropriate quote/approval owner before promising fulfilment." },
      { symptom: "One marketplace rule change threatens the whole business", diagnosis: "Channel dependence was treated as a marketing issue rather than operating risk.", response: "Review concentration, financing, fulfilment, and permitted alternatives separately." }
    ],
    application: { consumer: "Offer clear product facts, a supported checkout, reliable delivery, and the required return process. Respect marketplace contact and review restrictions.", business: "Support authorised routine reorders and named rep-led exceptions. Include pricing, approvals, implementation, and ongoing service only where the business can actually provide them." },
    jobAid: "Purchase job | SKU/specification | authorised account | agreed terms | quote/approval trigger | first-use owner | platform policy | dependency | support review"
  },
  retail: {
    example: {
      title: "A snack-box ad is judged against unit economics and availability",
      situation: "A fictional retailer-listed snack box sells for $20. The practice assumption is $12 of variable product and fulfilment cost and $3 of attributed advertising cost per order. These are teaching inputs, not a retailer fee schedule, and they omit taxes, refunds, overhead, and unentered fees.",
      decisions: [
        { title: "Calculate the limited contribution", copy: "Under those fictional assumptions, $20 minus $12 minus $3 leaves $5 before the omitted costs. That is not net profit. A high attributed ROAS can coexist with weak economics if product costs, retailer charges, returns, or promotional discounts consume the margin." },
        { title: "Tie spend to a serviceable offer", copy: "The stock owner confirms availability and accurate delivery before the campaign runs. Ads pause when the offer cannot be fulfilled or its facts become inaccurate. Spending on shoppers near a decision is wasteful when the product page or delivery promise fails them." },
        { title: "Question attribution before scaling", copy: "The team reviews the retailer's actual reporting definitions and permitted data use. It separates tagged or attributed revenue from causal incrementality. A retailer's advertising-market size is not evidence that this box will generate profitable incremental orders." }
      ],
      debrief: "Retail media is an advertising operating decision tied to a real product and retailer journey. Evaluate availability, listing quality, attributed economics, returns, and service together. Stronger causal claims need an appropriate comparison design, and individual shopper records cannot simply be moved elsewhere."
    },
    runbook: [
      { title: "Verify eligible access and reporting", copy: "Check the retailer's supported advertiser, product, campaign, and reporting capabilities. Document the actual definitions and permitted use. Do not assume all commerce media networks expose the same events or buyer data." },
      { title: "Build a complete cost hypothesis", copy: "State price, selected product/fulfilment costs, charges, discounts, returns, and advertising assumptions. Identify omissions explicitly. Use integer-cent inputs in the relevant worksheet rather than rounding away small costs." },
      { title: "Make the product page ready", copy: "Confirm factual content, representative imagery, available variants, stock, delivery, and returns. Assign an owner for feed or listing errors. Promotion should amplify a dependable offer, not an unresolved product-information problem." },
      { title: "Set spend and pause guardrails", copy: "Choose a limited budget, review window, and stop condition for unavailable items, inaccurate promises, or unacceptable economics. Ensure a named owner can act. Avoid interpreting an attributed ratio as guaranteed profit." },
      { title: "Review quality and causal limits", copy: "Inspect attributed orders, costs, returns, availability, ratings, and support patterns using matching windows. Ask what would have happened without the campaign before claiming incremental impact. Improve the product or listing when recurring issues persist." }
    ],
    failures: [
      { symptom: "ROAS rises but contribution disappoints", diagnosis: "The team omitted product costs, fees, discounts, or returns from the decision.", response: "Reconcile the actual economics and label remaining omissions." },
      { symptom: "Campaigns spend against unavailable items", diagnosis: "Advertising and stock ownership are not connected.", response: "Implement a verified pause/review process and correct the offer." },
      { symptom: "Retailer attribution is described as causal growth", diagnosis: "The report lacks an appropriate counterfactual comparison.", response: "State attribution limits and seek a suitable incrementality design before that claim." }
    ],
    application: { consumer: "Make the retailer product page and fulfilment promise trustworthy, then assess the attributed economics. Do not move shopper data beyond permitted rules.", business: "Check whether the retailer audience suits the product's procurement needs. High-intent advertising cannot replace specifications, quote processes, or implementation support for complex purchases." },
    jobAid: "Retailer + eligible offer | price/cost assumptions | omitted costs | reporting definition | stock owner | budget + pause trigger | returns/service | attribution limit"
  },
  segments: {
    example: {
      title: "One pastry kit, two different buying decisions",
      situation: "A fictional maker sells a pastry preparation kit. A household wants a weekend activity; a café wants repeat supplies under an agreed delivery arrangement. The product may be related, but quantity, buying authority, expectations, onboarding, and support can differ substantially.",
      decisions: [
        { title: "Keep the consumer path understandable", copy: "The household needs representative contents, preparation instructions, declared product limitations, delivery coverage, and a clear return or exception route. Product-fit questions should be answered before payment. A consumer should not have to understand account procurement to buy a simple kit." },
        { title: "Qualify the business relationship", copy: "The café may need pack specifications, quantity, ordering authority, invoicing, agreed pricing, delivery schedules, and approval. A routine authorised reorder can be simple, but a new arrangement belongs with the commercial owner until its terms and capacity are confirmed." },
        { title: "Define first success for each buyer", copy: "For the household, first success might be completing the preparation with the supplied guide. For the café, it might include authorised receiving, usable stock, and staff setup under the agreed scope. The owner and evidence for those milestones are not interchangeable." }
      ],
      debrief: "B2C and B2B are useful lenses, not rigid channel choices. Buying complexity, authority, service expectations, and repeat behaviour should determine the route. Avoid claiming that every business buyer needs a rep or that every consumer purchase is suitable for instant self-serve checkout."
    },
    runbook: [
      { title: "Describe the buyer's decision", copy: "State the desired outcome, quantity, timing, product knowledge, and consequence of a failed promise. Establish who can commit to the purchase. Do not infer authority or needs solely from an organisation name." },
      { title: "Separate facts from commercial terms", copy: "Keep product specifications truthful and consistent, then document buyer-specific price, delivery, approval, or contractual needs. A personalised quote must not contradict the product's actual contents, safety information, or fulfilment capacity." },
      { title: "Choose routine and exception routes", copy: "Identify what can be self-serve under verified terms and what needs a named commercial decision. Write the trigger for quote, approval, or configuration help. Make the receiving owner and next action visible." },
      { title: "Define implementation and service", copy: "Specify delivery, setup, access or staff guidance, first-success evidence, and support ownership for each context. Promise integrations or service levels only when verified. Payment does not remove the responsibility to help the buyer begin." },
      { title: "Review each cohort separately", copy: "Compare suitable stage measures within the relevant consumer or business group. Do not pool different ordering cycles, contract scopes, or onboarding populations into a misleading average. Inspect the actual exceptions before redesigning the journey." }
    ],
    failures: [
      { symptom: "Every business order is forced into generic checkout", diagnosis: "The process ignores authority, negotiated terms, or implementation needs.", response: "Add a clear qualified quote/approval handoff for the non-routine decision." },
      { symptom: "Simple reorders consume unnecessary rep time", diagnosis: "An authorised routine path has not been separated from complex deals.", response: "Verify agreed terms and improve the supported reorder experience." },
      { symptom: "The same onboarding measure is used for everyone", diagnosis: "Different first-success milestones and eligible populations were combined.", response: "Define the outcome and denominator separately for each buying context." }
    ],
    application: { consumer: "Make fit, price basis, delivery, first use, and service understandable with proportionate steps. Escalate genuine exceptions rather than adding unnecessary friction.", business: "Verify authority, terms, approvals, first-use ownership, and repeat or renewal obligations. Keep a self-serve routine path where it is supported and appropriate." },
    jobAid: "Buyer context | decision complexity | authorised purchaser | facts + terms | routine route | rep trigger | first-success event | service owner | cohort definition"
  },
  journey: {
    example: {
      title: "A tea buyer moves from video to conversation to community",
      situation: "DEMO-CUSTOMER-001 is a fictional learner reference, not a real person. The synthetic journey starts with a preparation video, continues through a permitted product-fit conversation, and ends with first-use community guidance. Each transition needs a reason, limited context, and a supported fallback.",
      decisions: [
        { title: "Carry the question, not the entire history", copy: "The qualified handoff records the content reference, requested product, relevant question, stated permission, and next owner. It does not copy all messages or guess identity from a reused handle. Verification must be appropriate before private order or account details are disclosed." },
        { title: "Trigger a next action only when ready", copy: "An unresolved delivery requirement goes to fulfilment before an order promise is confirmed. A verified purchase can trigger appropriate setup guidance through the supported service path. Neither a video view nor a community role establishes every later permission." },
        { title: "Let support improve future content", copy: "If synthetic buyers repeatedly misunderstand preparation, the content owner updates the guide after checking product facts. Individual service details stay private. A later promotional invitation requires an appropriate basis separate from the original service conversation." }
      ],
      debrief: "A joined journey is not permission to centralise every field. Good handoffs minimise repeated effort while respecting verification, access, purpose, and platform rules. Event tags show which touches were recorded; they do not prove that an automated integration exists or that the sequence caused a purchase."
    },
    runbook: [
      { title: "Define three distinct channel touches", copy: "Choose the discovery, decision, and first-use or service jobs. Specify why each channel adds value. Overlapping formats on the same host do not automatically diversify dependency or provide a lawful identity connection." },
      { title: "Set readiness and receiving ownership", copy: "Write the observable trigger for each handoff and the role that accepts it. An owner should know the next action and exception, not only a tag. State what happens if the receiving role is unavailable." },
      { title: "Limit and verify context", copy: "Use a synthetic reference, purpose, product, relevant question, and necessary status. Verify identity before linking private history. Avoid putting real identifiers, account details, or confidential service information into this unencrypted training worksheet." },
      { title: "Specify permission and supported tools", copy: "Separate service, marketing-permitted, opted-out, and unknown scope. Promotional touches require appropriate permission. State whether context moves manually or through a verified capability, and check platform rules before assuming cross-channel transfer rights." },
      { title: "Review the return loop", copy: "Inspect repeated questions, unresolved exceptions, and first-use failures. Route patterns to product, content, and service owners without publishing private details. Check whether one changed handoff improves the intended outcome over a matching review window." }
    ],
    failures: [
      { symptom: "The customer repeats context on every channel", diagnosis: "Triggers and minimum handoff packets were not agreed.", response: "Define receiving-owner acknowledgement and the necessary question/status packet." },
      { symptom: "Two people share one customer record", diagnosis: "The process matched handles or guessed identity without verification.", response: "Stop disclosure, investigate the linkage, and use an appropriate verified process." },
      { symptom: "Opted-out customers enter a promotional step", diagnosis: "Permission state is not enforced at the next handoff.", response: "Block the inappropriate promotion and review how scope is carried forward." }
    ],
    application: { consumer: "Connect product questions, verified orders, setup, and private support with minimal context. Keep optional repeat marketing appropriately scoped.", business: "Carry qualification, authorised account context, agreed terms, implementation status, and service ownership. Limit access to the information the next role actually needs." },
    jobAid: "DEMO-CUSTOMER-001 | touch/channel | readiness trigger | verified purpose | minimum context | permission scope | receiving role | supported transfer | fallback | feedback owner"
  },
  cases: {
    example: {
      title: "A launch headline becomes an experiment, not a promise",
      situation: "A fictional team reads a reported high-GMV live event and a reported marketplace-business failure in the supplied library. It wants to borrow useful patterns without claiming that one tactic caused success or one platform caused failure. The evidence and the proposed experiment need separate records.",
      decisions: [
        { title: "Split observation from explanation", copy: "The reported event value is a source claim with a defined period and limitations. The idea that product demonstrations reduced uncertainty is a learning hypothesis. Profit, returns, creator compensation, baseline demand, and delivery quality may be absent from the public report." },
        { title: "Investigate a caution from several angles", copy: "A bankruptcy or distribution decline prompts questions about financing, concentration, product fit, operating costs, policy changes, and management decisions. The team does not announce a single exclusive cause without adequate evidence or conclude that all marketplace selling is unsuitable." },
        { title: "Design a small, interpretable change", copy: "The synthetic pilot changes one explanatory part of a product demonstration while keeping the offer and delivery promise stable where practical. It sets a spending and fulfilment limit, records a baseline, and states an alternative explanation such as seasonal demand." }
      ],
      debrief: "The responsible transfer is a testable operating idea, not a copied revenue target. A positive attributed result still leaves causal and accounting questions. A weak or missing primary source belongs in the case record; anonymous or vendor-published claims should not acquire false certainty in training."
    },
    runbook: [
      { title: "Capture the reported claim accurately", copy: "Record the source, period, geography, accounting measure, and exact scope supplied. Distinguish company-stated, vendor-published, independently measured, and unverified reporting. Do not convert a case library entry into a SocialDesk customer result." },
      { title: "Identify what the story omits", copy: "Look for costs, refunds, failed campaigns, baseline demand, selection effects, and service outcomes. State what evidence would resolve the missing point. An attractive headline may be informative without being a complete business case." },
      { title: "Extract a transferable mechanism", copy: "Name the behaviour or operational change that could matter for your audience, such as clearer fit explanation or more dependable onboarding. Explain why it might work and when it might fail. Keep the mechanism distinct from the reported sales total." },
      { title: "Choose a bounded test and counter-explanation", copy: "Define one change, a comparable observation window or suitable comparison, a baseline, and a guardrail. Record plausible confounders. A source tag is not a substitute for a causal design when claiming incremental impact." },
      { title: "Decide without overstating certainty", copy: "Review outcomes, service, costs, and evidence quality. Continue, revise, or stop according to the agreed rule. Explain what remains uncertain and what larger commitment would require; do not repeat a public success claim as a guaranteed forecast." }
    ],
    failures: [
      { symptom: "A case's revenue becomes the team's launch target", diagnosis: "Audience, offer, cost, timing, and operating context were ignored.", response: "Translate the case into a mechanism and a limited local test." },
      { symptom: "A failure is blamed on one channel", diagnosis: "A multi-factor outcome has been given an unsupported single-cause explanation.", response: "Review financing, concentration, fit, policy, and operational evidence separately." },
      { symptom: "The pilot cannot explain its result", diagnosis: "Several changes happened together without a baseline or alternative explanation.", response: "Narrow the test and record the comparison and limitations before repeating it." }
    ],
    application: { consumer: "Transfer questions about product fit, demonstration clarity, delivery, returns, and repeat value. Do not transplant a large brand's demand or margin assumptions.", business: "Transfer qualification, authorised buying, onboarding, account service, and concentration lessons. Public digital-sales shares do not prove that your buyers will adopt the same procurement path." },
    jobAid: "Reported claim | primary support + gap | mechanism hypothesis | missing costs/outcomes | alternative explanation | one change | baseline/comparison | guardrail | decision"
  },
  rollout: {
    example: {
      title: "A microbakery improves one handoff before adding another channel",
      situation: "A fictional microbakery chooses two primary discovery paths and one supported ordering process. Its first 90 days are an operating plan, not a guaranteed growth forecast. The team wants qualified demand, reliable pickup, usable care guidance, and a manageable service queue.",
      decisions: [
        { title: "Make foundation a readiness gate", copy: "The first phase aligns product facts, capacity, voluntary capture purpose, source tags, receiving owners, and support. The team rehearses a missed pickup and an unavailable item. It does not declare launch readiness merely because profiles and tracking labels exist." },
        { title: "Launch within a reversible limit", copy: "The second phase publishes a repeatable content pattern and tests one suitable Q&A or creator activity. A predefined capacity and spending guardrail controls exposure. The review includes delivery and unresolved questions, not only original order value or views." },
        { title: "Improve the weakest evidenced step", copy: "The final phase inspects whether buyers fail at understanding, ordering, pickup, or first use. The team changes one relevant step and reviews matching outcomes. Another channel is considered only after the existing promise and service capacity are dependable." }
      ],
      debrief: "A target is a decision aid when it has a definition, baseline, owner, date, and consequence. The supplied metric lab illustrates matching denominators and service backlog; it does not estimate lifetime value or causal growth. A self-study score is separate from operational launch readiness."
    },
    runbook: [
      { title: "Write a foundation deliverable", copy: "For days 1–30, specify offer facts, primary channels, verified purpose, supported tooling, handoff ownership, and service coverage. Name dependencies and evidence of readiness. Keep a blocked capability visible instead of assuming it will work." },
      { title: "Define the launch experiment", copy: "For days 31–60, state a content cadence and one suitable pilot, with a serviceable offer and responsible role. Set a budget or capacity limit and a truthful customer promise. Rehearse the exception before promoting the offer." },
      { title: "Set interpretable measures", copy: "Choose a matching cohort, window, numerator, denominator, baseline, and target. Distinguish original orders, returned orders, delivered orders, and first-use customers. Display unavailable ratios and unanswered/unresolved service cases rather than hiding them." },
      { title: "Plan improvement and rollback", copy: "For days 61–90, identify the weakest evidenced transition and one change to test. Explain how the owner will review and reverse it if service or economics deteriorate. Expansion is a considered decision, not the default final phase." },
      { title: "Hold a cross-role operating review", copy: "Bring channel, sales, fulfilment, support, and data responsibilities together. Review promise accuracy, permission, capacity, costs, and recurring issues. Assign the next action and date; a dashboard without an accountable decision is not a rollout plan." }
    ],
    failures: [
      { symptom: "The 90-day plan is a list of channels and logos", diagnosis: "No deliverables, dependencies, owners, or readiness evidence have been defined.", response: "Write phase-level actions and the actual operational gates." },
      { symptom: "A metric target has no meaningful denominator", diagnosis: "The team cannot distinguish populations, windows, or event definitions.", response: "Specify the eligible cohort and unavailable-data treatment before setting a target." },
      { symptom: "The team expands while exceptions accumulate", diagnosis: "Growth activity is detached from fulfilment and support guardrails.", response: "Pause expansion and improve the weakest evidenced handoff first." }
    ],
    application: { consumer: "Connect discovery, product understanding, serviceable orders, delivery, care, and repeat value. Use targets that do not reward misleading promises or unmanageable demand.", business: "Include qualification, authorised procurement, contractual dependencies, implementation, and account-service review. Make non-routine commercial approvals explicit in each relevant phase." },
    jobAid: "Phase/dates | outcome | actions + dependencies | fictional owner | eligible cohort | baseline + target | capacity/spend guardrail | review date | rollback | next decision"
  }
};
