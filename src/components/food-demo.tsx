"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ChefHat, Clock3, Heart, MessageCircle, PackageCheck, Plus, RotateCcw, Search, ShoppingBag, Sparkles, Store, Target, TrendingUp } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import { advanceDemoOrder, cartTotal, demoMoney, demoPickups, demoSummary, pickupCapacity, placeDemoOrder, unitsOrdered } from "@/lib/food-demo";
import { initialStoreDemo, resolveStoreSelection, storeDemoUrl, storeTemplates, type SocialPlatform, type StoreCategory } from "@/lib/social-stores";
import { planGrowthIdea, repeatDemoPurchase, type GrowthGoal, type GrowthIdea, type RetentionPlan } from "@/lib/social-growth";
import { FoodPhoto, FoodPhotoCredits } from "./food-photo";
import { FoodChannelDirectory, SocialProfile, StoreArtwork, StoreProductVisual, StoreSelector } from "./social-storefront";
import { SocialGrowthHub } from "./social-growth-hub";
import { ProductUseCaseStudio } from "./product-use-cases";
import { findProductUseCase } from "@/lib/product-use-cases";
import { useStoreState } from "./use-store-state";

const sections = [
  { id: "storefront", label: "Storefront", icon: Store }, { id: "brand", label: "Your brand", icon: Sparkles },
  { id: "drops", label: "Drops", icon: Clock3 }, { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "kitchen", label: "Kitchen", icon: ChefHat }, { id: "insights", label: "Insights", icon: TrendingUp },
  { id: "marketing", label: "Marketing", icon: MessageCircle }, { id: "loyalty", label: "Loyalty", icon: Heart },
  { id: "growth", label: "Growth plan", icon: Target }, { id: "search", label: "Social search", icon: Search },
  { id: "retention", label: "Retention", icon: Heart }, { id: "channels", label: "Food channels", icon: Store }
] as const;
type Section = typeof sections[number]["id"];
const validSection = (tab?: unknown): Section => sections.find(section => section.id === tab)?.id ?? "storefront";
const sampleAnnouncement = (category: StoreCategory) => category === "food" ? "Our next small batch is almost here. Take a peek at the Saturday menu." : `Explore ${storeTemplates[category].release}. A fictional preview, not a live announcement.`;

