export const playbookGoals = {
  downloads: "Sell ebooks, checklists, templates, or guides",
  social: "Sell through Instagram or TikTok",
  software: "Sell software, licences, or SaaS",
  community: "Create a paid community",
  newsletter: "Build a paid newsletter",
  marketplace_courses: "Sell courses through a marketplace",
  training: "Run a branded training business",
  services: "Sell consulting or technical services",
  affiliate: "Earn affiliate income",
  content: "Get paid for promotional videos or clipping"
};
export type PlaybookGoal = keyof typeof playbookGoals;
export const playbookCategories: Record<PlaybookGoal, { title: string; description: string; accent: string; tint: string }> = {
  downloads: { title: "Digital downloads", description: "Turn your knowledge into ebooks, checklists, templates, and useful guides.", accent: "#a94731", tint: "#fae9dd" },
  social: { title: "Social-audience stores", description: "Give Instagram and TikTok followers a clear path from your bio to a useful offer.", accent: "#735256", tint: "#f4e4e3" },
  software: { title: "Software & licences", description: "Launch software, licences, and subscriptions with reliable access and support.", accent: "#485a78", tint: "#e7edf3" },
  community: { title: "Paid communities", description: "Create recurring value through member access, conversations, and shared progress.", accent: "#446854", tint: "#e5eddf" },
  newsletter: { title: "Paid newsletters", description: "Build a permission-based readership around a clear editorial promise.", accent: "#8b5d2e", tint: "#f7ecd6" },
  marketplace_courses: { title: "Marketplace courses", description: "Teach through established course marketplaces and their distinct earning models.", accent: "#6b527a", tint: "#eee6f3" },
  training: { title: "Branded training", description: "Build your own training business with courses, coaching, and a consistent learner experience.", accent: "#556d47", tint: "#e9efde" },
  services: { title: "Consulting & services", description: "Find qualified clients for consulting, technical services, and professional expertise.", accent: "#526f75", tint: "#e3eeeb" },
  affiliate: { title: "Affiliate programs", description: "Recommend relevant products through approved partnerships and transparent disclosures.", accent: "#786238", tint: "#f0ebd8" },
  content: { title: "Creator content & clipping", description: "Offer original promotional content or join eligible, rights-cleared reward campaigns.", accent: "#665a84", tint: "#ece8f5" }
};
export type PlatformPlaybook = {
  id: string; name: string; goals: PlaybookGoal[]; model: string; strategy: string;
  launch: [string, string, string]; audience: [string, string, string];
  caveat: string; metric: string; url: string; reference?: string;
};
export const platformPlaybooks: PlatformPlaybook[] = [
  { id: "gumroad", name: "Gumroad", goals: ["downloads", "software"], model: "Digital downloads, software products, and memberships.",
    strategy: "Package one specific outcome, such as a working template or a practical guide. Show a preview and explain delivery and licence terms. Bring qualified buyers to your direct product link rather than relying only on marketplace discovery.",
    launch: ["Create one product and upload your original files.", "Set a clear price, licence, support scope, and product preview.", "Configure eligible payouts and test the buyer delivery flow."],
    audience: ["Publish a useful excerpt where your target buyers already gather.", "Offer an optional sample to build a permission-based email list.", "Use buyer questions to improve the page and your next tutorial."],
    caveat: "Direct sales and marketplace-discovery sales have different fee structures. Check current terms.", metric: "Product-page visits that become completed purchases.", url: "https://gumroad.com", reference: "https://gumroad.com/pricing" },
  { id: "payhip", name: "Payhip", goals: ["downloads", "social"], model: "Downloads, courses, memberships, and creator offers.",
    strategy: "Start with one tightly scoped resource and a simple checkout. A useful sample plus a clearly described paid upgrade is easier to explain in a short social post than a large, unrelated catalog.",
    launch: ["Connect supported payments and set up your store branding.", "Upload the resource and write delivery, licence, and refund information.", "Test checkout and add the store link to your bio or website."],
    audience: ["Demonstrate a before-and-after workflow using the resource.", "Invite opt-ins for a relevant free sample, not unsolicited messages.", "Plan disclosed creator partnerships and track their buyer referrals."],
    caveat: "Platform-plan and payment-processing charges can both apply; review regional payout eligibility.", metric: "Sample recipients who later purchase the paid resource.", url: "https://payhip.com", reference: "https://help.payhip.com" },
  { id: "etsy", name: "Etsy", goals: ["downloads"], model: "Eligible creator-designed digital items and other permitted marketplace goods.",
    strategy: "Make a resource for a specific search intent, such as a bakery menu template. Use accurate previews, useful titles and tags, and clear file-format instructions. Differentiate with original design rather than reselling generic bundles.",
    launch: ["Check seller eligibility and Etsy's item and creativity policies.", "Open your shop and set language, currency, and shop policies.", "Publish an original listing with previews, files, and usage instructions."],
    audience: ["Research how buyers describe the problem your listing solves.", "Share helpful examples that link to the relevant listing.", "Ask buyers for honest, voluntary feedback without review incentives."],
    caveat: "Digital items must meet Etsy's policies; listing, advertising, and transaction costs vary.", metric: "Listing visits that convert to purchases.", url: "https://www.etsy.com", reference: "https://www.etsy.com/seller-handbook" },
  { id: "stan", name: "Stan", goals: ["social"], model: "A link-in-bio storefront for creator products and eligible service offers.",
    strategy: "Give social visitors one primary offer and one clear next step. Connect the promise in a Reel or short video to the same promise on the product page; avoid making new visitors choose between many unrelated products.",
    launch: ["Set up your creator storefront and eligible payment settings.", "Add one offer with a useful preview, price, and delivery details.", "Test the purchase journey and put the store link in your bio."],
    audience: ["Create short demonstrations tied to your primary offer.", "Pin a clear introduction and answer common buying questions.", "Test different invitations to visit your bio and compare results."],
    caveat: "A storefront does not create an audience for you. Confirm plan features and fees.", metric: "Bio-link visitors who become buyers.", url: "https://stan.store" },
  { id: "beacons", name: "Beacons", goals: ["social"], model: "A creator link hub with product-selling and brand-pitching tools.",
    strategy: "Separate your buyer journey from your brand-partnership pitch. Lead with a relevant product for followers, while keeping a truthful portfolio and media kit available for brands. Use only analytics you can substantiate.",
    launch: ["Create a branded link hub with one main buying call to action.", "Add your original product and confirm payment and delivery settings.", "Create a factual media kit and test every published link."],
    audience: ["Publish helpful demonstrations that point to a specific offer.", "Pitch relevant brands with real examples and audience context.", "Use page activity and questions to improve your offer messaging."],
    caveat: "Commerce, analytics, outreach tools, and fees depend on the current plan; do not assume they are free.", metric: "Qualified product visits and brand inquiries from the hub.", url: "https://beacons.ai" },
  { id: "lemonsqueezy", name: "Lemon Squeezy", goals: ["software"], model: "Eligible software, digital products, licences, and subscriptions through a merchant-of-record model.",
    strategy: "Sell a small, well-defined software outcome with a working demo, transparent recurring terms, and a support promise you can deliver. Plan the full activation and cancellation journey, not only the checkout.",
    launch: ["Apply for store activation and confirm product and country eligibility.", "Configure pricing, licence or access delivery, and subscription terms.", "Test checkout, provisioning, cancellation, and customer support paths."],
    audience: ["Publish tutorials solving the exact problem your product addresses.", "Recruit a small beta group and request candid product feedback.", "Build an opted-in launch list and approved, disclosed partnerships."],
    caveat: "Merchant-of-record support does not remove every legal obligation. Approval, fees, and supported products vary.", metric: "Trial or demo users who activate a paid subscription.", url: "https://www.lemonsqueezy.com" },
  { id: "whop", name: "Whop", goals: ["software", "community"], model: "Paid access to communities, tools, courses, and other eligible digital offers.",
    strategy: "Make the recurring value explicit: what a member gets this week, how access is delivered, and why they would renew. Start with one clear access tier and a reliable onboarding experience.",
    launch: ["Create an offer and choose the access tools your customers need.", "Set pricing, renewal, cancellation, and community expectations.", "Test checkout, access provisioning, and the first-member welcome flow."],
    audience: ["Demonstrate a useful result without promising guaranteed earnings.", "Invite relevant collaborators through compliant, disclosed partnerships.", "Use member questions and recurring events to improve retention."],
    caveat: "Review permitted-content, refund, and access policies. Never market unsupported financial or earnings claims.", metric: "Members who renew after their first billing period.", url: "https://whop.com", reference: "https://whop.com/blog/what-is-a-whop/" },
  { id: "skool", name: "Skool", goals: ["community"], model: "A community with learning content and membership options.",
    strategy: "Charge for a focused learning or networking outcome, not just access to a chat. Give new members a short first-week path, one useful recurring event, and clear community rules.",
    launch: ["Create the community and define its purpose and membership rules.", "Add welcome material, starter lessons, and an event calendar.", "Configure the available membership option and invite a pilot group."],
    audience: ["Share useful lessons publicly before inviting paid membership.", "Host a preview discussion with people who share the problem.", "Encourage helpful contributions and voluntary member referrals."],
    caveat: "Community tools do not guarantee retention; confirm current plan and payment availability.", metric: "New members who participate and renew.", url: "https://www.skool.com" },
  { id: "circle", name: "Circle", goals: ["community"], model: "A branded community with learning spaces, events, and paid-access options.",
    strategy: "Organize a community around a repeatable member journey. Separate introductions, support, learning, and events so members can quickly find value instead of searching through one crowded feed.",
    launch: ["Set your brand, spaces, rules, and onboarding checklist.", "Add a small set of useful resources and recurring events.", "Configure eligible paid access and test a new-member journey."],
    audience: ["Run a public preview event with a specific useful outcome.", "Collaborate with aligned experts and disclose commercial relationships.", "Invite member feedback and use it to shape the next event."],
    caveat: "Courses, payments, automation, and branded-app capabilities vary by plan.", metric: "Members actively participating across consecutive months.", url: "https://circle.so", reference: "https://circle.so/platform" },
  { id: "substack", name: "Substack", goals: ["newsletter"], model: "Free and paid publication subscriptions.",
    strategy: "Build a reading habit with useful free editions, then define a paid promise readers can understand. Keep the publishing schedule and paid benefits realistic rather than putting every useful article behind a paywall.",
    launch: ["Create the publication and publish a few representative free editions.", "Confirm payment eligibility and define the paid subscription benefits.", "Enable paid options and explain the offer to existing readers."],
    audience: ["Share useful excerpts and invite voluntary subscriptions.", "Seek relevant publication recommendations and collaborations.", "Ask readers which topics would justify a paid subscription."],
    caveat: "Platform and payment-provider fees apply, and paid-publication eligibility varies.", metric: "Free subscribers who choose a paid subscription.", url: "https://substack.com", reference: "https://support.substack.com/hc/en-us/articles/360037459952-How-do-I-set-up-a-paid-publication-on-Substack" },
  { id: "beehiiv", name: "beehiiv", goals: ["newsletter"], model: "Newsletter publishing with eligible subscription, advertising, and recommendation monetization.",
    strategy: "Choose one useful editorial niche before adding multiple revenue streams. Evaluate paid content, advertising, and recommendations separately, with clear sponsorship disclosures and a strong reader experience.",
    launch: ["Create the newsletter site, signup form, and welcome edition.", "Set a publishing schedule and permission-based subscriber process.", "Enable eligible monetization tools after reviewing their requirements."],
    audience: ["Cross-promote with newsletters serving a related audience.", "Make useful signup pages for specific topics or resources.", "Review reader engagement and improve editions before buying traffic."],
    caveat: "Monetization tools depend on plan, program eligibility, and advertiser terms.", metric: "Engaged subscribers retained after each acquisition source.", url: "https://www.beehiiv.com", reference: "https://www.beehiiv.com/features/monetization" },
  { id: "kit", name: "Kit", goals: ["newsletter"], model: "Creator email audiences, digital offers, and paid-newsletter options.",
    strategy: "Connect a useful free resource to a relevant paid offer through a short, permission-based welcome sequence. Segment by expressed interests rather than sending every subscriber the same sales pitch.",
    launch: ["Create a signup page and define the free and paid editorial offer.", "Set consent-aware welcome messages and subscriber segments.", "Configure eligible commerce options and test subscription delivery."],
    audience: ["Publish relevant resources with a clear opt-in invitation.", "Collaborate with aligned creators through approved recommendation tools.", "Use replies and clicks to improve your welcome sequence."],
    caveat: "Payment, recommendation, and automation capabilities depend on the current plan and program rules.", metric: "Opted-in subscribers who become paid customers.", url: "https://kit.com", reference: "https://kit.com/features/commerce/paid-newsletter" },
  { id: "udemy", name: "Udemy", goals: ["marketplace_courses"], model: "Marketplace courses, with distinct direct-sale and subscription-program economics.",
    strategy: "Teach one clearly defined skill with a strong preview and practical exercises. Understand the difference between marketplace discovery and your own approved referral promotions before evaluating course revenue.",
    launch: ["Research learner demand and outline a practical course outcome.", "Produce lessons that meet current instructor quality requirements.", "Complete required verification, submit for review, and publish after approval."],
    audience: ["Share useful lessons and approved course links with relevant learners.", "Respond to learner questions and improve confusing lessons.", "Invite honest course feedback without manipulating reviews."],
    caveat: "Promotional pricing, revenue shares, and subscription-program rules differ; you do not control every sale price.", metric: "Enrollments and completion from each acquisition route.", url: "https://www.udemy.com", reference: "https://support.udemy.com/hc/en-us/categories/204121207-Instructor" },
  { id: "maven", name: "Maven", goals: ["marketplace_courses"], model: "Live, cohort-led courses and workshops.",
    strategy: "Sell a time-bound transformation with live practice, feedback, and a manageable cohort size. Validate the topic with a short preview lesson before committing to a large curriculum.",
    launch: ["Validate a course topic with an introductory lesson or workshop.", "Design dated sessions, projects, support scope, and seat capacity.", "Complete platform setup and publish the eligible enrollment page."],
    audience: ["Invite your professional network to a useful preview session.", "Build an opted-in waitlist around the exact course outcome.", "Share permitted examples of learner progress and request candid feedback."],
    caveat: "A live cohort needs real teaching time and attendance planning; it is not an evergreen download store.", metric: "Qualified preview attendees who enroll in the cohort.", url: "https://maven.com", reference: "https://maven.com/teach" },
  { id: "skillshare", name: "Skillshare", goals: ["marketplace_courses"], model: "Eligible class earnings tied to subscription and teacher-payment policies, not direct per-course prices.",
    strategy: "Design an engaging class with a concrete learner project. Focus on useful lessons and sustained learner participation; do not forecast income by multiplying a course price by views.",
    launch: ["Review current teacher approval, quality, and payment eligibility.", "Produce a class with a clear project and representative preview.", "Publish through the teacher process and configure eligible payouts."],
    audience: ["Share original project examples and invite learners to try the class.", "Respond to project submissions and learner questions.", "Build a coherent set of related classes rather than unrelated uploads."],
    caveat: "Teacher earnings depend on current qualifying-engagement and payout rules; this is not conventional direct course selling.", metric: "Qualifying learner engagement under the teacher-payment policy.", url: "https://www.skillshare.com", reference: "https://help.skillshare.com/hc/en-us/articles/37829560342797-Teacher-Payment-Policy" },
  { id: "thinkific", name: "Thinkific", goals: ["training"], model: "A hosted, branded training site for courses and eligible membership offers.",
    strategy: "Sell a specific learning outcome with a preview, practical curriculum, and clear support scope. Use a small pilot course to learn where students need help before expanding the training catalog.",
    launch: ["Set your training-site brand and create a course outline.", "Add lessons, exercises, and completion expectations.", "Configure pricing and eligible payments, then test enrollment and access."],
    audience: ["Publish a useful mini-lesson that leads to an opt-in list.", "Invite a pilot group and use its feedback to improve the course.", "Plan relevant expert partnerships with clear disclosures."],
    caveat: "Course, payment, certificate, and marketing features depend on plan and payment setup.", metric: "Students who complete the course and recommend it voluntarily.", url: "https://www.thinkific.com", reference: "https://support.thinkific.com/hc/en-us/articles/360030371674-Create-a-Course" },
  { id: "teachable", name: "Teachable", goals: ["training"], model: "A branded school for courses, coaching, and eligible digital products.",
    strategy: "Create a clear core course before adding bundles or upgrades. Explain what students receive, when access begins, and how support works; test the full checkout-to-first-lesson experience.",
    launch: ["Create your school and set branding and learner policies.", "Build the curriculum, offer details, and pricing.", "Configure available payment and tax settings and test enrollment."],
    audience: ["Share a useful lesson preview with relevant communities.", "Build a permission-based launch list and answer buying questions.", "Invite suitable affiliates or partners under the platform's current rules."],
    caveat: "Transaction, payment, and marketing tools differ by plan; verify current fees and availability.", metric: "Checkout starts that become successful enrollments.", url: "https://teachable.com", reference: "https://support.teachable.com/en/articles/11682451-create-and-set-up-your-course" },
  { id: "kajabi", name: "Kajabi", goals: ["training"], model: "A hosted creator business combining learning products and marketing tools.",
    strategy: "Choose a simple learning offer and connect its page, signup, welcome sequence, and checkout. Use integration to make the journey clearer, not to build a complicated funnel before validating demand.",
    launch: ["Define one product and set up its branded site and offer page.", "Build the course or membership and a short welcome sequence.", "Configure checkout and test access, support, and cancellation paths."],
    audience: ["Publish useful material that leads to a relevant opt-in resource.", "Run a preview event and answer objections transparently.", "Plan disclosed partnerships only where your plan supports them."],
    caveat: "All-in-one tools can carry substantial fixed costs. Check current plans against validated demand.", metric: "Qualified leads who become and remain paying customers.", url: "https://www.kajabi.com", reference: "https://help.kajabi.com/en/articles/17175748-what-is-kajabi" },
  { id: "podia", name: "Podia", goals: ["training"], model: "Creator storefronts for learning products and digital resources.",
    strategy: "Start with a useful download or compact course, then add a complementary offer after learning what buyers need. A clear page and reliable delivery matter more than a large catalog at launch.",
    launch: ["Create the branded site and define a focused first product.", "Upload original content and explain price, delivery, and support.", "Connect eligible payments and test purchase and learner access."],
    audience: ["Offer a useful preview and invite voluntary email subscriptions.", "Share practical tutorials that lead naturally to the paid resource.", "Run a small launch event and use buyer questions to improve the page."],
    caveat: "Plan, transaction, payment, and affiliate-tool costs should be checked before launch.", metric: "Engaged email subscribers who purchase the offer.", url: "https://www.podia.com", reference: "https://www.podia.com/pricing" },
  { id: "linkedin", name: "LinkedIn", goals: ["services"], model: "Professional discovery and relationship building for consulting and technical services.",
    strategy: "Position your profile around one client problem and a bounded service outcome. Demonstrate expertise with original case studies and a clear inquiry path; do not treat a social profile as a native checkout.",
    launch: ["Clarify your headline, service scope, and relevant proof of work.", "Publish a concise offer and an appropriate inquiry or booking destination.", "Define qualification, contract, payment, and delivery outside the profile as needed."],
    audience: ["Share useful professional lessons and anonymized, permitted case studies.", "Join relevant discussions and give thoughtful answers without spam.", "Invite interested prospects to a clear, permission-based conversation."],
    caveat: "This playbook does not assume native paid consultations or a checkout. Account tools and eligibility vary.", metric: "Relevant profile visits that become qualified service inquiries.", url: "https://www.linkedin.com" },
  { id: "upwork", name: "Upwork", goals: ["services"], model: "Freelance services through hourly and fixed-price client contracts.",
    strategy: "Make your niche, evidence, and delivery scope specific. Apply to well-matched work with a proposal that addresses the client's actual problem; protect both sides with clear milestones and platform-compliant agreements.",
    launch: ["Complete your freelancer profile, portfolio, and required verification.", "Define realistic services, rates, availability, and scope.", "Respond to suitable opportunities and agree clear contract milestones."],
    audience: ["Use tailored proposals rather than bulk, generic applications.", "Publish credible portfolio examples with permission.", "Deliver reliable work and build repeat client relationships within platform rules."],
    caveat: "Review current proposal costs, service fees, payment protections, and off-platform restrictions.", metric: "Well-matched proposals that become completed client contracts.", url: "https://www.upwork.com", reference: "https://support.upwork.com/hc/en-us/articles/24492534968211-How-to-sign-up-as-a-freelancer-on-Upwork" },
  { id: "contra", name: "Contra", goals: ["services"], model: "Portfolio-led freelance discovery, project services, and client workflows.",
    strategy: "Use a portfolio to demonstrate what you can deliver, then make each service easy to understand. Describe scope, timeline, revisions, and handover rather than competing only on a low headline price.",
    launch: ["Create a focused profile with relevant original work samples.", "Describe one service with deliverables, schedule, and terms.", "Set up available contract and payment workflows and publish your profile."],
    audience: ["Share useful project breakdowns linked to the relevant service.", "Respond to opportunities where your portfolio fits the problem.", "Request permission to use completed work and honest client feedback."],
    caveat: "Commission claims do not mean every transaction is cost-free; check processing and plan charges.", metric: "Portfolio visitors who become qualified project inquiries.", url: "https://contra.com", reference: "https://contra.com/commission-free" },
  { id: "topmate", name: "Topmate", goals: ["services"], model: "Eligible consultation bookings, service packages, and digital offers from a creator page.",
    strategy: "Sell a bounded consultation, such as a technical review with a written action list. Explain preparation, session length, and deliverables. Add your own generic resource as a bonus rather than reselling private client recordings.",
    launch: ["Create the service page with a clear outcome and availability.", "Set booking, pricing, preparation, and cancellation details.", "Connect eligible payments and test the appointment journey."],
    audience: ["Publish short examples of the problems you can help solve.", "Add the relevant booking link to professional and social profiles.", "Use permitted testimonials and thoughtful follow-up to earn repeat bookings."],
    caveat: "Check payment eligibility, service fees, and policies; recordings require appropriate rights and consent.", metric: "Qualified booking-page visits that become completed sessions.", url: "https://topmate.io", reference: "https://topmate.io/features" },
  { id: "partnerstack", name: "PartnerStack", goals: ["affiliate"], model: "Approved software affiliate, referral, and partner programs.",
    strategy: "Recommend a small set of tools you understand and that solve your audience's real problems. Explain trade-offs, disclose the commercial relationship, and avoid recommending software solely because it pays commission.",
    launch: ["Create a partner profile and identify relevant vendor programs.", "Apply to each program and review its approval and promotion rules.", "Use only approved tracking links, claims, and materials."],
    audience: ["Publish original demonstrations and balanced comparisons.", "Answer audience questions transparently and disclose affiliate links.", "Track approved conversions and improve useful, high-intent content."],
    caveat: "This is a partner network, not your product store. Approval and commission terms are vendor-specific.", metric: "Approved referrals that become qualifying paid customers.", url: "https://partnerstack.com", reference: "https://partnerstack.com/platform/affiliates" },
  { id: "impact", name: "impact.com", goals: ["affiliate"], model: "Brand-approved affiliate and commercial partnership programs.",
    strategy: "Make your audience and content niche clear in partner applications. Select relevant brands and publish helpful recommendations with prominent disclosures; verify each brand's attribution and payment rules before forecasting income.",
    launch: ["Create a truthful partner profile with your channels and audience context.", "Apply to relevant programs and review each agreement.", "Publish approved tracking links and compliant promotional material."],
    audience: ["Build useful content around problems the approved products address.", "Explain alternatives and disclose paid relationships clearly.", "Review actual qualifying conversions rather than clicks alone."],
    caveat: "Program approval, commissions, attribution, and payout conditions differ by brand; this is not a storefront.", metric: "Qualifying conversions attributed to each approved program.", url: "https://impact.com", reference: "https://impact.com/affiliate-marketing/" },
  { id: "awin", name: "Awin", goals: ["affiliate"], model: "Publisher participation in eligible advertiser affiliate programs.",
    strategy: "Build a focused publisher identity and recommend products relevant to that audience. Check advertiser rules for search ads, coupons, email, and content before promoting; joining a network alone does not approve every brand.",
    launch: ["Apply as a publisher with accurate channel and niche information.", "Complete verification and apply to relevant advertiser programs.", "Use approved links and review each program's promotion and payout rules."],
    audience: ["Create original, useful reviews and demonstrations for your niche.", "Place clear affiliate disclosures beside recommendations.", "Improve content based on qualifying sales and reader questions."],
    caveat: "Network onboarding and individual advertiser approvals are separate. Review current signup and payment terms.", metric: "Approved advertiser links that produce qualifying sales.", url: "https://www.awin.com", reference: "https://success.awin.com/s/article/How-do-I-join-Awin-as-a-Publisher" },
  { id: "collabstr", name: "Collabstr", goals: ["content"], model: "Creator and brand collaborations with agreed promotional-content deliverables.",
    strategy: "Offer clear packages, such as one original short video with specified usage rights and revisions. Use real portfolio samples and audience information; distinguish a content-production fee from any promised reach or sales.",
    launch: ["Create a truthful creator profile and permission-cleared portfolio.", "List specific deliverables, pricing, usage rights, and revision scope.", "Review the brief and platform payment terms before accepting a collaboration."],
    audience: ["Publish original work that fits the brands you want to serve.", "Respond professionally to relevant inquiries and refine your packages.", "Deliver reliably and seek voluntary feedback and repeat collaborations."],
    caveat: "Brand approval, platform charges, disclosure, and content-usage rights govern each collaboration.", metric: "Qualified brand inquiries that become completed collaborations.", url: "https://collabstr.com", reference: "https://collabstr.com/faq" },
  { id: "content-rewards", name: "Content Rewards", goals: ["content"], model: "Campaign-based creator rewards through the Whop-integrated Content Rewards app.",
    strategy: "Review a campaign's accepted formats, rights, eligibility, and reward rules before producing a clip. Use only original or explicitly authorized material and real engagement; never promise a payout based on unverified views.",
    launch: ["Find an eligible campaign and read its brief and reward conditions.", "Confirm source-footage rights, posting rules, and account requirements.", "Produce and submit compliant content through the campaign's workflow."],
    audience: ["Build an authentic audience around a consistent content niche.", "Test original hooks and formats allowed by the campaign.", "Review approved performance and avoid purchased or manipulated views."],
    caveat: "This is a campaign/app workflow, not a conventional store. Acceptance and verified engagement determine eligible rewards.", metric: "Approved submissions with verified qualifying engagement.", url: "https://contentrewards.com", reference: "https://docs.whop.com/memberships-and-access/third-party-apps/content-rewards" }
];

