import { z } from "zod";
import { platformPlaybooks, playbookCategories, type PlaybookGoal } from "./platform-playbooks";

export type TrainingQuestion = { prompt: string; options: [string, string, string]; answer: number; explanation: string };
export type TrainingLesson = {
  id: string; title: string; track: "Operations" | "Business models" | "Final project"; minutes: number;
  outcomes: string[]; concepts: { title: string; copy: string }[];
  example: string; practice: string; rubric: string[]; quiz: TrainingQuestion[]; goal?: PlaybookGoal;
};
const q = (prompt: string, options: TrainingQuestion["options"], answer: number, explanation: string): TrainingQuestion => ({ prompt, options, answer, explanation });
const operations: TrainingLesson[] = [
  {
    id: "demand", title: "Forecast demand, not just yesterday's sales", track: "Operations", minutes: 12,
    outcomes: ["Separate sales from unmet demand.", "Calculate a review threshold using lead time.", "Explain the trade-off between shortages and spoilage."],
    concepts: [
      { title: "The supplied case", copy: "In the supplied tea-shop account, limited bun butter blueberry jam stock could not meet an unexpected bulk order. This is an observation from the account, not an independently verified study or proof that more stock always improves profit." },
      { title: "Demand has a missing part", copy: "Sales record what you served. Customers who could not buy are also evidence of demand. Record the product, time, unmet quantity, and whether a bulk order was exceptional. A single busy week is a starting hypothesis, not a dependable forecast." },
      { title: "Make replenishment deliberate", copy: "A simple review threshold is average daily demand multiplied by supplier lead time, plus a chosen safety-stock allowance. Inventory position is counted stock plus confirmed inbound stock minus reservations. Crossing the threshold calls for review; it does not determine an automatic purchase quantity. Check cash, shelf life, space, and supplier constraints." }
    ],
    example: "Fictional example: 20 daily sales plus 5 missed units, a two-day lead time, and 10 safety units give a 60-unit review threshold. A bulk order needs its own confirmation rather than a promise based on this average.",
    practice: "Use the seven-day stock worksheet below. Identify one shortage risk, distinguish served and unmet demand, then propose one reorder change. Explain why you would not simply buy as much stock as possible.",
    rubric: ["Name a stockout or bulk-order signal.", "Use lead time and inventory position in the decision.", "Include a spoilage or cash constraint."],
    quiz: [
      q("You sell 20 buns and record 5 customers unable to buy one. What demand signal did you observe?", ["20 units", "25 units", "Guaranteed demand of 25 tomorrow"], 1, "Observed demand includes the 20 served units and 5 unmet units. It is not a guarantee about tomorrow."),
      q("Daily demand is 25, lead time is 2 days, and safety stock is 10. What is the review threshold?", ["35", "50", "60"], 2, "25 × 2 + 10 = 60 units. A review threshold is not an order-up-to quantity."),
      q("What should happen after an unusual bulk order?", ["Review the event separately and confirm capacity", "Assume every future day will be identical", "Ignore it because normal orders are smaller"], 0, "Separate unusual demand from normal patterns and check capacity before committing.")
    ]
  },
  {
    id: "resources", title: "Plan people, equipment, and suppliers together", track: "Operations", minutes: 12,
    outcomes: ["Create a responsibility map.", "Prepare a supplier follow-up checklist.", "Plan a workable staffing backup."],
    concepts: [
      { title: "A constraint beyond ingredients", copy: "The supplied account describes higher tea-shop staff turnover than in an established biryani business, plus delayed fans and ventilation installation. It illustrates why stock availability alone cannot ensure consistent service. It does not establish the cause of turnover." },
      { title: "Make routines transferable", copy: "List purchasing, preparation, stock checks, order handling, packing, and handover tasks. Assign an owner and a backup. Train with a documented routine and a supervised practice run. Check actual workload instead of promising service based only on headcount." },
      { title: "Close the supplier loop", copy: "Confirm equipment specifications, total cost, delivery and installation arrangements, dependencies, and a named follow-up owner. Agree how delays are escalated. Use qualified providers and applicable local requirements for installation work; this course is not technical or food-safety certification." }
    ],
    example: "Fictional pop-up: one person records deliveries, a trained backup covers receiving, and the purchasing owner confirms installation milestones before opening-day commitments are made.",
    practice: "Write a three-task responsibility map with an owner and backup for each task. Add one equipment or supplier milestone, its budget assumption, and the action you would take if it slipped.",
    rubric: ["Cover purchasing, preparation, and stock checks.", "Name roles, not real personal information.", "Specify a milestone, follow-up owner, and contingency."],
    quiz: [
      q("Ingredients are available but nobody knows who should receive a delivery. What is missing?", ["A larger social audience", "A clear responsibility and backup", "More product photos"], 1, "Stock and people must be coordinated through clear responsibilities."),
      q("Which supplier plan is most actionable?", ["They said it would be soon", "Wait until opening day", "Confirm scope, cost, milestones, and a follow-up owner"], 2, "Named responsibilities and agreed milestones make delays visible."),
      q("What does a useful staff handover include?", ["A documented routine and supervised practice", "Only a password", "An assumption that new staff know the process"], 0, "Practice and documentation support consistency; they do not replace required professional training.")
    ]
  },
  {
    id: "monitoring", title: "Reconcile the stock you expected with the stock you have", track: "Operations", minutes: 12,
    outcomes: ["Calculate expected closing stock.", "Identify and investigate a variance.", "Record stock movements without masking shortages."],
    concepts: [
      { title: "Follow inputs and outputs", copy: "The supplied account describes difficulty understanding stock arrivals, sales, and operating performance through passive monitoring. Timely recording can reveal problems, but monitoring itself does not guarantee revenue or profit." },
      { title: "Use a conservation check", copy: "Expected closing stock = opening stock + deliveries + signed adjustments − sales − waste. Compare that expectation with a physical count. A variance is evidence to investigate, not permission to silently change sales or erase waste." },
      { title: "Review before ordering", copy: "Check receiving records, missed entries, incorrect units, waste, and count timing. Document the explanation and any justified adjustment. Reconcile a new day's opening stock with the previous closing count; an unresolved difference should remain visible." }
    ],
    example: "Fictional example: 20 opening units + 10 delivered − 22 sold − 1 wasted = 7 expected. If you count 6, the variance is −1. Investigate it rather than replacing the sales figure.",
    practice: "Find the seeded discrepancy in the stock worksheet. Explain two possible causes and one record you would check. Note any opening-stock continuity issue before recommending an adjustment.",
    rubric: ["Calculate expected closing stock.", "Keep the physical count and variance visible.", "Propose an investigation rather than an unexplained adjustment."],
    quiz: [
      q("Opening 20, deliveries 10, sales 22, waste 1: what should remain?", ["7", "9", "8"], 0, "Opening stock plus deliveries, minus sales and waste, gives 20 + 10 − 22 − 1 = 7 expected units."),
      q("Expected stock is 7 but counted stock is 6. What is the variance?", ["+1", "−1", "0"], 1, "Counted minus expected is 6 − 7 = −1."),
      q("What is the best first response to a difference?", ["Overwrite the count to match", "Hide the waste", "Check movements, counts, and timing"], 2, "Investigate and document a justified correction rather than hiding the difference.")
    ]
  },
  {
    id: "improvement", title: "Run a small operating experiment", track: "Operations", minutes: 10,
    outcomes: ["Choose one measurable change.", "Track costs and service outcomes together.", "Set a review date and a rollback condition."],
    concepts: [
      { title: "Start with a baseline", copy: "Follow one product for a week. Record opening stock, deliveries, sales, waste, closing count, unmet demand, bulk orders, and supplier delays. For online offers, the equivalents include capacity, enquiries, paid orders, delivery, support, and cancellations." },
      { title: "Change one thing", copy: "Test an earlier reorder time, a different purchase quantity, or clearer purchasing responsibility. Define a metric, a review date, and a condition for reversing the experiment. Several simultaneous changes make it harder to explain the result." },
      { title: "Interpret modestly", copy: "Compare service availability, waste, delivery effort, and contribution. A busier week may come from weather, promotion, seasonality, or chance. Repeat observations before assuming your change caused growth." }
    ],
    example: "Fictional test: reorder one day earlier for the next week. Compare stockouts and waste with the baseline, review on day seven, and reverse the change if spoilage exceeds the agreed limit.",
    practice: "Write a one-week experiment: the problem, one change, baseline metric, target, review date, and rollback condition. Explain one alternative reason the result might change.",
    rubric: ["Test one change with a baseline.", "Include a service metric and a cost/waste guardrail.", "Specify review timing and an alternative explanation."],
    quiz: [
      q("Which experiment is easier to interpret?", ["Change prices, stock, staffing, and advertising at once", "Change only reorder timing and track outcomes", "Make changes without a baseline"], 1, "A single change with a baseline makes interpretation clearer."),
      q("Sales increased. What else should you review?", ["Only follower count", "Nothing", "Waste, costs, capacity, and alternative explanations"], 2, "More sales alone do not show better profit or prove causation."),
      q("Why set a rollback condition?", ["To limit downside if the experiment performs poorly", "To guarantee success", "To avoid measuring results"], 0, "A rollback condition provides a practical risk boundary.")
    ]
  }
];

