"use client";

import { useState } from "react";
import { ArrowRight, Check, Heart, Plus, Search, Sparkles, Target, TrendingUp } from "lucide-react";
import { demoMoney, demoPickups, type FoodDemoState } from "@/lib/food-demo";
import { addCustomGrowthIdea, changeGrowthIdea, growthCalendar, growthGoals, isGrowthGoal, isRetentionGoal, planGrowthIdea, planRetentionAction, retentionCustomers, retentionGoals, retentionLabels, reviewRetentionPlan, searchSocialLibrary, socialLibrary, type GrowthGoal, type GrowthIdea, type RetentionGoal, type RetentionPlan, type RetentionSegment, type SocialEntryKind } from "@/lib/social-growth";
import { isSocialPlatform, isStoreCategory, platformDetails, socialPlatforms, storeCategories, storeTemplates, type SocialPlatform, type StoreCategory } from "@/lib/social-stores";
import { StoreArtwork } from "./social-storefront";

type Props = {
  view: "growth" | "search" | "retention"; category: StoreCategory; platform: SocialPlatform; state: FoodDemoState;
  ideas: GrowthIdea[]; onIdeas: (ideas: GrowthIdea[]) => void; goal: GrowthGoal; onGoal: (goal: GrowthGoal) => void;
  plans: RetentionPlan[]; onPlans: (plans: RetentionPlan[]) => void; pickup: string; onPickup: (pickup: string) => void;
  onRepeat: (customer: string) => void; run: (fn: () => void) => void; notify: (message: string) => void;
};