export const platformLogoAssets = [
  {
    platform: "circle", src: "/platform-logos/circle.png", width: 437, height: 125,
    source: "https://circle.so/images/brand-guidelines/Circle%20Logo%20-%20Color.png",
    guidelines: "https://circle.so/brand-guidelines",
    permission: "Use to represent Circle in content; do not alter, incorporate into your own branding, or imply affiliation.",
    sha256: "a1d673b0cbeedde6f0241ca3d553f290ab689fb645c4e65008eb9e5fdcb58dd6"
  },
  {
    platform: "lemonsqueezy", src: "/platform-logos/lemonsqueezy.svg", width: 21, height: 28,
    source: "https://cdn.prod.website-files.com/6347244ba8d63489ba51c08e/6347244ba8d63469e851c0d6_footer%20small%20logo.svg",
    guidelines: "https://www.lemonsqueezy.com/brand",
    permission: "Use official logo files to represent the name; preserve color, proportion, typography, and clear space. Do not use merchant/payment badges.",
    sha256: "c3d33485e7dda5dc487193d5aeb03d49de2b00a3b59757ab74921b4d3862d447"
  },
  {
    platform: "kit", src: "/platform-logos/kit.svg", width: 574, height: 259,
    source: "https://media.kit.com/images/logos/kit-logo-soft-black.svg",
    guidelines: "https://kit.com/brand",
    permission: "Official assets are provided for articles, sponsorship pages, and other content talking about the brand or team.",
    sha256: "5af1b83a71fbcb67bbd0b25cb16e809429f12476afb6e04bb3a8e491884df0ac"
  }
] as const;