type ModelSeed = Pick<TrainingLesson, "outcomes" | "concepts" | "example" | "practice" | "rubric" | "quiz">;
const models: Record<PlaybookGoal, ModelSeed> = {
  downloads: {
    outcomes: ["Choose seller-led traffic or marketplace discovery.", "Specify a useful file and licence.", "Check eligibility and total fees."],
    concepts: [
      { title: "Sell a specific result", copy: "A guide, checklist, spreadsheet, or template should solve a buyer's defined problem. Explain file formats, compatibility, licence terms, previews, delivery, and support. Use original material you have rights to sell." },
      { title: "Decide how buyers arrive", copy: "Gumroad and Payhip can serve seller-supplied audiences; Etsy also involves marketplace search and product eligibility. Marketplace discovery is not guaranteed. The supplied notes flag AI-product restrictions: consult current creativity and prohibited-product policies instead of assuming every generated ebook or prompt bundle is eligible." },
      { title: "Separate the charges", copy: "Compare subscriptions, listing charges, platform commission, processing, acquisition, refunds, and currency/payout costs. Use the cost lab's dated examples to practise; verify official prices before a real decision." }
    ],
    example: "Fictional offer: an original seven-day stock workbook, with a sample sheet, spreadsheet compatibility notes, a single-business licence, and a stated support window.",
    practice: "Specify a downloadable offer, its buyer problem, preview, format, licence, and support. Compare two platforms and use the cost lab to explain one fee trade-off.",
    rubric: ["State an outcome and delivery format.", "Identify traffic source and eligibility checks.", "Separate processing and platform costs."],
    quiz: [
      q("Which offer is most clearly scoped?", ["A useful business thing", "A seven-day stock workbook with sample and compatibility details", "Every solution for every business"], 1, "A clear outcome and deliverable help a buyer judge fit."),
      q("Does marketplace listing guarantee discovery or sales?", ["Yes", "Only with many tags", "No"], 2, "A listing is an opportunity, not a guaranteed source of customers."),
      q("What should you check before selling AI-assisted downloads?", ["Current eligibility rules and rights to the material", "Only the file size", "Whether another seller uploaded something similar"], 0, "Eligibility and rights need checking independently of what other sellers do.")
    ]
  },
  social: {
    outcomes: ["Define one primary bio-page action.", "Match content to an offer.", "Measure qualified visitors and completed outcomes."],
    concepts: [
      { title: "Make the next step obvious", copy: "Use one primary action: buy, book, or opt in. A useful free sample and related paid resource can form a coherent journey. Payhip, Stan, and Beacons have different feature and fee arrangements; a storefront does not create an audience." },
      { title: "Keep the promise consistent", copy: "The short video, bio link, and offer page should explain the same outcome, audience, price, and delivery format. Separate a customer's buying journey from a brand's media-kit enquiry. Use only audience statistics you can substantiate." },
      { title: "Measure outcomes, not just clicks", copy: "Track relevant visits, completed purchases, qualified enquiries, and consented signups. A busy page with unrelated links can produce little business. Do not scrape contacts or send unsolicited messages as a growth shortcut." }
    ],
    example: "Fictional food educator: a video demonstrates one stock-check habit, links to a free checklist, and offers an optional paid workbook. No automated messages are sent by this training module.",
    practice: "Draft a short content hook, one main bio-page action, the matching offer promise, and a two-week measurement plan. Explain how a visitor can opt out of follow-up.",
    rubric: ["Choose one primary action.", "Match content and page promises.", "Measure purchases or qualified enquiries, with consent."],
    quiz: [
      q("What is a strong first bio-page goal?", ["Give every possible link equal priority", "One clear action tied to an offer", "Hide delivery details"], 1, "A focused next step reduces uncertainty."),
      q("Which signal is more useful than raw clicks?", ["Completed purchases per relevant visitor", "The number of links on the page", "An invented audience estimate"], 0, "Relevant visitors and completed outcomes help judge business performance."),
      q("What permits marketing follow-up?", ["A visible social profile", "Buying a list", "Appropriate permission and an opt-out"], 2, "A public profile alone is not permission to send marketing.")
    ]
  },
  software: {
    outcomes: ["Test the customer access lifecycle.", "Define support and update responsibilities.", "Check product eligibility and provider tax scope."],
    concepts: [
      { title: "The product continues after checkout", copy: "Software, licences, and subscriptions need access, compatibility, updates, and support. Evaluate eligible offerings on Lemon Squeezy, Whop, or Gumroad. The supplied notes flag restrictions on services and some externally fulfilled AI products; read current policies before implementation." },
      { title: "Test lifecycle failures", copy: "Verify successful purchase, failed renewal, cancellation, refund, and licence replacement. Assign a support owner and explain what updates are included. This module simulates planning; it neither grants licences nor connects platform accounts." },
      { title: "Do not outsource assumptions", copy: "Determine who handles payment collection, tax collection/remittance, disputes, and customer notices for your actual arrangement. A merchant-of-record description is not proof that every legal or operating obligation disappears. Obtain qualified advice where needed." }
    ],
    example: "Fictional inventory tool: the launch checklist specifies access after payment, a stated renewal grace policy, cancellation handling, and a support response window.",
    practice: "Write five lifecycle test cases: purchase, failed renewal, cancellation, refund, and licence problem. State the expected access result and responsible role for each.",
    rubric: ["Cover all five lifecycle events.", "State updates and support scope.", "Verify eligibility and the provider's exact responsibility."],
    quiz: [
      q("What must be tested beyond a successful purchase?", ["Only a logo", "Failed renewals, cancellation, refunds, and access problems", "Follower counts"], 1, "Software delivery is a continuing customer lifecycle."),
      q("Does merchant-of-record status remove all seller obligations?", ["Yes", "Only for expensive products", "No; verify the arrangement and your responsibilities"], 2, "Provider responsibilities have a defined scope."),
      q("Can a directory link be described as a working integration?", ["No, not without implemented and verified connectivity", "Yes, if it has an official logo", "Yes, if the products are similar"], 0, "Links and logos do not establish an integration.")
    ]
  },
  community: {
    outcomes: ["Plan sustainable recurring value.", "Distinguish acquisition sources.", "Track activation and retention."],
    concepts: [
      { title: "Make membership worth renewing", copy: "Whop, Skool, and Circle offer different approaches to access and community. Define a weekly service: working session, structured discussion, bounded feedback, or maintained resources. Budget moderation and support time rather than only counting members." },
      { title: "Attribute acquisition carefully", copy: "Ordinary payment fees and acquisition commissions can be different charges. The supplied Skool example illustrates that acquisition terms may continue on recurring payments. Verify current program terms and the rate attached to each acquired cohort." },
      { title: "Watch retention, not vanity", copy: "Measure onboarding activation, participation, renewal, cancellations, and support workload. Investigate cancellation reasons with voluntary feedback. A rising member count can coexist with churn or a delivery workload you cannot sustain." }
    ],
    example: "Dated practice example: 100 members at $29, a $99 monthly allocation, 2.9% + $0.30 processing, and an optional 30% acquisition scenario. These are supplied assumptions, not a current Skool quote.",
    practice: "Design a weekly service schedule and an onboarding milestone. Use both community cost-lab scenarios to compare seller-acquired and program-acquired members. Add one retention measure and a workload limit.",
    rubric: ["Define recurring service and capacity.", "Separate ordinary fees from acquisition commission.", "Track renewal and workload, not only member count."],
    quiz: [
      q("What gives a paid community a reason to renew?", ["A sustainable recurring benefit", "Only a large signup count", "An unsupported income promise"], 0, "Members need ongoing value they can experience."),
      q("Which cost can depend on how a member was acquired?", ["The spelling of the community name", "Acquisition commission", "The number of profile images"], 1, "Acquisition programs can have terms separate from ordinary payment charges."),
      q("What belongs in a community health review?", ["Only total members", "Only page views", "Activation, renewal, cancellations, and support workload"], 2, "These measures capture value delivery and sustainability.")
    ]
  },
  newsletter: {
    outcomes: ["Define an editorial promise.", "Use permission-based readership.", "Measure paid conversion and renewal."],
    concepts: [
      { title: "Choose an editorial job", copy: "Substack, beehiiv, and Kit overlap but differ in publishing, audience operations, and selling emphasis. 'One weekly operating decision with a reusable worksheet' is more precise than 'useful business content'. Plan an achievable schedule and a useful free preview." },
      { title: "A follower is not an email subscriber", copy: "Build a consented list, document what subscribers expect, and provide an opt-out. Separate free subscribers, paying readers, and cancelled subscriptions. Do not treat public profile information as permission to import contacts." },
      { title: "Price the whole publishing model", copy: "Compare audience-size tiers, subscription commission, processing, recurring billing, and optional tools. Monthly equivalents billed annually are not monthly payment commitments. Verify current plan names and product currency; the supplied rates are a dated snapshot." }
    ],
    example: "Fictional food-business letter: one weekly stock decision, one original worksheet, and a monthly reader Q&A. The paid promise states frequency and cancellation terms.",
    practice: "Write an editorial promise, four issue topics, an opt-in invitation, and a realistic delivery schedule. Identify free-to-paid conversion, renewal, and publishing hours as review metrics.",
    rubric: ["Specify audience, value, and frequency.", "Explain permission and cancellation.", "Measure conversion, renewal, and workload."],
    quiz: [
      q("Which promise is clearer?", ["Lots of helpful stuff", "Everything daily forever", "One weekly stock decision with a worksheet"], 2, "A bounded editorial promise is easier to deliver and assess."),
      q("Can public followers be imported as marketing subscribers without permission?", ["No", "Yes", "Only if there are many"], 0, "Followership is not consent to receive email."),
      q("What does an annual-billing monthly equivalent mean?", ["Payment must happen monthly", "The displayed amount allocates an annual commitment", "Processing is automatically free"], 1, "An annual equivalent is not a monthly billing promise.")
    ]
  },
  marketplace_courses: {
    outcomes: ["Choose recorded, live, or subscription teaching.", "Set an observable learner outcome.", "Separate course sales from royalty qualification."],
    concepts: [
      { title: "Start with how people learn", copy: "Recorded lessons can support independent practice. Live cohorts support discussion and feedback. Subscription-library classes depend on platform qualification and engagement models. Udemy, Maven, and Skillshare therefore should not be presented as interchangeable checkouts." },
      { title: "Deliver practice, not just content", copy: "Define prerequisites, a practical activity, feedback, and completion criteria. A supply-chain workshop can ask learners to analyse fictional stock records and explain a reorder decision. Plan moderation, accessibility, and support for the chosen format." },
      { title: "Keep earnings models distinct", copy: "Instructor referral, marketplace acquisition, subscriptions, and qualified royalties can use different payout rules. Verify current eligibility, viewing thresholds, refund treatment, and acquisition shares. Do not multiply a made-up unit price by views to claim royalty income." }
    ],
    example: "Fictional live workshop: learners calculate closing stock, investigate a discrepancy in pairs, and submit a one-week operating experiment for feedback.",
    practice: "Choose a recorded or live format for the tea-shop lesson. Define prerequisites, one learner output, a feedback method, and completion criteria. Explain why a subscription royalty is not a direct course sale.",
    rubric: ["Match format to an outcome.", "Include practice, feedback, and completion.", "Distinguish sales, acquisition, and royalty qualification."],
    quiz: [
      q("What makes a learning outcome observable?", ["Watching any video", "Submitting a reconciled stock worksheet and explained decision", "Clicking a logo"], 1, "An observable output demonstrates what the learner can do."),
      q("Can Skillshare royalty income be calculated using an invented course price?", ["Yes", "Only for popular classes", "No"], 2, "Qualification and payout rules are different from a directly priced sale."),
      q("When might a live cohort be a better fit?", ["When discussion and individual feedback are central", "When no support is available", "When guaranteed sales are required"], 0, "Live teaching can support feedback and accountability; sales are not guaranteed.")
    ]
  },
  training: {
    outcomes: ["Structure a learner journey.", "Budget acquisition and learner support.", "Check export and integration limitations."],
    concepts: [
      { title: "Design the learning before the platform", copy: "Thinkific, Teachable, Kajabi, and Podia support different branded teaching arrangements. Define prerequisites, objectives, sequenced lessons, guided exercises, feedback, and an observable final output. A platform subscription does not provide customers or instructional quality." },
      { title: "Budget beyond a plan price", copy: "Check product/contact limits, processing, applicable transaction or bundle charges, email costs, acquisition, and delivery labour. A plan-level zero transaction commission does not imply every payment charge is zero." },
      { title: "Check what can actually move", copy: "Verify exportable contacts, content, sales records, and subscriptions. Check documented APIs and webhooks before planning an integration; the supplied notes flag Podia's public-API limitations. Do not promise a common dashboard because a directory lists a platform." }
    ],
    example: "This SocialDesk learning area follows read → worksheet → explanation → knowledge check → practical project. Progress is device-local self-study, not an accredited award or independently assessed qualification.",
    practice: "Outline a three-lesson academy with objectives, exercises, feedback, and a final deliverable. Add a learner-support plan and a checklist for fees, portability, and integration eligibility.",
    rubric: ["Use observable outcomes and practice.", "Plan learner support and acquisition costs.", "Verify export/API capabilities rather than assuming them."],
    quiz: [
      q("What should be defined before choosing an academy platform?", ["Only the theme colour", "The learner outcome, practice, and feedback", "A guaranteed profit target"], 1, "Instructional design comes before the tool."),
      q("What does zero plan-level transaction commission establish?", ["All charges disappear", "All taxes are handled", "Only that particular platform fee is zero"], 2, "Other payment, bundle, optional, and operating costs may remain."),
      q("How should a promised API integration be justified?", ["By current documentation and working verification", "By a directory listing", "By an official logo"], 0, "An integration requires implemented capability, not branding.")
    ]
  },
  services: {
    outcomes: ["Package a clear deliverable.", "Bound revisions and capacity.", "Measure effective hourly return."],
    concepts: [
      { title: "Discovery is not always contracting", copy: "LinkedIn supports professional discovery and enquiries; Upwork includes marketplace contracting; Contra offers project/payment administration; Topmate supports packaged bookings and expertise. Clarify where the agreement, delivery, and payment actually occur." },
      { title: "Scope protects both sides", copy: "Specify inputs, outputs, delivery date, revision limits, exclusions, and follow-up support. Use fictional case information for practice. A consultation and a software subscription can require different eligible payment arrangements." },
      { title: "Count all the work", copy: "Track proposals, preparation, delivery, administration, and revisions. Divide proceeds after included costs by total hours to estimate an effective hourly return before omitted costs and taxes. Commission-free language is not proof that processing, client, or payout charges are absent." }
    ],
    example: "Fictional service: review one week of stock records and deliver a reorder checklist plus three recommendations within five working days, with one revision and no ongoing shop management.",
    practice: "Write a service scope with inputs, outputs, timing, one revision limit, and exclusions. Budget proposal, preparation, delivery, and administration hours. State one eligibility or fee check.",
    rubric: ["Define a deliverable and customer inputs.", "Bound revisions and follow-up.", "Count total working time and separate fees."],
    quiz: [
      q("Which scope is more reliable?", ["Unlimited help forever", "Review seven days of records, deliver a checklist, allow one revision", "Anything the client wants"], 1, "A defined deliverable and boundaries make capacity manageable."),
      q("What time belongs in effective hourly return?", ["Only time in a paid call", "Only editing", "Proposals, preparation, delivery, administration, and revisions"], 2, "Unbilled work still consumes capacity."),
      q("Does a service-discovery page prove integrated payment?", ["No; verify the actual contracting/payment workflow", "Yes", "Only if it has many followers"], 0, "Discovery, contracting, and payment are different capabilities.")
    ]
  },
  affiliate: {
    outcomes: ["Evaluate program approval and fit.", "Distinguish pending actions from paid commissions.", "Disclose material relationships."],
    concepts: [
      { title: "Recommend to help a buyer decide", copy: "PartnerStack, impact.com, and Awin support different advertiser programs. Network membership and individual advertiser approval are separate. Publish truthful comparisons, demonstrations, limitations, and implementation guidance rather than a collection of unexplained referral links." },
      { title: "Do not turn clicks into earned cash", copy: "Track click → tracked action → approved commission → payable amount → payment received. Actions may be pending or reversed; payout also depends on program terms and funding. There is no universal commission rate or guaranteed conversion." },
      { title: "Disclose near the recommendation", copy: "If a material commercial relationship exists, disclose it clearly beside the relevant recommendation or link, using applicable local guidance. A blanket independent footer cannot replace an accurate disclosure. Program membership, referral relationships, and software integrations are distinct." }
    ],
    example: "Fictional comparison: a kitchen owner is told the strengths and limitations of two tools. An approved referral relationship would require a nearby disclosure; this course contains no affiliate monetisation or payable commissions.",
    practice: "Draft a comparison with one limitation, a clear hypothetical referral disclosure, and the five tracking statuses. Identify the approval and reversal rules you would verify.",
    rubric: ["Prioritise buyer fit and truthful limitations.", "Separate each commission status.", "Place a relationship disclosure near the recommendation."],
    quiz: [
      q("Does joining a network automatically approve every advertiser?", ["Yes", "No", "Only for software"], 1, "Individual programs can require separate approval."),
      q("Which status is actual cash received?", ["A click", "A pending action", "Payment received"], 2, "Pending or approved commissions are not yet cash received."),
      q("Where should a material referral relationship be disclosed?", ["Clearly near the relevant recommendation", "Only in hidden terms", "Nowhere if a logo is official"], 0, "Disclosures should be clear where the recommendation is made, subject to applicable rules.")
    ]
  },
  content: {
    outcomes: ["Distinguish creative contracts from campaign rewards.", "Define usage rights and revisions.", "Verify approval and payout conditions."],
    concepts: [
      { title: "Know what the buyer receives", copy: "Collabstr-style creative packages can sell an asset, a creator-account post, advertising usage rights, or a defined combination. Specify deliverables, timing, revisions, usage period, channels, and any posting obligation." },
      { title: "Rewards are conditional", copy: "Content Rewards campaigns can involve eligibility, permitted source material, editing requirements, account/geography rules, budget caps, approval, and payout timing. Raw views or submitted clips do not prove approved earnings. Do not reuse footage without suitable rights." },
      { title: "Keep branding honest", copy: "Preserve permitted official marks without recolouring or distortion, and check usage permission separately. A downloadable logo does not itself prove permission, endorsement, or integration. Use text identification where rights are not established and disclose paid relationships when applicable." }
    ],
    example: "Fictional creator brief: one original 30-second food video, one revision, specified posting terms, and a defined usage licence. A separate clipping campaign must have rights-cleared source material and approved reward conditions.",
    practice: "Write a content package with deliverables, revisions, usage rights, and timing. Contrast it with a clipping campaign's eligibility, approval, cap, and payout checks. Add a disclosure requirement.",
    rubric: ["Separate asset, posting, and ad rights.", "Check source permission and campaign conditions.", "Distinguish approved earnings from views."],
    quiz: [
      q("What must be specified in a brand-video agreement?", ["Only the view target", "Assets, posting obligations, revisions, and usage rights", "Only a profile link"], 1, "A clear agreement specifies what the client can use and what the creator must deliver."),
      q("Do raw campaign views guarantee payable earnings?", ["Yes", "Only on popular accounts", "No; eligibility and approval rules apply"], 2, "Views are not the same as approved or paid rewards."),
      q("Does preserving logo colours alone establish permission?", ["No; usage rights must also be checked", "Yes", "Only on educational pages"], 0, "Appearance and permission are separate issues.")
    ]
  }
};
const modelLessons: TrainingLesson[] = (Object.keys(models) as PlaybookGoal[]).map(goal => ({
  id: `model-${goal}`, title: playbookCategories[goal].title, track: "Business models", minutes: 10, goal, ...models[goal]
}));
export const trainingLessons: TrainingLesson[] = [...operations, ...modelLessons, {
  id: "launch-project", title: "Build a launch-and-operate brief", track: "Final project", minutes: 20,
  outcomes: ["Combine demand, capacity, acquisition, and economics.", "Create a realistic launch checklist.", "Define a seven-day review plan."],
  concepts: [
    { title: "Choose one offer", copy: "Describe the buyer, problem, eligible product, delivery format, and one initial acquisition channel. Use the relevant platform lessons and official sources to compare fit. Include country/payout eligibility and any policy restrictions." },
    { title: "Make delivery credible", copy: "Set resource owners, capacity limits, lifecycle tests, support, cancellations/refunds, and portability checks. State which activities are manual and which integrations actually work. Do not promise automatic account connectivity or a platform partnership." },
    { title: "Use evidence and a bounded test", copy: "Attach a stock or cost worksheet, identify omitted costs, and set a seven-day metric, review date, and rollback condition. This is a self-reviewed practical brief. Course completion records your device-local practice checks, not independently assessed competence or certification." }
  ],
  example: "Fictional launch brief: a stock workbook sold to a permission-based audience, with tested file delivery, a scoped support window, documented cost assumptions, and a one-week review of conversion and support effort.",
  practice: "Write your launch brief: buyer/problem; one offer and platform shortlist; eligibility/source checks; traffic and consent; costs and assumptions; delivery owner and capacity; refund/support plan; seven-day review metric/date; rollback condition. Use fictional details only.",
  rubric: ["Connect demand and capacity to a defined offer.", "Include cost, eligibility, delivery, and disclosure checks.", "Use an observable review metric, date, and rollback condition."],
  quiz: [
    q("What makes a launch brief actionable?", ["An income guarantee", "A logo collection", "A defined buyer, eligible offer, costs, delivery plan, and review"], 2, "A launch brief connects customer fit to realistic operations and measurement."),
    q("What should a directory's Connect button require?", ["An implemented and verified integration", "Only an official logo", "An affiliate agreement"], 0, "Integration, commercial relationships, and directory identification are distinct."),
    q("What does completing this course establish?", ["An accredited qualification", "Device-local, self-reviewed practice and knowledge checks", "Guaranteed business readiness or sales"], 1, "This is self-study progress, not accreditation or a guarantee.")
  ]
}];
export const trainingPlatforms = (goal: PlaybookGoal) => platformPlaybooks.filter(item => item.goals.includes(goal));
export const trainingMinutes = trainingLessons.reduce((total, lesson) => total + lesson.minutes, 0);
export const trainingStorageKey = "socialdesk-business-training-v1";
export const practiceMinimum = 40;
export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const count = z.number().int().min(0).max(100000);
const stockRowSchema = z.object({
  opening: count, deliveries: count, sales: count, waste: count,
  adjustments: z.number().int().min(-100000).max(100000), counted: count, unmet: count, note: z.string().max(300)
}).strict().superRefine((row, context) => {
  if (row.opening + row.deliveries + row.adjustments - row.sales - row.waste < 0)
    context.addIssue({ code: "custom", message: "Sales and waste exceed available stock. Review movements before saving." });
});
export const stockWorksheetSchema = z.object({
  product: z.string().trim().min(2).max(60), rows: z.array(stockRowSchema).length(7),
  leadDays: z.number().int().min(0).max(365), safety: count, onOrder: count, reserved: count
}).strict();
export type StockWorksheet = z.infer<typeof stockWorksheetSchema>;
export function stockAnalysis(input: StockWorksheet) {
  const sheet = stockWorksheetSchema.parse(input);
  const rows = sheet.rows.map((row, index) => {
    const expected = row.opening + row.deliveries + row.adjustments - row.sales - row.waste;
    return { ...row, day: weekDays[index], expected, variance: row.counted - expected,
      continuity: index > 0 ? row.opening - sheet.rows[index - 1].counted : 0 };
  });
  const demand = rows.reduce((total, row) => total + row.sales + row.unmet, 0);
  const threshold = Math.ceil(demand / 7 * sheet.leadDays + sheet.safety);
  const position = rows[6].counted + sheet.onOrder - sheet.reserved;
  return { rows, demand, threshold, position, review: position <= threshold };
}
const cents = z.number().int().min(0).max(10000000);
const bps = z.number().int().min(0).max(10000);
export const costWorksheetSchema = z.object({
  price: cents.min(1), orders: z.number().int().min(0).max(10000),
  platformRate: bps, platformFixed: cents, processingRate: bps, processingFixed: cents,
  acquisitionRate: bps, acquiredOrders: z.number().int().min(0).max(10000),
  subscription: cents, refunds: z.number().int().min(0).max(10000),
  unitCost: cents, promotion: cents, overhead: cents, otherFees: cents
}).strict().superRefine((input, context) => {
  for (const key of ["refunds", "acquiredOrders"] as const)
    if (input[key] > input.orders) context.addIssue({ code: "custom", path: [key], message: `${key} cannot exceed original orders.` });
});
export type CostWorksheet = z.infer<typeof costWorksheetSchema>;
export function costAnalysis(input: CostWorksheet) {
  const v = costWorksheetSchema.parse(input);
  const gross = v.price * v.orders;
  const platform = (Math.round(v.price * v.platformRate / 10000) + v.platformFixed) * v.orders;
  const processing = (Math.round(v.price * v.processingRate / 10000) + v.processingFixed) * v.orders;
  const acquisition = Math.round(v.price * v.acquisitionRate / 10000) * v.acquiredOrders;
  const refundAmount = v.price * v.refunds;
  const fees = platform + processing + acquisition + v.subscription + v.otherFees;
  const delivery = v.unitCost * v.orders;
  const remaining = gross - refundAmount - fees;
  return { gross, platform, processing, acquisition, refundAmount, fees, delivery, remaining,
    contribution: remaining - delivery - v.promotion - v.overhead };
}
export const costExamples: Record<string, { label: string; input: CostWorksheet }> = {
  download: { label: "Direct download · supplied dated assumptions", input: {
    price: 2900, orders: 1, platformRate: 1000, platformFixed: 50, processingRate: 290, processingFixed: 30,
    acquisitionRate: 0, acquiredOrders: 0, subscription: 0, refunds: 0, unitCost: 0, promotion: 0, overhead: 0, otherFees: 0
  } },
  discovery: { label: "Marketplace discovery · supplied dated assumptions", input: {
    price: 2900, orders: 1, platformRate: 3000, platformFixed: 0, processingRate: 0, processingFixed: 0,
    acquisitionRate: 0, acquiredOrders: 0, subscription: 0, refunds: 0, unitCost: 0, promotion: 0, overhead: 0, otherFees: 0
  } },
  community: { label: "100 seller-acquired members · supplied dated assumptions", input: {
    price: 2900, orders: 100, platformRate: 0, platformFixed: 0, processingRate: 290, processingFixed: 30,
    acquisitionRate: 3000, acquiredOrders: 0, subscription: 9900, refunds: 0, unitCost: 0, promotion: 0, overhead: 0, otherFees: 0
  } },
  acquired: { label: "100 program-acquired members · supplied dated assumptions", input: {
    price: 2900, orders: 100, platformRate: 0, platformFixed: 0, processingRate: 290, processingFixed: 30,
    acquisitionRate: 3000, acquiredOrders: 100, subscription: 9900, refunds: 0, unitCost: 0, promotion: 0, overhead: 0, otherFees: 0
  } }
};
export function compareSuppliedPlans(salesCents: number) {
  cents.parse(salesCents);
  return [
    { name: "Free snapshot", cost: Math.round(salesCents * 500 / 10000) },
    { name: "Plus snapshot", cost: 2900 + Math.round(salesCents * 200 / 10000) },
    { name: "Pro snapshot", cost: 9900 }
  ];
}
export function decimalUnits(text: string) {
  if (!/^\d+(?:\.\d{1,2})?$/.test(text.trim())) throw new Error("Enter a non-negative number with at most two decimal places.");
  const [whole, fraction = ""] = text.trim().split(".");
  const value = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(value)) throw new Error("The entered amount is too large.");
  return value;
}
export const lessonRecordSchema = z.object({
  reflection: z.string().max(4000), reviewed: z.boolean(),
  answers: z.array(z.number().int().min(0).max(2).nullable()).length(3), submitted: z.boolean()
}).strict().superRefine((record, context) => {
  if (record.reviewed && record.reflection.trim().length < practiceMinimum)
    context.addIssue({ code: "custom", message: "A reviewed practice answer needs at least 40 characters." });
  if (record.submitted && record.answers.some(answer => answer === null))
    context.addIssue({ code: "custom", message: "A submitted knowledge check must answer all three questions." });
});
export type TrainingRecord = z.infer<typeof lessonRecordSchema>;
const knownLesson = z.string().refine(id => trainingLessons.some(lesson => lesson.id === id), "Unknown training lesson.");
export const trainingProgressSchema = z.object({
  version: z.literal(1), course: z.literal("business-foundations-v1"),
  lessons: z.record(knownLesson, lessonRecordSchema).superRefine((records, context) => {
    for (const lesson of trainingLessons) if (!records[lesson.id])
      context.addIssue({ code: "custom", message: `Missing lesson ${lesson.id}.` });
  }),
  stock: stockWorksheetSchema, costs: costWorksheetSchema
}).strict();
export type TrainingProgress = z.infer<typeof trainingProgressSchema>;
export function newTrainingProgress(): TrainingProgress {
  return {
    version: 1, course: "business-foundations-v1",
    lessons: trainingLessons.reduce<Record<string, TrainingRecord>>((records, lesson) => {
      records[lesson.id] = { reflection: "", reviewed: false, answers: [null, null, null], submitted: false };
      return records;
    }, {}),
    stock: { product: "Bun butter blueberry jam", leadDays: 2, safety: 10, onOrder: 20, reserved: 12,
      rows: [
        { opening: 20, deliveries: 10, sales: 22, waste: 1, adjustments: 0, counted: 7, unmet: 0, note: "" },
        { opening: 7, deliveries: 20, sales: 17, waste: 2, adjustments: 0, counted: 8, unmet: 0, note: "" },
        { opening: 8, deliveries: 20, sales: 23, waste: 1, adjustments: 0, counted: 3, unmet: 0, note: "Investigate the one-unit difference." },
        { opening: 4, deliveries: 30, sales: 24, waste: 2, adjustments: 0, counted: 8, unmet: 0, note: "Opening stock needs a continuity check." },
        { opening: 8, deliveries: 30, sales: 27, waste: 1, adjustments: 0, counted: 10, unmet: 0, note: "" },
        { opening: 10, deliveries: 40, sales: 41, waste: 2, adjustments: 0, counted: 7, unmet: 10, note: "Unexpected bulk enquiry; 10 units not served." },
        { opening: 7, deliveries: 25, sales: 26, waste: 1, adjustments: 0, counted: 5, unmet: 0, note: "" }
      ] },
    costs: { ...costExamples.download.input }
  };
}
export function gradeTrainingQuiz(id: string, answers: TrainingRecord["answers"]) {
  const lesson = trainingLessons.find(item => item.id === id);
  if (!lesson) throw new Error("Unknown training lesson.");
  return gradeQuestions(lesson.quiz, answers);
}
export function gradeQuestions(questions: readonly TrainingQuestion[], answers: readonly (number | null)[]) {
  if (questions.length === 0) throw new Error("An assessment needs at least one question.");
  z.array(z.number().int().min(0).max(2).nullable()).length(questions.length).parse(answers);
  const correct = questions.filter((question, index) => answers[index] === question.answer).length;
  return { correct, answered: answers.filter(answer => answer !== null).length, total: questions.length, passed: correct === questions.length };
}
export function lessonComplete(id: string, record: TrainingRecord) {
  const valid = lessonRecordSchema.parse(record);
  return valid.reviewed && valid.reflection.trim().length >= practiceMinimum && valid.submitted && gradeTrainingQuiz(id, valid.answers).passed;
}