export function SocialGrowthHub({ view, category, platform, state, ideas, onIdeas, goal, onGoal, plans, onPlans, pickup, onPickup, onRepeat, run, notify }: Props) {
  const [query, setQuery] = useState("");
  const [searchPlatform, setSearchPlatform] = useState<SocialPlatform | "all">("all");
  const [searchCategory, setSearchCategory] = useState<StoreCategory | "all">("all");
  const [kind, setKind] = useState<SocialEntryKind | "all">("all");
  const [minimum, setMinimum] = useState(0);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [segment, setSegment] = useState<RetentionSegment | "all">("all");
  const [retentionGoal, setRetentionGoal] = useState<RetentionGoal>("thank-you");
  const customers = retentionCustomers(state);
  function act(fn: () => void, message: string) { run(() => { fn(); notify(message); }); }
  function save(id: string) { act(() => onIdeas(planGrowthIdea(ideas, id)), "Idea added to this store's local growth plan. Nothing published or sent."); }
  const template = storeTemplates[category];

  if (view === "growth") return <section className="social-growth-view" aria-label="Social growth planning">
    <div className="social-tool-intro"><span className="food-kicker"><Target size={15} />MAKE EACH POST PURPOSEFUL</span><h2>A plan for your next growth moment.</h2><p>Original planning prompts for {template.brand}. These are experiments to plan, not guaranteed sales or automated publishing.</p></div>
    <div className="social-growth-journey" aria-label="Illustrative growth journey">{["Be discovered", "Be useful", "Invite a visit", "Make buying clear", "Earn a return"].map((label, index) => <div key={label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong>{index < 4 && <ArrowRight size={15} />}</div>)}</div>
    <div className="social-plan-stats"><div><span>Ideas in this store&apos;s plan</span><strong>{ideas.length}</strong></div><div><span>Marked tested locally</span><strong>{ideas.filter(idea => idea.done).length}</strong></div><div><span>Sample store orders</span><strong>{state.orders.length}</strong></div></div>
    <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">YOUR SEVEN-DAY PLANNING BOARD</span><h2>Start with one useful week.</h2><label>Growth planning goal<select value={goal} onChange={event => run(() => {
      if (!isGrowthGoal(event.target.value)) throw new Error("Choose a supported growth goal.");
      onGoal(event.target.value);
    })}>{Object.entries(growthGoals).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><p>{platformDetails[platform].label} style: {platformDetails[platform].prompt}</p>
      <div className="social-calendar">{growthCalendar(goal).map(item => <article key={item.day}><span>{item.day}</span><div><h3>{item.title}</h3><p>{item.notes}</p></div><button className="food-text-link" disabled={ideas.some(idea => idea.id === item.id)} onClick={() => save(item.id)}>{ideas.some(idea => idea.id === item.id) ? "Planned" : "Add to plan"}</button></article>)}</div>
    </section><section className="food-panel"><span className="food-kicker">YOUR LOCAL GROWTH PLAN</span><h2>Small experiments, clear next steps.</h2><p>Planning status only. Marking an idea tested does not post content or verify results.</p><form onSubmit={event => { event.preventDefault(); act(() => {
      onIdeas(addCustomGrowthIdea(ideas, title, notes)); setTitle(""); setNotes("");
    }, "Custom experiment added locally."); }}><label>Growth experiment title<input value={title} onChange={event => setTitle(event.target.value)} maxLength={80} required /></label><label>Growth experiment notes<textarea value={notes} onChange={event => setNotes(event.target.value)} maxLength={240} rows={3} required /></label><button className="food-button food-light"><Plus size={16} />Add growth experiment</button></form>
      {!ideas.length && <p className="social-empty">Your plan is empty. Add a calendar prompt, save a social-search result, or review a food channel.</p>}
      <div className="social-saved-plan">{ideas.map(idea => <article key={idea.id}><span className={idea.done ? "social-plan-done" : ""}>{idea.done ? <Check size={17} /> : <Sparkles size={17} />}</span><div><h3>{idea.title}</h3><p>{idea.notes}</p><div><button className="food-text-link" onClick={() => act(() => onIdeas(changeGrowthIdea(ideas, idea.id)), "Local experiment status updated.")}>{idea.done ? "Reopen experiment" : "Mark tested"}</button><button className="food-text-link" aria-label={`Remove growth idea ${idea.title}`} onClick={() => act(() => onIdeas(changeGrowthIdea(ideas, idea.id, true)), "Idea removed from this local plan.")}>Remove</button></div></div></article>)}</div>
    </section></div><div className="food-feedback">The order count is fictional store activity, not social attribution. No real reach, clicks, followers, campaign ROI, or publishing data is collected.</div>
  </section>;

  if (view === "search") {
    const results = searchSocialLibrary(query, searchPlatform, searchCategory, kind, minimum);
    return <section className="social-search-view" aria-label="Sample social media search"><div className="social-tool-intro"><span className="food-kicker"><Search size={15} />A SAFE PLACE TO EXPLORE IDEAS</span><h2>Search the sample social library.</h2><p>Fictional posts, creators, and communities. This does not search live networks, scrape profiles, or collect contact details.</p></div>
      <div className="social-search-controls"><label>Social search keyword<input type="search" value={query} onChange={event => setQuery(event.target.value)} maxLength={120} placeholder="Try bakery, handmade, or #templates" /></label><label>Search social platform<select value={searchPlatform} onChange={event => run(() => {
        const value = event.target.value;
        if (value !== "all" && !isSocialPlatform(value)) throw new Error("Choose a supported sample platform.");
        setSearchPlatform(value);
      })}><option value="all">All six platforms</option>{socialPlatforms.map(value => <option key={value} value={value}>{platformDetails[value].label}</option>)}</select></label><label>Search business category<select value={searchCategory} onChange={event => run(() => {
        const value = event.target.value;
        if (value !== "all" && !isStoreCategory(value)) throw new Error("Choose a supported sample business category.");
        setSearchCategory(value);
      })}><option value="all">All business categories</option>{storeCategories.map(value => <option key={value} value={value}>{storeTemplates[value].label}</option>)}</select></label><label>Sample content type<select value={kind} onChange={event => run(() => {
        const value = event.target.value;
        if (value !== "all" && value !== "post" && value !== "creator" && value !== "community") throw new Error("Choose a supported sample content type.");
        setKind(value);
      })}><option value="all">All content types</option><option value="post">Posts</option><option value="creator">Creators</option><option value="community">Communities</option></select></label></div>
      <div className="social-search-summary"><label>Minimum sample interactions: {minimum}<input type="range" min={0} max={300} step={10} value={minimum} onChange={event => setMinimum(Number(event.target.value))} /></label><button className="food-button food-light" onClick={() => { setQuery(""); setSearchPlatform("all"); setSearchCategory("all"); setKind("all"); setMinimum(0); }}>Clear social filters</button><span>{results.length} of {socialLibrary.length} fictional examples</span></div>
      <div className="social-search-grid">{results.map(entry => <article className="social-search-card" key={entry.id}><StoreArtwork category={entry.category} variant={entry.kind === "post" ? 0 : entry.kind === "creator" ? 1 : 2} /><div><span className="food-demo-pill">{platformDetails[entry.platform].label} · {entry.kind.toUpperCase()} · FICTIONAL</span><h3>{entry.title}</h3><p>{entry.caption}</p><span className="social-sample-count">{entry.interactions} sample interactions, not live engagement</span><button className="food-button food-light" disabled={ideas.some(idea => idea.id === entry.id)} onClick={() => save(entry.id)}>{ideas.some(idea => idea.id === entry.id) ? "In growth plan" : "Save growth idea"}<Plus size={15} /></button></div></article>)}</div>
      {!results.length && <div role="status" className="food-feedback">No fictional results match these filters. Clear the filters or try another keyword.</div>}
    </section>;
  }

  const filtered = customers.filter(customer => segment === "all" || customer.segment === segment);
  return <section className="social-retention-view" aria-label="Customer retention demo"><div className="social-tool-intro"><span className="food-kicker"><Heart size={15} />TURN A FIRST VISIT INTO A GOOD RITUAL</span><h2>Give them a reason to return.</h2><p>Segments are derived from this store&apos;s fictional orders. Purchase ages and consent flags are illustrative, not real customer tracking.</p></div>
    <div className="social-plan-stats"><div><span>Fictional customers</span><strong>{customers.length}</strong></div><div><span>Repeat sample buyers</span><strong>{customers.filter(customer => customer.purchases >= 2).length}</strong></div><div><span>Eligible sample opt-ins</span><strong>{customers.filter(customer => customer.consented).length}</strong></div></div>
    <div className="social-search-controls"><label>Customer segment<select value={segment} onChange={event => run(() => {
      const value = event.target.value;
      if (value !== "all" && !Object.hasOwn(retentionLabels, value)) throw new Error("Choose a supported sample customer segment.");
      setSegment(value as RetentionSegment | "all");
    })}><option value="all">All sample customers</option>{Object.entries(retentionLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label>Retention planning goal<select value={retentionGoal} onChange={event => run(() => {
      if (!isRetentionGoal(event.target.value)) throw new Error("Choose a supported retention goal.");
      setRetentionGoal(event.target.value);
    })}>{Object.entries(retentionGoals).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label>Sample return-purchase window<select value={pickup} onChange={event => onPickup(event.target.value)}>{demoPickups.map(value => <option key={value} value={value}>{value}</option>)}</select></label></div>
    <div className="food-demo-columns"><section className="food-panel"><h2>Know the next useful action.</h2><p>At risk: at least 30 sample days since purchase. VIP value: at least $100 in fictional lifetime orders. Repeat: two or more purchases, unless in a higher-priority segment.</p><div className="social-customer-list">{filtered.map(customer => <article key={customer.name}><div className="social-customer-avatar">{customer.name.charAt(0)}</div><div><h3>{customer.name}</h3><span className={`social-retention-badge social-retention-${customer.segment}`}>{retentionLabels[customer.segment]}</span><p>{customer.purchases} purchases · {demoMoney(customer.total)} sample value · {customer.ageDays} sample days ago</p><small>{customer.consented ? "Fictional opt-in: eligible for planning" : "Fictional opt-in: not eligible for outreach"}</small><div><button className="food-text-link" disabled={!customer.consented || plans.some(plan => plan.customer === customer.name && plan.goal === retentionGoal)} onClick={() => act(() => onPlans(planRetentionAction(plans, customers, customer.name, retentionGoal)), "Retention action planned locally. No message or reward was sent.")}>{plans.some(plan => plan.customer === customer.name && plan.goal === retentionGoal) ? "Action planned" : "Plan retention action"}</button><button className="food-text-link" onClick={() => act(() => onRepeat(customer.name), "Fictional return purchase added. Stock, order value, and customer segments updated locally.")}>Simulate return purchase</button></div></div></article>)}</div>{!filtered.length && <p role="status">No sample customers in this segment. Try All sample customers or simulate a return purchase.</p>}</section>
      <section className="food-panel"><span className="food-kicker">THOUGHTFUL FOLLOW-UP, NOT AUTOMATIC OUTREACH</span><h2>Your retention action plan.</h2><p>Planning only. No real contacts, SMS, email, rewards, or balances are created.</p>{!plans.length && <p className="social-empty">Choose an opted-in fictional customer and plan a follow-up.</p>}{plans.map(plan => <article className="social-retention-plan" key={plan.id}><Heart size={18} /><div><h3>{retentionGoals[plan.goal]}</h3><p>{plan.customer}</p><span>{plan.reviewed ? "Reviewed locally" : "Planned locally"} · NOT SENT</span><button className="food-text-link" onClick={() => act(() => onPlans(reviewRetentionPlan(plans, plan.id)), "Local retention review status updated.")}>{plan.reviewed ? "Undo review" : "Mark reviewed"}</button></div></article>)}
        <div className="food-feedback"><TrendingUp size={19} />A return purchase creates one real-in-the-demo order, not a real sale. Stock and pickup capacity still apply.</div>
      </section></div>
  </section>;
}
