"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChefHat, Heart, MessageCircle, Minus, Plus, RotateCcw, ShoppingBag, Sprout, TrendingUp } from "lucide-react";
import { advanceDemoOrder, batchProjection, cartTotal, demoMoney, demoPickups, demoProducts, demoSummary, initialFoodDemo, pickupCapacity, placeDemoOrder, unitsOrdered, type DemoProduct } from "@/lib/food-demo";
import { foodPhotos } from "@/lib/food-photos";
import { FoodPhoto } from "./food-photo";
import { Modal } from "./modal";

function ProductDetails({ product, onClose }: { product: DemoProduct; onClose: () => void }) {
  const photo = foodPhotos[product.art];
  return <Modal title={product.name} eyebrow="A FICTIONAL SMALL BATCH" onClose={onClose}>
    <div className="food-product-detail"><FoodPhoto kind={product.art} sizes="(max-width: 650px) 90vw, 600px" />
      <p>{product.detail} This is an illustrative sample product, not food offered for sale.</p><strong>{demoMoney(product.price)} <small>fictional USD price</small></strong>
      <p className="food-image-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.title}</a> by {photo.author}, <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>. Resized, WebP converted, and cropped with a color overlay.</p>
      <a href="#try-batch" className="food-button food-coral" onClick={onClose}>Try the practice menu <ArrowRight size={17} /></a>
    </div>
  </Modal>;
}

export function FoodShowcase() {
  const [product, setProduct] = useState(demoProducts[0]);
  const [viewing, setViewing] = useState(false);
  return <div className="food-hero-art food-photo-showcase" aria-label="Photographic preview of a fictional bakery workspace">
    <div className="food-orbit food-orbit-one" /><div className="food-orbit food-orbit-two" />
    <div className="food-art-label"><Sprout size={18} /> GOOD THINGS TAKE THEIR TIME</div>
    <div className="food-store-preview"><div className="food-preview-cover"><FoodPhoto kind={product.art} priority sizes="350px" /><span className="food-preview-seal">SUNDAY<br />&amp; SLOW</span></div>
      <div className="food-preview-body"><div className="food-preview-eyebrow">YOUR NEIGHBORHOOD MICROBAKERY</div><h2>{product.name}</h2><p>{product.detail}</p><div className="food-preview-drop"><span><i />Saturday bake · fictional USD menu</span><button onClick={() => setViewing(true)}>View product details <ArrowUpRight size={15} /></button></div></div>
    </div>
    <div className="food-floating food-order-float"><span className="food-float-icon"><Check size={19} /></span><div><strong>Try a little happy dance.</strong><small>Explore a practice order below.</small></div><span className="food-mini-star">✳</span></div>
    <div className="food-floating food-prep-float"><ChefHat size={20} /><strong>Your Saturday, sorted.</strong><span>Make. Pack. Share the good stuff.</span><div><span>{product.name}</span><b>{demoMoney(product.price)}</b></div><small>Illustrative storefront, not a live shop</small></div>
    <div className="food-love-stamp" aria-hidden="true">SMALL BATCH<br /><Heart size={25} />BIG HEART</div>
    <div className="food-photo-switcher" role="group" aria-label="Preview a sample product">{demoProducts.map((item, index) => <button key={item.id} aria-pressed={product.id === item.id} onClick={() => setProduct(item)}>{["Bread", "Buns", "Cookies"][index]}</button>)}</div>
    {viewing && <ProductDetails product={product} onClose={() => setViewing(false)} />}
  </div>;
}

const views = [
  { id: "shop", title: "Shop the drop", icon: ShoppingBag, tip: "Add a product, choose a pickup window, and place a practice order. No payment is taken." },
  { id: "kitchen", title: "Pack the batch", icon: ChefHat, tip: "Your sample order appears here. Mark it packed, then collected, to try the fulfillment flow." },
  { id: "insights", title: "See the numbers", icon: TrendingUp, tip: "Compare the updated order value, product quantities, and pickup demand. Everything is fictional." },
  { id: "marketing", title: "Preview a text", icon: MessageCircle, tip: "Write a fictional announcement and preview it. No contact details are collected and nothing is sent." }
] as const;
type View = typeof views[number]["id"];