export function isPlaybookGoal(value: unknown): value is PlaybookGoal {
  return typeof value === "string" && Object.hasOwn(playbookGoals, value);
}
export function filterPlatformPlaybooks(query: string, goal: PlaybookGoal | "all") {
  if (query.length > 120 || (goal !== "all" && !isPlaybookGoal(goal))) throw new Error("Choose a supported playbook goal and a search of up to 120 characters.");
  const term = query.trim().toLowerCase();
  return platformPlaybooks.filter(item => (goal === "all" || item.goals.includes(goal)) && [item.name, item.model, item.strategy, ...item.goals.map(value => playbookGoals[value])].join(" ").toLowerCase().includes(term));
}
export function groupPlatformPlaybooks(query: string, goal: PlaybookGoal | "all") {
  const matches = filterPlatformPlaybooks(query, goal);
  return Object.keys(playbookGoals).filter(isPlaybookGoal)
    .filter(id => goal === "all" || goal === id)
    .map(id => ({ id, ...playbookCategories[id], platforms: matches.filter(item => item.goals.includes(id)) }))
    .filter(category => category.platforms.length > 0);
}
export function togglePlaybookStep(planned: string[], id: string, kind: "launch" | "audience", index: number) {
  if (!platformPlaybooks.some(item => item.id === id) || (kind !== "launch" && kind !== "audience") || !Number.isInteger(index) || index < 0 || index > 2) throw new Error("That platform planning step is unavailable.");
  const key = `${id}:${kind}:${index}`;
  return planned.includes(key) ? planned.filter(value => value !== key) : [...planned, key];
}
