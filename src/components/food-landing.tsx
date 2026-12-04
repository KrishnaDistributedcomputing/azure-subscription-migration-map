import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChefHat, Clock3, Heart, MessageCircle, PackageCheck, Sparkles, Store, TrendingUp } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import { FoodBatchCalculator, FoodFaq, FoodPlayground } from "./food-playground";
import { HeroProductExplorer, ProductUseCaseStudio } from "./product-use-cases";
import { FoodPhotoCredits } from "./food-photo";
import { SocialStoreShowcase } from "./social-storefront";
import { ProductFeedback } from "./product-feedback";
import { PlatformPlaybooks } from "./platform-playbooks";
import { TrainingPreview } from "./business-training";

const chapters = [
  ["01", "Make it unmistakably you.", "Brand", "Tell your story. Give your little corner of the internet a personality.", "brand"],
  ["02", "Build a drop worth waiting for.", "Drops", "Start with a hero product, a clear window, and a manageable batch.", "drops"],
  ["03", "Find your next growth moment.", "Sales", "Look at the numbers. Learn which products and pickup windows work.", "insights"],
  ["04", "Meet your neighborhood.", "In person", "Plan a local collaboration or a poster with one clear call to action.", "marketing"],
  ["05", "Turn a scroll into a connection.", "Social", "Plan purposeful content, from behind-the-scenes to the next release.", "marketing"],
  ["06", "Let your story travel further.", "Online", "Keep a list of partnerships, local publications, and outreach ideas.", "marketing"]
];
const features = [
  [Store, "A storefront with your flavor.", "A home for your story, your menu, and your next small batch.", "storefront"],
  [Clock3, "Drops that fit your life.", "Explore ordering windows, sample inventory, and pickup slots.", "drops"],
  [PackageCheck, "A calmer kitchen.", "Watch sample orders become prep quantities and packing lists.", "kitchen"],
  [MessageCircle, "Keep the conversation warm.", "Preview an announcement. No real messages are sent.", "marketing"],
  [Heart, "Give them a reason to return.", "Explore sample reviews, loyalty, and a demo discount.", "loyalty"],
  [TrendingUp, "A little clarity goes a long way.", "See the products and numbers behind a fictional Saturday bake.", "insights"]
] as const;