export function FoodPlayground() {
  const [active, setActive] = useState<View>("shop");
  const [state, setState] = useState(initialFoodDemo);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [pickup, setPickup] = useState<string>(demoPickups[0]);
  const [discounted, setDiscounted] = useState(false);
  const [viewing, setViewing] = useState<DemoProduct | null>(null);
  const [guided, setGuided] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [draft, setDraft] = useState("A slower Saturday starts here. Our next small batch is ready for a little preview.");
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const summary = demoSummary(state);
  const step = views.findIndex(view => view.id === active);
  function action(fn: () => void) {
    setError(""); setMessage("");
    try { fn(); } catch (error) { setError(error instanceof Error ? error.message : "The playground action failed. Try resetting the playground."); }
  }
  function reset() {
    if (!resetting) { setResetting(true); return; }
    setState(initialFoodDemo); setCart({}); setPickup(demoPickups[0]); setDiscounted(false); setActive("shop"); setGuided(false); setResetting(false);
    setDraft("A slower Saturday starts here. Our next small batch is ready for a little preview."); setPreview(""); setError(""); setMessage("Original playground samples restored.");
  }
  return <section id="try-batch" className="food-section food-playground" aria-label="Interactive bakery playground">
    <div className="food-section-heading"><span className="food-kicker">DON&apos;T JUST READ ABOUT IT. GIVE IT A GO.</span><h2>A little practice.<br /><em>A lot of possibility.</em></h2><p>Be the shopper, then the maker. One sample order connects the menu, your kitchen, and the numbers.</p></div>
    <div className="food-play-shell">
      <div className="food-play-toolbar"><span className="food-demo-pill">LIVE PLAYGROUND · FICTIONAL DATA</span><div><button className="food-text-link" onClick={() => { setGuided(!guided); setActive("shop"); }}>{guided ? "End guided tour" : "Start guided tour"}</button><button className="food-text-link" onClick={reset}><RotateCcw size={14} />{resetting ? "Confirm reset playground" : "Reset playground"}</button>{resetting && <button className="food-text-link" onClick={() => setResetting(false)}>Cancel reset</button>}</div></div>
      <nav className="food-play-nav" aria-label="Playground views">{views.map(({ id, title, icon: Icon }) => <button key={id} aria-pressed={active === id} onClick={() => setActive(id)}><Icon size={20} />{title}<ArrowUpRight size={14} /></button>)}</nav>
      {guided && <div className="food-guide"><div><strong>Step {step + 1} of {views.length}</strong><p>{views[step].tip}</p></div><button className="food-button food-dark" onClick={() => {
        const next = views[step + 1];
        if (next) setActive(next.id); else { setGuided(false); setMessage("Tour complete. Keep experimenting, or open the full demo."); }
      }}>{step === views.length - 1 ? "Finish tour" : "Next step"}<ArrowRight size={15} /></button></div>}
      <div className="food-play-content">
        {error && <div role="alert" className="food-feedback food-error">{error}</div>}
        {message && <div role="status" className="food-feedback food-play-feedback"><Check size={16} />{message}</div>}
        {active === "shop" && <>
          <div className="food-play-heading"><div><span className="food-kicker">SUNDAY &amp; SLOW · PRACTICE MENU</span><h3>The slow Saturday bake</h3><p>Illustrative photos. Sample prices in USD. No real food is for sale.</p></div><button className="food-button food-light" aria-pressed={state.drop === "closed"} onClick={() => { setState(previous => ({ ...previous, drop: previous.drop === "open" ? "closed" : "open" })); setError(""); }}>{state.drop === "open" ? "Pause sample drop" : "Open sample drop"}</button></div>
          <div className="food-play-shop"><div className="food-play-menu">{demoProducts.map(product => {
            const available = product.capacity - unitsOrdered(state, product.id), quantity = cart[product.id] ?? 0;
            return <article className="food-play-card" key={product.id}><FoodPhoto kind={product.art} sizes="(max-width: 600px) 90vw, 300px" /><div><h4><button className="food-product-link" onClick={() => setViewing(product)}>{product.name}<ArrowUpRight size={15} /></button></h4><p>{product.detail}</p><strong>{demoMoney(product.price)}</strong><small>{available} left in this demo</small>
              <div className="food-quantity"><button aria-label={`Remove one ${product.name}`} disabled={quantity <= 0 || state.drop !== "open"} onClick={() => setCart(previous => ({ ...previous, [product.id]: Math.max(0, quantity - 1) }))}><Minus size={16} /></button><input aria-label={`Playground quantity for ${product.name}`} type="number" min={0} max={available} step={1} value={quantity} disabled={state.drop !== "open" || available === 0} onChange={event => setCart(previous => ({ ...previous, [product.id]: Number(event.target.value) }))} /><button aria-label={`Add one ${product.name}`} disabled={quantity >= available || state.drop !== "open"} onClick={() => setCart(previous => ({ ...previous, [product.id]: quantity + 1 }))}><Plus size={16} /></button></div>
            </div></article>;
          })}</div><aside className="food-play-basket"><span className="food-kicker">YOUR PRACTICE BASKET</span><h3>A taste of Saturday.</h3>
            {demoProducts.filter(product => (cart[product.id] ?? 0) > 0).map(product => <p key={product.id}>{cart[product.id]} × {product.name}</p>)}
            {!Object.values(cart).some(quantity => quantity > 0) && <p>Add a sample item to get started.</p>}
            <label>Playground pickup window<select value={pickup} onChange={event => setPickup(event.target.value)}>{demoPickups.map(slot => <option key={slot} value={slot}>{slot} ({pickupCapacity - state.orders.filter(order => order.pickup === slot).length} spaces)</option>)}</select></label>
            <label className="food-check-label"><input type="checkbox" checked={discounted} onChange={event => setDiscounted(event.target.checked)} />Apply sample 10% discount</label>
            <div className="food-basket-total"><span>Practice total</span><strong>{demoMoney(cartTotal(cart, discounted))}</strong></div><p>No taxes, tips, fees, payments, or stock holds.</p>
            <button className="food-button food-coral" onClick={() => action(() => {
              const next = placeDemoOrder(state, cart, pickup, discounted); setState(next); setCart({}); setDiscounted(false);
              setMessage(`${next.orders[0].id} added to this playground only. Open Pack the batch or See the numbers to follow it.`);
            })}>Place practice order <ArrowRight size={16} /></button>
          </aside></div>
        </>}
        {active === "kitchen" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">YOUR PREP LIST</span><h2>One clear little list.</h2><p>Quantities across all sample orders, including collected orders.</p>{demoProducts.map(product => <div className="food-data-row" key={product.id}><span>{product.name}</span><strong>{unitsOrdered(state, product.id)} units</strong></div>)}</section><section className="food-panel"><h2>Ready for their weekend.</h2><p>Pack, then mark collected. No real pickup notification is sent.</p>{state.orders.filter(order => order.status !== "collected").map(order => <article className="food-packing-row" key={order.id}><div><strong>{order.id}</strong><small>{order.pickup}</small><small>{Object.entries(order.items).map(([id, quantity]) => `${quantity} × ${demoProducts.find(product => product.id === id)?.name}`).join(", ")}</small></div><button className="food-button food-light" onClick={() => action(() => { setState(advanceDemoOrder(state, order.id)); setMessage(`${order.id} marked ${order.status === "confirmed" ? "packed" : "collected"} in the playground.`); })}>{order.status === "confirmed" ? "Mark packed" : "Mark collected"}</button></article>)}{state.orders.every(order => order.status === "collected") && <p>Every sample order is collected. Try another practice order.</p>}</section></div>}
        {active === "insights" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">SMALL NUMBERS. USEFUL CLUES.</span><h2>Know your next batch.</h2><p>Sample quantities, not forecasts or real merchant results.</p>{demoProducts.map(product => <div className="food-product-bar" key={product.id}><div><span>{product.name}</span><strong>{unitsOrdered(state, product.id)} / {product.capacity}</strong></div><progress aria-label={`Playground units ordered for ${product.name}`} max={product.capacity} value={unitsOrdered(state, product.id)} /></div>)}</section><section className="food-panel"><h2>Find your pickup rhythm.</h2>{demoPickups.map(slot => <div className="food-data-row" key={slot}><span>{slot}</span><strong>{state.orders.filter(order => order.pickup === slot).length} sample orders</strong></div>)}<div className="food-data-row"><span>Average sample order</span><strong>{demoMoney(Math.round(summary.sales / summary.orders))}</strong></div><p>Discounts are reflected in order totals. These values are not profit, payouts, or receipts.</p></section></div>}
        {active === "marketing" && <div className="food-demo-columns"><section className="food-panel"><span className="food-kicker">KEEP THE CONVERSATION WARM</span><h2>A little note for later.</h2><p>Use fictional copy only. No phone numbers, recipients, or messaging provider are connected.</p><form onSubmit={event => { event.preventDefault(); action(() => {
          if (!draft.trim()) throw new Error("Write a sample announcement before previewing it.");
          setPreview(draft.trim()); setMessage("Preview updated. Nothing has been sent.");
        }); }}><label>Playground announcement<textarea value={draft} maxLength={180} rows={4} onChange={event => setDraft(event.target.value)} required /></label><small>{draft.length} / 180 characters</small><button className="food-button food-coral">Preview practice announcement</button></form></section><section className="food-panel"><h2>A preview, not a send.</h2><div className="food-message-preview"><strong>DEMO PREVIEW · NOT SENT</strong><p>{preview || "Your announcement will appear here after you preview it."}</p><small>No subscriber data or delivery service is connected.</small></div></section></div>}
        <div className="food-play-stats" aria-label="Playground totals" aria-live="polite">{[
          ["Sample order value", demoMoney(summary.sales)], ["Sample orders", summary.orders], ["Units in prep totals", summary.items], ["Packed & ready", summary.ready]
        ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </div>
      <div className="food-play-footnote"><span>Only this page changes. Refresh to restore samples.</span><Link href="/demo">Explore all demo sections <ArrowUpRight size={15} /></Link></div>
    </div>
    {viewing && <ProductDetails product={viewing} onClose={() => setViewing(null)} />}
  </section>;
}

export function FoodBatchCalculator() {
  const [product, setProduct] = useState(demoProducts[0]);
  const [batch, setBatch] = useState(24);
  const [sellThrough, setSellThrough] = useState(75);
  const projection = batchProjection(product.id, batch, sellThrough);
  return <section className="food-section food-batch-section" aria-label="Illustrative batch calculator"><div className="food-batch-visual"><FoodPhoto kind={product.art} sizes="(max-width: 800px) 90vw, 550px" /><span className="food-kicker">A LITTLE PLANNING GOES A LONG WAY</span><h2>Your batch.<br /><em>Your rhythm.</em></h2><p>Try a few numbers before your next practice bake.</p></div><div className="food-batch-controls"><span className="food-kicker">THE WHAT-IF CORNER</span><h3>What could your next batch look like?</h3><div className="food-calc-products" role="group" aria-label="Calculator product">{demoProducts.map(item => <button key={item.id} aria-pressed={product.id === item.id} onClick={() => setProduct(item)}>{item.id === "loaf" ? "Bread" : item.id === "bun" ? "Buns" : "Cookies"}</button>)}</div>
    <label htmlFor="food-batch-size">Sample batch size <strong>{batch} units</strong><input id="food-batch-size" type="range" min={1} max={100} step={1} value={batch} onChange={event => setBatch(Number(event.target.value))} /></label>
    <label htmlFor="food-sell-through">Expected sell-through <strong>{sellThrough}%</strong><input id="food-sell-through" type="range" min={0} max={100} step={1} value={sellThrough} onChange={event => setSellThrough(Number(event.target.value))} /></label>
    <div className="food-projection" aria-live="polite"><div><span>Projected units sold</span><strong>{projection.sold}</strong></div><div><span>Units remaining</span><strong>{projection.remaining}</strong></div><div><span>Illustrative gross value</span><strong>{demoMoney(projection.value)}</strong></div></div>
    <p>Illustrative USD projection, not profit or guaranteed revenue. Whole units round down. No costs, tax, discounts, or fees included. This calculator does not change demo inventory.</p>
  </div></section>;
}

const questions = [
  ["Can I start selling here today?", "Not through this food-commerce concept. The storefront, orders, stock, loyalty, and messaging on the demo are simulations. The existing SocialDesk CRM is available through Log in."],
  ["Do I need an account to try the demo?", "No. The food demo is public, uses fictional records, and holds changes only in the open page. Refreshing or resetting restores its samples."],
  ["Are payments or texts real?", "No payment information or phone numbers are collected. A simulated checkout changes only the demo state, and message previews never send messages."],
  ["Does the landing playground share my full-demo orders?", "No. The landing playground and full demo are independent practice pages. Within the playground, shopping, kitchen, insights, and message previews keep their state when you switch views."],
  ["Where do the food photos come from?", "The food photographs are openly licensed images from Wikimedia Commons. Expand the photography credits below for creators, sources, licenses, and changes. They illustrate fictional products, not actual merchant offerings."],
  ["Is the batch calculator a sales forecast?", "No. It applies your chosen sell-through percentage to a sample batch and fictional USD prices. It does not account for costs, tax, fees, or discounts and does not guarantee demand or profit."],
  ["What would a live launch require?", "Production ordering needs tenant-isolated storage, transactional inventory, an approved payment provider, regional tax/refund rules, consent-aware messaging, and fulfillment decisions. Those are outside this demo-only release."]
];

export function FoodFaq() {
  const [query, setQuery] = useState("");
  const filtered = questions.filter(question => question.join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="food-section food-faq" aria-label="Frequently asked questions"><h2>A few things to know.</h2><div className="food-faq-search"><label>Search questions<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try payments, photos, or inventory" /></label>{query && <button className="food-text-link" onClick={() => setQuery("")}>Clear search</button>}</div>
    {filtered.map(([question, answer]) => <details key={question} open={query.trim() ? true : undefined}><summary>{question}</summary><p>{answer}</p></details>)}
    {!filtered.length && <p role="status">No questions match &quot;{query}&quot;. Try a different topic or clear the search.</p>}
  </section>;
}