export function FoodDemo({ initialTab, initialStore, initialPlatform, initialCase }: { initialTab?: unknown; initialStore?: unknown; initialPlatform?: unknown; initialCase?: unknown }) {
  const initial = resolveStoreSelection(initialStore, initialPlatform);
  const [category, setCategory] = useState(initial.category);
  const [platform, setPlatform] = useState(initial.platform);
  const template = storeTemplates[category];
  const demoProducts = template.products;
  const sectionLabel = (section: typeof sections[number]) => section.id === "kitchen" && category !== "food" ? "Fulfillment" : section.label;
  const requestedCase = findProductUseCase(initialCase);
  const [selectionWarning, setSelectionWarning] = useState([initial.warning, initialTab !== undefined && !sections.some(section => section.id === initialTab) ? "That demo section is unavailable. The storefront is shown instead." : "", initialCase !== undefined && (!requestedCase || requestedCase.store !== initial.category) ? "That product use case is unavailable for this store. The standard scenario library is shown instead." : ""].filter(Boolean).join(" "));
  const [tab, setTab] = useState<Section>(validSection(initialTab));
  const [state, setState] = useStoreState(category, initialStoreDemo);
  const [cart, setCart] = useStoreState<Record<string, number>>(category, () => ({}));
  const [pickup, setPickup] = useStoreState<string>(category, () => demoPickups[0]);
  const [brand, setBrand] = useStoreState(category, value => storeTemplates[value].brand);
  const [brandDraft, setBrandDraft] = useStoreState(category, value => storeTemplates[value].brand);
  const [story, setStory] = useStoreState(category, value => storeTemplates[value].story);
  const [storyDraft, setStoryDraft] = useStoreState(category, value => storeTemplates[value].story);
  const [dropTitle, setDropTitle] = useStoreState(category, value => storeTemplates[value].release);
  const [subscriber, setSubscriber] = useStoreState(category, () => false);
  const [consent, setConsent] = useStoreState(category, () => false);
  const [waitlist, setWaitlist] = useStoreState<string[]>(category, () => []);
  const [code, setCode] = useStoreState(category, () => "");
  const [discounted, setDiscounted] = useStoreState(category, () => false);
  const [announcement, setAnnouncement] = useStoreState(category, sampleAnnouncement);
  const [previewMessage, setPreviewMessage] = useStoreState(category, () => "");
  const [campaign, setCampaign] = useStoreState(category, () => "Neighborhood poster");
  const [campaigns, setCampaigns] = useStoreState<string[]>(category, () => []);
  const [growthIdeas, setGrowthIdeas] = useStoreState<GrowthIdea[]>(category, () => []);
  const [growthGoal, setGrowthGoal] = useStoreState<GrowthGoal>(category, () => "audience");
  const [retentionPlans, setRetentionPlans] = useStoreState<RetentionPlan[]>(category, () => []);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resetting, setResetting] = useState(false);
  const summary = demoSummary(state, demoProducts);
  const total = cartTotal(cart, discounted, demoProducts);
  const activeSection = sections.find(section => section.id === tab);
  if (!activeSection) throw new Error("That demo section is unavailable.");
  const statusLabel = (status: "confirmed" | "packed" | "collected") => template.physical || status === "confirmed" ? status : status === "packed" ? "ready" : "completed";
  function selectStore(next: StoreCategory, style: SocialPlatform = platform) {
    setCategory(next); setPlatform(style); setTab("storefront"); setSelectionWarning(""); setMessage(""); setError(""); setResetting(false);
    history.replaceState(null, "", storeDemoUrl(next, style));
  }
  function navigate(next: Section) {
    setTab(next); setMessage(""); setError(""); setSelectionWarning(""); setResetting(false);
    history.replaceState(null, "", storeDemoUrl(category, platform, next));
  }
  function action(fn: () => void) {
    setError(""); setMessage("");
    try { fn(); } catch (error) { setError(error instanceof Error ? error.message : "The demo action failed. Try resetting the demo."); }
  }
  function reset() {
    if (!resetting) { setResetting(true); return; }
    setState(initialStoreDemo(category)); setCart({}); setPickup(demoPickups[0]); setBrand(template.brand); setBrandDraft(template.brand);
    setStory(template.story); setStoryDraft(template.story);
    setDropTitle(template.release); setSubscriber(false); setConsent(false); setWaitlist([]); setCode(""); setDiscounted(false);
    setAnnouncement(sampleAnnouncement(category)); setPreviewMessage("");
    setGrowthIdeas([]); setGrowthGoal("audience"); setRetentionPlans([]);
    setCampaign("Neighborhood poster"); setCampaigns([]); setError(""); setMessage("Demo reset. Original fictional samples restored."); setResetting(false);
  }
  return <div className="food-shell food-demo-shell">
    <header className="food-header"><Link href="/" className="food-brand"><SocialDeskLogo /></Link><Link href="/" className="food-back"><ArrowLeft size={16} />Back to the story</Link><Link className="food-button food-dark" href="/organizations">Open CRM <ArrowUpRight size={16} /></Link></header>
    <div className="food-simulation-banner"><Sparkles size={16} /><strong>INTERACTIVE DEMO</strong><span>Fictional data. No live orders, payments, reservations, or messages. Changes stay in this page and reset on refresh.</span></div>
    <div className="food-demo-layout">
      <aside className="food-demo-sidebar"><div className="food-demo-business"><span className="food-bakery-mark">{category === "food" ? <ChefHat size={28} /> : <Store size={28} />}</span><strong>{brand}</strong><small>Fictional {template.label.toLowerCase()} · USD demo</small></div>
        <nav aria-label={category === "food" ? "Food demo sections" : "Store demo sections"}>{sections.map(section => <button key={section.id} onClick={() => navigate(section.id)} className={tab === section.id ? "is-selected" : ""} aria-pressed={tab === section.id}><section.icon size={18} />{sectionLabel(section)}{section.id === "orders" && <span>{summary.orders}</span>}</button>)}</nav>
        <div className="food-demo-sidebar-note"><SproutNote /><p>A safe place to try things.<br />No customer data is used.</p></div>
        <button className="food-reset" onClick={reset}><RotateCcw size={15} />{resetting ? "Confirm reset demo" : "Reset demo"}</button>
        {resetting && <button className="food-reset" onClick={() => setResetting(false)}>Cancel reset</button>}
        {resetting && <small>Only this {template.label.toLowerCase()} example will reset.</small>}
      </aside>
      <main className="food-demo-main">
        <div className="food-demo-title"><div><span className="food-kicker">A LITTLE LOOK AT WHAT COULD BE</span><h1>{sectionLabel(activeSection)}<span className="food-demo-pill">SIMULATION</span></h1></div><span className="food-demo-status"><i />{state.drop === "open" ? "Sample drop open" : state.drop === "scheduled" ? "Sample drop scheduled" : "Sample drop closed"}</span></div>
        {selectionWarning && <div role="alert" className="food-feedback food-error">{selectionWarning}</div>}
        {error && <div role="alert" className="food-feedback food-error">{error}</div>}
        {message && <div role="status" className="food-feedback"><Check size={17} />{message}</div>}

        {tab === "storefront" && <><StoreSelector category={category} platform={platform} onCategory={selectStore} onPlatform={value => selectStore(category, value)} /><div className="food-shop-layout"><section className="food-shop">
          <SocialProfile category={category} platform={platform} brand={brand} story={story} />
          <div className="food-shop-drop"><div><span className="food-kicker">THIS WEEK&apos;S SAMPLE RELEASE</span><h2>{state.title}</h2><p>{template.physical ? "Sample pickup: Saturday, two neighborhood windows." : "Practice fulfillment windows only. No digital delivery, licenses, or appointment bookings are created."} All prices are fictional USD amounts.</p></div><span className="food-demo-status">{state.drop}</span></div>
          <div className="food-menu">{demoProducts.map((product, index) => {
            const available = product.capacity - unitsOrdered(state, product.id);
            return <article className={`food-menu-item food-art-${product.foodArt ?? category}`} key={product.id}><div className="food-menu-art"><StoreProductVisual category={category} index={index} /><span>{available ? `${available} left in demo` : "Sample sold out"}</span></div><div className="food-menu-info"><h3>{product.name}</h3><p>{product.detail}</p><strong>{demoMoney(product.price)}</strong>
              <label>Quantity<input aria-label={`Quantity for ${product.name}`} type="number" min="0" max={available} step="1" value={cart[product.id] ?? 0} disabled={state.drop !== "open" || available === 0} onChange={event => {
                const quantity = Number(event.target.value);
                setCart(previous => ({ ...previous, [product.id]: quantity }));
              }} /></label>
              {available === 0 && <button className="food-text-link" disabled={waitlist.includes(product.id)} onClick={() => { setWaitlist(previous => [...previous, product.id]); setMessage("Added to the simulated waitlist only. No contact details collected or alerts sent."); }}>{waitlist.includes(product.id) ? "On demo waitlist" : "Join demo waitlist"}</button>}
            </div></article>;
          })}</div>
          <div className="food-subscribe"><Heart size={24} /><div><h3>A little something to look forward to.</h3><p>{128 + Number(subscriber)} fictional subscribers. No phone number or real subscription needed.</p><label><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} />I understand this only simulates an opt-in.</label></div><button className="food-button food-light" disabled={!consent || subscriber} onClick={() => { setSubscriber(true); setMessage("Demo subscription added. No texts will be sent."); }}>{subscriber ? "Subscribed in demo" : "Try subscribing"}</button></div>
        </section><aside id="demo-basket" className="food-basket food-panel"><span className="food-kicker">A PRACTICE RUN</span><h2>Your demo basket</h2><p>No checkout or payment provider is connected.</p>
          <div className="food-basket-items">{demoProducts.filter(p => (cart[p.id] ?? 0) > 0).map(p => <div key={p.id}><span>{cart[p.id]} × {p.name}</span><strong>{demoMoney(p.price * cart[p.id])}</strong></div>)}{!Object.values(cart).some(q => q > 0) && <p>Add a little something from the menu.</p>}</div>
          <label>Sample pickup window<select value={pickup} onChange={event => setPickup(event.target.value)}>{demoPickups.map(slot => <option key={slot} value={slot}>{slot} ({pickupCapacity - state.orders.filter(o => o.pickup === slot).length} slots left)</option>)}</select></label>
          <label>Demo discount code<input value={code} onChange={event => { setCode(event.target.value); setDiscounted(false); }} placeholder="Try LOCAL10" maxLength={30} /></label><button className="food-text-link" onClick={() => action(() => {
            if (code.trim().toUpperCase() !== "LOCAL10") throw new Error("Use LOCAL10 for the sample 10% discount.");
            setDiscounted(true); setMessage("Demo discount applied. No real promotion has been created.");
          })}>Apply demo discount</button>
          {discounted && <p className="food-discount">Sample discount: 10% off</p>}
          <div className="food-basket-total"><span>Simulated total</span><strong>{demoMoney(total)}</strong></div>
          <p>Tax, tips, fees, payment processing, and inventory holds are not simulated.</p>
          <button className="food-button food-coral" onClick={() => action(() => {
            const next = placeDemoOrder(state, cart, pickup, discounted, demoProducts);
            setState(next); setCart({}); setCode(""); setDiscounted(false);
            setMessage(`${next.orders[0].id} added to this demo only. No payment taken. Find it in Orders and ${category === "food" ? "Kitchen" : "Fulfillment"}.`);
          })}>Place simulated order <ArrowUpRight size={17} /></button>
        </aside></div></>}

        {tab === "brand" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">START WITH YOUR STORY</span><h2>A storefront that feels like you.</h2><p>Try a name and a short introduction. These changes update this demo, not your actual organization.</p><form onSubmit={event => { event.preventDefault(); action(() => {
          if (!brandDraft.trim() || !storyDraft.trim()) throw new Error("Add both a sample business name and a short story.");
          setBrand(brandDraft.trim()); setStory(storyDraft.trim()); setMessage("Demo brand updated. Open Storefront to preview it.");
        }); }}><label>Sample business name<input value={brandDraft} onChange={e => setBrandDraft(e.target.value)} maxLength={80} required /></label><label>Your short story<textarea value={storyDraft} onChange={e => setStoryDraft(e.target.value)} maxLength={240} required rows={3} /></label><button className="food-button food-coral">Update demo brand <Check size={17} /></button></form></section><section className="food-brand-preview">{category === "food" ? <FoodPhoto kind="loaf" /> : <StoreArtwork category={category} />}<span>YOUR BUSINESS. YOUR STORY.</span><h2>{brand}</h2><p>{story}</p></section></div>}

        {tab === "drops" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">ONE BATCH AT A TIME</span><h2>Your next little release.</h2><p>This is a manual lifecycle simulation, not a calendar or scheduled background job.</p><form onSubmit={event => { event.preventDefault(); action(() => {
          if (!dropTitle.trim()) throw new Error("Give your sample drop a name.");
          setState(previous => ({ ...previous, title: dropTitle.trim() })); setMessage("Sample drop name updated.");
        }); }}><label>Sample drop name<input value={dropTitle} onChange={e => setDropTitle(e.target.value)} required maxLength={100} /></label><button className="food-button food-light">Save sample name</button></form><label>Simulated ordering status<select value={state.drop} onChange={e => {
          const value = e.target.value;
          if (value === "open" || value === "scheduled" || value === "closed") setState(previous => ({ ...previous, drop: value }));
        }}><option value="scheduled">Scheduled</option><option value="open">Open</option><option value="closed">Closed</option></select></label><p>Only Open accepts simulated orders. No countdown, real reservation, or scheduled opening is running.</p></section>
          <section className="food-panel"><h2>Small batches, clear boundaries.</h2><p>Stock decreases only after a successful simulated order.</p>{demoProducts.map(p => <div className="food-data-row" key={p.id}><span>{p.name}<small>{unitsOrdered(state, p.id)} ordered / {p.capacity} sample capacity</small></span><strong>{p.capacity - unitsOrdered(state, p.id)} left</strong></div>)}<h3>Sample pickup capacity</h3>{demoPickups.map(slot => <div className="food-data-row" key={slot}><span>{slot}</span><strong>{state.orders.filter(o => o.pickup === slot).length} / {pickupCapacity}</strong></div>)}</section></div>}

        {tab === "orders" && <section className="food-panel"><div className="food-panel-heading"><div><h2>Every order, a little connection.</h2><p>Fictional orders only. Totals are not receipts or proof of payment.</p></div><span className="food-demo-pill">{summary.orders} DEMO ORDERS</span></div><div className="food-order-list">{state.orders.map(order => <article key={order.id}><div><strong>{order.id}</strong><small>{order.customer}</small></div><div><span>{order.pickup}</span><small>{demoProducts.filter(p => order.items[p.id]).map(p => `${order.items[p.id]} × ${p.name}`).join(" · ")}</small></div><strong>{demoMoney(order.total)}</strong><span className={`food-order-status ${order.status}`}>{statusLabel(order.status)}</span></article>)}</div></section>}

        {tab === "kitchen" && <><div className="food-demo-columns"><section className="food-panel"><ChefHat size={28} /><h2>{category === "food" ? "A prep list, not a guessing game." : "A clear sample fulfillment list."}</h2><p>Total units ordered for this sample release, including ready and completed orders.</p>{demoProducts.map(p => <div className="food-data-row" key={p.id}><span>{p.name}</span><strong>{unitsOrdered(state, p.id)} units</strong></div>)}<button className="food-button food-light food-print-button" onClick={() => window.print()}>{category === "food" ? "Print sample prep list" : "Print sample fulfillment list"}</button></section><section className="food-panel"><PackageCheck size={28} /><h2>{category === "food" ? "From the oven to out the door." : "From confirmed to completed."}</h2><p>{template.physical ? "Progress each fictional order from confirmed to packed to collected." : "Progress each fictional order from confirmed to ready to completed. No real download or booking is created."}</p>{state.orders.filter(o => o.status !== "collected").map(order => <div className="food-packing-row" key={order.id}><div><strong>{order.id} · {order.customer}</strong><small>{order.pickup}</small><small>{demoProducts.filter(p => order.items[p.id]).map(p => `${order.items[p.id]} × ${p.name}`).join(" · ")}</small></div><button className="food-button food-light" onClick={() => action(() => {
            setState(advanceDemoOrder(state, order.id));
            setMessage(`${order.id} marked ${statusLabel(order.status === "confirmed" ? "packed" : "collected")} in the demo.`);
          })}>{order.status === "confirmed" ? template.physical ? "Mark packed" : "Mark ready" : template.physical ? "Mark collected" : "Mark completed"}</button></div>)}{state.orders.every(o => o.status === "collected") && <p>All sample orders completed.</p>}</section></div></>}

        {tab === "insights" && <><div className="food-demo-stats">{[
          ["Simulated order value", demoMoney(summary.sales)], ["Sample orders", summary.orders], ["Items ordered", summary.items], [template.physical ? "Ready for pickup" : "Ready for completion", summary.ready]
        ].map(([label, value]) => <section key={String(label)} className="food-panel"><span>{label}</span><strong>{value}</strong><small>Fictional demo data · USD</small></section>)}</div><div className="food-demo-columns"><section className="food-panel"><h2>What’s finding its people?</h2><p>Sample units by product. Placing an order updates this chart.</p>{demoProducts.map(p => <div className="food-product-bar" key={p.id}><div><span>{p.name}</span><strong>{unitsOrdered(state, p.id)}</strong></div><progress value={unitsOrdered(state, p.id)} max={p.capacity} /></div>)}</section><section className="food-panel"><h2>Your neighborhood rhythm.</h2><p>Sample pickup demand. These are counts, not customer locations.</p>{demoPickups.map(slot => <div className="food-data-row" key={slot}><span>{slot}</span><strong>{state.orders.filter(o => o.pickup === slot).length} orders</strong></div>)}<div className="food-feedback">Live revenue, payment settlement, customer cohorts, location analytics, and taxes need production integrations.</div></section></div></>}

        {tab === "marketing" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">A WARM LITTLE HELLO</span><h2>Write it. Preview it. Nothing sent.</h2><p>A sample announcement, not a connected SMS inbox or social publishing tool.</p><label>Sample announcement<textarea value={announcement} onChange={e => setAnnouncement(e.target.value)} maxLength={320} rows={4} /></label><button className="food-button food-coral" onClick={() => action(() => {
          if (!announcement.trim()) throw new Error("Write a sample announcement before previewing.");
          setPreviewMessage(announcement.trim()); setMessage("Preview generated locally. No message was sent.");
        })}>Preview announcement <MessageCircle size={16} /></button>{previewMessage && <div className="food-message-preview"><strong>{brand} · NOT SENT</strong><p>{previewMessage}</p><small>Consent, opt-out, delivery, and regional messaging compliance are not implemented.</small></div>}
          <h3>Make each post purposeful.</h3><p>Plan a process tip, a behind-the-scenes moment, your maker story, or an invitation to your next drop. Social posting remains manual and outside this demo.</p></section>
          <section className="food-panel"><span className="food-kicker">MEET THEM WHERE THEY ARE</span><h2>Your next growth experiment.</h2><p>Keep a local planning list for posters, neighborhood partnerships, social ideas, or press outreach. No tracking links or QR scans are generated.</p><form onSubmit={event => { event.preventDefault(); action(() => {
            if (!campaign.trim()) throw new Error("Name your sample marketing experiment.");
            if (campaigns.includes(campaign.trim())) throw new Error("That experiment is already on your demo list.");
            setCampaigns(previous => [...previous, campaign.trim()]); setCampaign(""); setMessage("Experiment added to this page only.");
          }); }}><label>Experiment name<input value={campaign} onChange={e => setCampaign(e.target.value)} maxLength={100} required /></label><button className="food-button food-light"><Plus size={16} />Add planning idea</button></form>{campaigns.map((idea, i) => <div className="food-data-row" key={idea}><span>{String(i + 1).padStart(2, "0")} · {idea}</span><button aria-label={`Remove ${idea}`} className="food-text-link" onClick={() => setCampaigns(previous => previous.filter(c => c !== idea))}>Remove</button></div>)}
          <div className="food-feedback">A full marketing toolkit would need consent records, campaign attribution, scan analytics, approved social APIs, and an actual messaging provider.</div></section></div>}

        {tab === "loyalty" && <div className="food-demo-columns"><section className="food-panel"><Heart size={28} /><h2>Good things bring people back.</h2><p>Illustrative loyalty card. No customer accounts, redeemable points, or balances are created.</p><div className="food-loyalty-card"><span>{category === "food" ? "SUNDAY REGULARS" : `${brand.toUpperCase()} REGULARS`} · SAMPLE CARD</span><h3>One lovely ritual.</h3><div aria-label={`${Math.min(summary.orders, 6)} of 6 illustrative stamps`}>{Array.from({ length: 6 }, (_, i) => <span key={i} className={i < summary.orders ? "stamped" : ""}><Heart size={22} /></span>)}</div><small>Demo stamps follow total sample orders, not real customer purchases.</small></div><p>Try <strong>LOCAL10</strong> in the demo basket for a sample discount. Loyalty redemption and gift cards remain future production work.</p><button className="food-button food-light" onClick={() => navigate("storefront")}>Try the sample discount <ArrowUpRight size={16} /></button></section><section className="food-panel"><span className="food-kicker">FICTIONAL KIND WORDS</span><h2>A little neighborhood love.</h2><blockquote>{category === "food" ? "“The kind of loaf you plan your Saturday around.”" : "“A thoughtfully presented collection worth exploring.”"}<footer>Alex · fictional review, not a real testimonial</footer></blockquote><blockquote>{category === "food" ? "“Came for the buns. Stayed for the slow mornings.”" : "“A helpful little discovery for my next project.”"}<footer>Sam · fictional review, not a real testimonial</footer></blockquote><p>Review collection, moderation, gift-card issuance, refunds, and payout processing are not connected in this demo.</p></section></div>}
        {(tab === "growth" || tab === "search" || tab === "retention") && <SocialGrowthHub view={tab} category={category} platform={platform} state={state} ideas={growthIdeas} onIdeas={setGrowthIdeas} goal={growthGoal} onGoal={setGrowthGoal} plans={retentionPlans} onPlans={setRetentionPlans} pickup={pickup} onPickup={setPickup} onRepeat={customer => setState(repeatDemoPurchase(state, demoProducts, customer, pickup))} run={action} notify={setMessage} />}
        {tab === "growth" && <ProductUseCaseStudio key={category} embedded initialCase={requestedCase?.store === category ? requestedCase.id : undefined} />}
        {tab === "channels" && <FoodChannelDirectory ideas={growthIdeas} onPlan={channel => action(() => { setGrowthIdeas(planGrowthIdea(growthIdeas, `channel-${channel.id}`)); setMessage(`${channel.name} added to this store's local growth plan. No integration enabled.`); })} onPreview={value => selectStore("food", value)} />}
        {category === "food" && <FoodPhotoCredits />}
      </main>
    </div>
  </div>;
}

function SproutNote() { return <span aria-hidden="true">✳</span>; }
