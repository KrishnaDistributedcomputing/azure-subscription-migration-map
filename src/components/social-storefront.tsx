"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Facebook, Instagram, MessageCircle, Music2, Pin, ShoppingBag, Youtube } from "lucide-react";
import { demoMoney } from "@/lib/food-demo";
import { foodChannelGroups, foodChannels, isSocialPlatform, platformDetails, socialPlatforms, storeCategories, storeDemoUrl, storeTemplates, type FoodChannel, type FoodChannelGroup, type SocialPlatform, type StoreCategory } from "@/lib/social-stores";
import type { GrowthIdea } from "@/lib/social-growth";
import { FoodPhoto } from "./food-photo";

const platformIcons = { instagram: Instagram, tiktok: Music2, facebook: Facebook, whatsapp: MessageCircle, pinterest: Pin, youtube: Youtube };

export function StoreArtwork({ category, variant = 0, label }: { category: StoreCategory; variant?: number; label?: string }) {
  const id = useId();
  const colors = { food: ["#f6c277", "#9c5c36"], fashion: ["#f0a792", "#994f61"], beauty: ["#c2dd9c", "#4f7f55"], crafts: ["#eeba84", "#9c6140"], digital: ["#b8a4ea", "#65518f"], services: ["#f1b7d1", "#94527d"] };
  const [light, dark] = colors[category];
  const item = variant % 3;
  return <svg className="social-store-art" viewBox="0 0 320 200" role="img" aria-label={label ?? `Original ${storeTemplates[category].label} illustration`}>
    <defs><linearGradient id={`${id}-paper`} x2="1" y2="1"><stop stopColor="#fff6e6" /><stop offset="1" stopColor={light} /></linearGradient><filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="6" floodColor={dark} floodOpacity=".18" /></filter></defs>
    <rect width="320" height="200" fill={`url(#${id}-paper)`} /><circle cx="270" cy="35" r="69" fill="#fffaf0" opacity=".25" /><path d="M0 162Q110 117 320 155V200H0Z" fill={light} opacity=".45" />
    <ellipse cx="165" cy="176" rx="88" ry="9" fill={dark} opacity=".13" />
    <g filter={`url(#${id}-shadow)`} stroke={dark} strokeWidth="2" strokeLinejoin="round">
      {category === "food" && <><path d="M76 132C67 65 201 36 241 118Q250 166 159 172Q85 168 76 132Z" fill="#c8874d" /><path d="M99 95Q109 112 132 113M137 74Q148 99 173 102M177 70Q183 86 210 97" fill="none" stroke="#ffebc1" strokeWidth="8" /><path d="M110 155Q185 175 233 132" fill="none" stroke="#9b5732" /></>}
      {category === "fashion" && (item === 0 ? <><path d="M125 45L93 61L69 100L100 117L115 95V170H208V95L223 117L251 100L226 61L192 45Q161 62 125 45Z" fill="#faf0df" /><path d="M136 47Q160 80 181 47M118 145H204" fill="none" /><path d="M144 103H183V129H144Z" fill={light} /></> : item === 1 ? <><path d="M102 87H224L214 170H112Z" fill="#f7e7cd" /><path d="M124 91V66Q161 31 203 66V91" fill="none" strokeWidth="7" /><path d="M136 117H193V142H136Z" fill={light} /><path d="M109 166H219" /></> : <><path d="M95 126Q98 59 169 60Q229 62 235 124Z" fill={light} /><path d="M99 128Q185 115 264 147Q244 171 112 151Z" fill="#f4e7d3" /><path d="M162 63V126M131 75Q118 91 117 113" fill="none" /><circle cx="168" cy="61" r="5" fill={dark} /></>)}
      {category === "beauty" && (item === 0 ? <><rect x="117" y="79" width="89" height="91" rx="16" fill="#b0bf9c" /><rect x="143" y="41" width="38" height="40" rx="8" fill="#f6ecda" /><path d="M149 42V31H193V43" fill="#f6ecda" /><rect x="134" y="106" width="56" height="41" rx="4" fill="#fff5e3" /><path d="M155 115Q178 118 165 134Q148 130 155 115Z" fill={dark} /></> : item === 1 ? <><rect x="88" y="113" width="88" height="56" rx="10" fill="#c5bcaa" /><rect x="89" y="100" width="86" height="19" rx="6" fill="#fff3df" /><path d="M196 161V89Q220 76 238 91V161Z" fill={light} /><rect x="200" y="69" width="35" height="24" rx="6" fill="#f5e6d0" /><path d="M105 136H157M207 113H227" fill="none" /></> : <><rect x="72" y="89" width="116" height="57" rx="21" fill="#f1e3c8" transform="rotate(-12 72 89)" /><rect x="140" y="118" width="112" height="52" rx="20" fill={light} transform="rotate(9 140 118)" /><path d="M108 94Q129 120 148 98" fill="none" /></>)}
      {category === "crafts" && (item === 0 ? <><path d="M136 67H187L181 92Q224 114 211 164Q164 183 114 164Q98 117 142 92Z" fill="#c68e6a" /><path d="M143 68L129 35M166 68V22M177 54L201 30" fill="none" stroke="#657956" strokeWidth="4" /><ellipse cx="128" cy="35" rx="16" ry="7" fill="#8e9e73" transform="rotate(30 128 35)" /><ellipse cx="201" cy="30" rx="17" ry="7" fill="#8e9e73" transform="rotate(-30 201 30)" /></> : item === 1 ? <><path d="M94 96H208V156Q157 184 111 158Z" fill="#efe0c7" /><path d="M207 103Q255 84 244 129Q233 151 211 142" fill="none" strokeWidth="11" /><ellipse cx="151" cy="97" rx="57" ry="11" fill="#b99a7f" /><path d="M131 74Q144 56 132 39M166 74Q180 58 166 44" fill="none" opacity=".5" /></> : <><rect x="113" y="93" width="100" height="77" rx="11" fill="#c99572" /><ellipse cx="163" cy="94" rx="49" ry="12" fill="#f9e9c9" /><path d="M163 91V76" /><path d="M163 77Q144 64 164 44Q184 66 163 77Z" fill="#edb452" /><rect x="135" y="118" width="56" height="33" rx="4" fill="#f5e5ca" /></>)}
      {category === "digital" && <><rect x="74" y="47" width="177" height="112" rx="10" fill="#55777f" /><rect x="83" y="57" width="159" height="91" rx="4" fill="#f9f0dd" /><path d="M64 160H259L277 175H48Z" fill="#b5c8c4" />{item === 0 ? <><rect x="97" y="69" width="130" height="15" rx="3" fill={light} /><path d="M97 100H227M97 119H227M131 88V140M165 88V140M199 88V140" fill="none" strokeOpacity=".45" /></> : item === 1 ? <><rect x="97" y="70" width="60" height="63" rx="4" fill="#c19b73" /><rect x="167" y="70" width="60" height="63" rx="4" fill={light} /><circle cx="124" cy="96" r="13" fill="#f2d4aa" /><path d="M172 126L198 83L220 125" fill="#78998a" /></> : <><path d="M101 75H222M101 91H222M115 109H217M115 126H192" strokeWidth="4" /><path d="M98 105L102 109L109 100M98 122L102 126L109 117" fill="none" /></>}</>}
      {category === "services" && <><rect x="97" y="48" width="130" height="123" rx="12" fill="#f9efdc" /><rect x="97" y="48" width="130" height="29" rx="8" fill={light} /><path d="M120 37V62M204 37V62" strokeWidth="6" strokeLinecap="round" />{item === 0 ? <><circle cx="161" cy="114" r="25" fill="#dfcfba" /><path d="M151 112L159 120L174 103" fill="none" strokeWidth="5" /></> : item === 1 ? <><circle cx="138" cy="103" r="10" fill={dark} /><circle cx="185" cy="103" r="10" fill={dark} /><path d="M120 143Q138 114 156 143M167 143Q185 114 203 143" fill={light} /></> : <><path d="M123 94H201M123 113H201M123 132H179" fill="none" strokeWidth="5" /><circle cx="216" cy="149" r="26" fill={light} /><path d="M208 149L215 156L228 140" fill="none" stroke="#fff8e9" strokeWidth="4" /></>}</>}
    </g>
    <g fill={dark} opacity=".6"><path d="M44 41L48 31L52 41L62 45L52 49L48 60L44 49L34 45Z" /><circle cx="280" cy="135" r="4" /><circle cx="47" cy="133" r="3" /></g>
  </svg>;
}