export function FoodLanding() {
  return <div className="food-shell food-landing">
    <ProductFeedback />
    <a className="food-skip" href="#food-main">Skip to content</a>
    <header className="food-header"><Link href="/" className="food-brand"><SocialDeskLogo /></Link>
      <nav aria-label="Website navigation"><a href="#how-it-works">How it works</a><a href="#possibilities">The possibilities</a><a href="#use-cases">Use cases</a><a href="#field-notes">Field notes</a><a href="#platform-playbooks">Launch playbooks</a><Link href="/training">Training</Link></nav>
      <div className="food-header-actions"><Link href="/login">Log in</Link><Link href="/demo" className="food-button food-dark">Try the demo <ArrowUpRight size={16} /></Link></div>
    </header>
    <main id="food-main">
      <section className="food-hero">
        <div className="food-hero-copy"><span className="food-kicker"><span />FOR THE LOVE OF SMALL BATCHES</span>
          <h1>Small batches.<br /><em>Big possibilities.</em></h1>
          <p>More time making what you love. Less time figuring out the rest. Imagine your next food business, digital product, community, or creator service.</p>
          <div className="food-hero-actions"><Link href="/demo" className="food-button food-coral">Take a little look <ArrowUpRight size={18} /></Link><a className="food-text-link" href="#try-batch">Try a practice order <ArrowDown size={16} /></a></div>
          <div className="food-demo-note"><Sparkles size={16} /><span>An interactive concept. No live orders, payments, or messages.</span></div>
          <div className="food-hand-note">Made for the makers, bakers<br />&amp; “one more batch” people.<span aria-hidden="true">↗</span></div>
        </div>
        <HeroProductExplorer />
      </section>
      <div className="food-ribbon"><span>YOUR KITCHEN. YOUR RHYTHM.</span><span>✳</span><span>LESS GUESSWORK. MORE GOOD FOOD.</span><span>✳</span><span>ONE BEAUTIFUL BATCH AT A TIME.</span></div>
      <FoodPlayground />
      <SocialStoreShowcase />
      <ProductUseCaseStudio />
      <PlatformPlaybooks />
      <TrainingPreview />
      <section id="how-it-works" className="food-section">
        <div className="food-section-heading"><span className="food-kicker">FROM YOUR KITCHEN TO THEIR WEEKEND</span><h2>A simple recipe for<br /><em>your next chapter.</em></h2><p>Explore the journey in our fictional bakery. Every step is yours to try, with none of the real-world commitments.</p></div>
        <div className="food-step-grid">{([
          ["01", "Make yourself at home.", "Give your storefront a name and a story. Let people see the maker behind the menu.", Store, "brand"],
          ["02", "Put your next batch out there.", "Explore a menu, set a sample drop status, and choose a pickup window.", Clock3, "drops"],
          ["03", "Watch it come together.", "Place a simulated order and see the inventory and sales numbers change.", Heart, "storefront"],
          ["04", "Make, pack, and pass it on.", "Turn those sample orders into a prep list. Mark them packed, then collected.", ChefHat, "kitchen"]
        ] as const).map(([number, title, copy, Icon, tab]) => <Link key={number} href={`/demo?tab=${tab}`} className="food-step"><div><span>{number}</span><Icon size={28} /></div><h3>{title}</h3><p>{copy}</p><span className="food-step-arrow">Try this step <ArrowUpRight size={16} /></span></Link>)}</div>
      </section>
      <section id="possibilities" className="food-section food-features"><div className="food-section-heading"><span className="food-kicker">A LITTLE LESS ADMIN. A LOT MORE POSSIBILITY.</span><h2>All the moving pieces.<br /><em>One lovely little place.</em></h2></div>
        <div className="food-feature-grid">{features.map(([Icon, title, copy, tab]) => <Link className="food-feature" key={title} href={`/demo?tab=${tab}`}><span className="food-feature-icon"><Icon size={24} /></span><h3>{title}</h3><p>{copy}</p><span className="food-text-link">Explore the concept <ArrowUpRight size={16} /></span></Link>)}</div>
      </section>
      <FoodBatchCalculator />
      <section id="field-notes" className="food-section food-learn"><div className="food-section-heading"><span className="food-kicker">FIELD NOTES FOR YOUR FOOD BUSINESS</span><h2>Good food is the start.<br /><em>Keep growing from there.</em></h2><p>Six themes to think through, with original planning prompts in the demo. These are ideas to explore, not automated marketing services.</p></div>
        <div className="food-chapter-grid">{chapters.map(([number, title, category, copy, tab]) => <Link href={`/demo?tab=${tab}`} className="food-chapter" key={number}><span>{number} / {category}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={20} /></Link>)}</div>
        <p className="food-source-note">Six original planning themes for independent food businesses. Explore at your own pace.</p>
      </section>
      <section className="food-cta"><span className="food-kicker">YOUR NEXT GOOD THING STARTS SMALL</span><h2>Let’s imagine<br /><em>your next batch.</em></h2><Link className="food-button food-dark" href="/demo">Explore the interactive demo <ArrowUpRight size={18} /></Link><p>Fictional bakery. Real interactions. Nothing charged or sent.</p></section>
      <FoodFaq />
      <FoodPhotoCredits />
    </main>
    <footer className="food-footer"><Link className="food-brand" href="/"><SocialDeskLogo /></Link><p>Built around good food &amp; good connections.</p><div><Link href="/demo">Food demo</Link><Link href="/organizations">CRM workspace</Link><a href="#field-notes">Field notes</a><Link href="/training">Training</Link></div><small>Original concept · Demo commerce only · © {new Date().getFullYear()} SocialDesk</small></footer>
  </div>;
}