export function StoreProductVisual({ category, index }: { category: StoreCategory; index: number }) {
  const product = storeTemplates[category].products[index];
  if (!product) throw new Error("That sample product illustration is unavailable.");
  return product.foodArt ? <FoodPhoto kind={product.foodArt} /> : <StoreArtwork category={category} variant={product.visual} label={`Original illustration of ${product.name}`} />;
}
export function PlatformPicker({ platform, onChange }: { platform: SocialPlatform; onChange: (platform: SocialPlatform) => void }) {
  return <div className="social-platform-picker" role="group" aria-label="Social storefront style">{socialPlatforms.map(value => {
    const Icon = platformIcons[value];
    return <button key={value} aria-pressed={platform === value} onClick={() => onChange(value)}><Icon size={17} />{platformDetails[value].label}</button>;
  })}</div>;
}
export function StoreSelector({ category, platform, onCategory, onPlatform }: {
  category: StoreCategory; platform: SocialPlatform; onCategory: (category: StoreCategory) => void; onPlatform: (platform: SocialPlatform) => void;
}) {
  return <section className="social-store-selector" aria-label="Store template library">
    <div className="social-selector-title"><div><span className="food-kicker">ONE STORE. LOTS OF WAYS TO SHOW UP.</span><h2>Choose your kind of business.</h2><p>Each category keeps its own sample edits in this page. Refresh restores the samples.</p></div><span className="food-demo-pill">6 BUSINESS TYPES × 6 SOCIAL STYLES</span></div>
    <div className="social-store-picker" role="group" aria-label="Business store category">{storeCategories.map(value => <button key={value} aria-pressed={category === value} onClick={() => onCategory(value)}><StoreArtwork category={value} /><span>{storeTemplates[value].label}</span><small>{storeTemplates[value].brand}</small></button>)}</div>
    <PlatformPicker platform={platform} onChange={onPlatform} />
    <p className="social-style-note">Presentation style only. No live {platformDetails[platform].label} connection, native catalog, or checkout is enabled.</p>
  </section>;
}
export function SocialProfile({ category, platform, brand, story, basketHref = "#demo-basket" }: { category: StoreCategory; platform: SocialPlatform; brand: string; story: string; basketHref?: string }) {
  const Icon = platformIcons[platform];
  return <div className={`social-profile social-profile-${platform}`} data-platform={platform}><div className="social-profile-cover"><StoreArtwork category={category} /></div><div className="social-profile-copy"><span className="social-channel-label"><Icon size={17} />{platformDetails[platform].label} · DEMO STYLE</span><span className="food-shop-wordmark">{brand}</span><p>{story}</p><div className="social-profile-tags">{storeTemplates[category].tags.map(tag => <span key={tag}>#{tag}</span>)}</div><div className="social-channel-prompt"><strong>{platformDetails[platform].style}</strong><p>{platformDetails[platform].prompt}</p></div><a href={basketHref} className="food-text-link">Try the sample basket <ShoppingBag size={15} /></a></div></div>;
}
export function SocialStoreShowcase() {
  const [category, setCategory] = useState<StoreCategory>("food");
  const [platform, setPlatform] = useState<SocialPlatform>("instagram");
  const template = storeTemplates[category];
  return <section id="social-stores" className="food-section social-store-showcase" aria-label="Social store examples"><div className="food-section-heading"><span className="food-kicker">BEYOND ONE KIND OF STORE</span><h2>Your business.<br /><em>Your way to connect.</em></h2><p>Explore food, fashion, beauty, handmade goods, digital tools, and services with six social presentation styles.</p></div>
    <StoreSelector category={category} platform={platform} onCategory={setCategory} onPlatform={setPlatform} />
    <div className="social-showcase-preview"><SocialProfile category={category} platform={platform} brand={template.brand} story={template.story} basketHref={storeDemoUrl(category, platform)} /><div className="social-mini-menu">{template.products.map((product, index) => <article key={product.id}><StoreProductVisual category={category} index={index} /><h3>{product.name}</h3><strong>{demoMoney(product.price)}</strong><small>Fictional USD price</small></article>)}</div></div>
    <div className="social-showcase-actions"><Link href={storeDemoUrl(category, platform)} className="food-button food-coral">Try this store template <ArrowRight size={17} /></Link><Link href="/demo?tab=channels" className="food-text-link">Explore food-selling channels <ArrowUpRight size={16} /></Link><Link href="/demo?tab=growth" className="food-text-link">Try the growth toolkit <ArrowUpRight size={16} /></Link></div>
  </section>;
}

export function FoodChannelDirectory({ ideas, onPlan, onPreview }: { ideas: GrowthIdea[]; onPlan: (channel: FoodChannel) => void; onPreview: (platform: SocialPlatform) => void }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<FoodChannelGroup | "all">("all");
  const [error, setError] = useState("");
  const entries = foodChannels.filter(channel => (group === "all" || group === channel.group) && `${channel.name} ${channel.purpose} ${foodChannelGroups[channel.group]}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="social-channel-directory" aria-label="Food sales channel directory"><div className="social-tool-intro"><span className="food-kicker">A FOOD BUSINESS CAN HAVE MORE THAN ONE FRONT DOOR</span><h2>Find your food-selling channels.</h2><p>A curated planning directory, not a list of connected services. Orders and discovery work differently on each platform.</p></div>
    <div className="food-feedback">Review local merchant eligibility, food safety, labeling, shipping, payments, fees, and platform policies. Availability varies by country and service area. No delivery or ordering integration is enabled here.</div>
    <div className="social-search-controls"><label>Search food channels<input type="search" value={query} onChange={event => setQuery(event.target.value)} maxLength={120} placeholder="Try restaurant, delivery, or Shopify" /></label><label>Food channel category<select value={group} onChange={event => {
      const value = event.target.value;
      if (value === "all" || Object.hasOwn(foodChannelGroups, value)) { setGroup(value as FoodChannelGroup | "all"); setError(""); }
      else setError("Choose a supported food channel category.");
    }}><option value="all">All channel categories</option>{Object.entries(foodChannelGroups).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><button className="food-button food-light" onClick={() => { setQuery(""); setGroup("all"); }}>Clear channel filters</button></div>
    <p className="social-result-count">{entries.length} of {foodChannels.length} curated channel examples</p>
    {error && <div role="alert" className="food-feedback food-error">{error}</div>}
    <div className="social-channel-grid">{entries.map(channel => <article className="food-panel social-channel-card" key={channel.id}><span className={`social-channel-badge social-channel-${channel.group}`}><ShoppingBag size={18} />{foodChannelGroups[channel.group]}</span><h3>{channel.name}</h3><p>{channel.purpose}</p><div><button className="food-text-link" disabled={ideas.some(idea => idea.id === `channel-${channel.id}`)} onClick={() => onPlan(channel)}>{ideas.some(idea => idea.id === `channel-${channel.id}`) ? "In growth plan" : "Add channel to growth plan"}</button><button className="food-text-link" onClick={() => onPreview(channel.platform && isSocialPlatform(channel.platform) ? channel.platform : "instagram")}>{channel.platform ? "Try food style" : "Preview generic food demo"}</button><a className="food-text-link" href={channel.url} target="_blank" rel="noreferrer">Official information <ArrowUpRight size={13} /></a></div></article>)}</div>
    {!entries.length && <div role="status" className="food-feedback">No channels match. Clear the filters or try another keyword.</div>}
  </section>;
}
