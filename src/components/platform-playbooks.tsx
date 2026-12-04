"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Rocket, Target, Users } from "lucide-react";
import { groupPlatformPlaybooks, isPlaybookGoal, platformLogoAssets, platformPlaybooks, playbookCategories, playbookGoals, togglePlaybookStep, type PlaybookGoal } from "@/lib/platform-playbooks";
import { StoreArtwork } from "./social-storefront";

export function PlatformPlaybooks() {
  const [query, setQuery] = useState("");
  const [goal, setGoal] = useState<PlaybookGoal | "all">("all");
  const [planned, setPlanned] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [failedLogos, setFailedLogos] = useState<string[]>([]);
  const categories = groupPlatformPlaybooks(query, goal);
  const matchingPlatforms = new Set(categories.flatMap(category => category.platforms.map(item => item.id))).size;
  function chooseGoal(value: string) {
    if (value === "all" || isPlaybookGoal(value)) { setGoal(value); setError(""); }
    else setError("Choose a supported platform goal.");
  }
  function plan(id: string, kind: "launch" | "audience", index: number) {
    try { setPlanned(togglePlaybookStep(planned, id, kind, index)); setError(""); }
    catch (error) { setError(error instanceof Error ? error.message : "This planning step could not be updated."); }
  }
  return <section id="platform-playbooks" className="food-section platform-playbooks" aria-label="Platform launch playbooks">
    <div className="platform-playbooks-intro"><div><span className="food-kicker">ONE USEFUL OFFER. A CLEAR WAY TO GROW.</span><h2>Choose your platform.<br /><em>Plan your first launch.</em></h2><p>Separate selling, launch, and audience-building guidance for all 28 platforms, across the ten business goals below.</p><p className="platform-playbooks-notice">These are planning guides, not connected stores. Check current platform features, fees, eligibility, and policies before launching. Checklist marks stay in this page and reset on refresh.</p></div><div className="platform-playbooks-graphic"><StoreArtwork category="digital" variant={1} /><span><Rocket size={17} />START SMALL. LEARN FROM REAL BUYERS.</span></div></div>
    <div className="platform-goal-picker" role="group" aria-label="Business goals"><button aria-pressed={goal === "all"} onClick={() => chooseGoal("all")}>All 28 platforms</button>{Object.keys(playbookGoals).filter(isPlaybookGoal).map(value => <button key={value} aria-pressed={goal === value} onClick={() => chooseGoal(value)}><span className="platform-category-dot" style={{ backgroundColor: playbookCategories[value].accent }} aria-hidden="true" />{playbookGoals[value]}</button>)}</div>
    <div className="platform-playbook-search"><label>Search platform playbooks<input type="search" value={query} onChange={event => setQuery(event.target.value)} maxLength={120} placeholder="Try Gumroad, paid community, or consulting" /></label><button className="food-button food-light" onClick={() => { setQuery(""); setGoal("all"); setError(""); }}>Clear playbook filters</button><span role="status">{matchingPlatforms} of {platformPlaybooks.length} distinct platforms across {categories.length} {categories.length === 1 ? "category" : "categories"}</span></div>
    <p className="platform-grouping-note">Browse by business goal. Shared recommendations appear in each relevant category; their planning checklists stay linked.</p>
    <p className="platform-logo-notice">Platform names and logos belong to their respective owners and identify these independent educational guides only. SocialDesk is not affiliated with, endorsed by, or integrated with these platforms. Permitted official logos retain their original colors and proportions; other platforms keep text labels.</p>
    {!!failedLogos.length && <p role="status" className="food-feedback">The {failedLogos.map(id => platformPlaybooks.find(item => item.id === id)?.name ?? id).join(", ")} logo could not be loaded. Platform names remain available.</p>}
    {error && <div role="alert" className="food-feedback food-error">{error}</div>}
    <div className="platform-category-list">{categories.map(category => {
      const style: CSSProperties & Record<"--category-accent" | "--category-tint", string> = { "--category-accent": category.accent, "--category-tint": category.tint };
      return <section id={`category-${category.id}`} key={category.id} className="platform-category" style={style} aria-labelledby={`category-title-${category.id}`}>
        <header className="platform-category-header"><span className="platform-category-number" aria-hidden="true">{String(Object.keys(playbookGoals).indexOf(category.id) + 1).padStart(2, "0")}</span><div><h3 id={`category-title-${category.id}`}>{category.title}</h3><p>{category.description}</p></div><span className="platform-category-count">{category.platforms.length} platforms</span></header>
        <div className="platform-playbook-grid">{category.platforms.map(item => {
      const completed = planned.filter(key => key.startsWith(`${item.id}:`)).length;
      const logo = platformLogoAssets.find(asset => asset.platform === item.id);
      return <article id={item.goals[0] === category.id ? `platform-${item.id}` : `platform-${category.id}-${item.id}`} key={item.id} className="platform-playbook" aria-label={`${item.name} launch playbook`}><details><summary>{logo && !failedLogos.includes(item.id) ? <span className="platform-logo-box" data-platform-logo-box={item.id}><Image src={logo.src} width={logo.width} height={logo.height} alt="" unoptimized data-platform-logo={item.id} onError={() => setFailedLogos(current => current.includes(item.id) ? current : [...current, item.id])} /></span> : <span className="platform-lettermark" aria-hidden="true">{item.name.split(/[ .]+/).slice(0, 2).map(word => word[0]).join("")}</span>}<div><h4 className="platform-name">{item.name}</h4><small>{completed ? `${completed}/6 steps marked planned` : "Sell · Launch · Build an audience"}</small></div><ChevronDown size={18} aria-hidden="true" /></summary><div className="platform-playbook-body">
        <p className="platform-business-model">{item.model}</p>
        <div className="platform-playbook-tags">{item.goals.map(value => <span key={value}>{playbookGoals[value]}</span>)}</div>
        <h5><Target size={16} />Selling strategy</h5><p>{item.strategy}</p>
        <div className="platform-playbook-guidance"><div><h5><Rocket size={16} />How to launch your store or offer</h5><ol className="platform-checklist">{item.launch.map((step, index) => <li key={step}><label><input type="checkbox" checked={planned.includes(`${item.id}:launch:${index}`)} onChange={() => plan(item.id, "launch", index)} aria-label={`Plan ${item.name} launch step ${index + 1}`} /><span>{step}</span></label></li>)}</ol></div>
        <div><h5><Users size={16} />How to build your audience</h5><ol className="platform-checklist">{item.audience.map((step, index) => <li key={step}><label><input type="checkbox" checked={planned.includes(`${item.id}:audience:${index}`)} onChange={() => plan(item.id, "audience", index)} aria-label={`Plan ${item.name} audience step ${index + 1}`} /><span>{step}</span></label></li>)}</ol></div></div>
        <div className="platform-measurement"><strong>A useful measure</strong><p>{item.metric}</p><small>Track this in your authorized platform tools; SocialDesk is not measuring it here.</small></div>
        <p className="platform-policy-note">{item.caveat}</p>
        <div className="platform-playbook-links"><a href={item.url} target="_blank" rel="noreferrer">Official platform <ArrowUpRight size={13} /></a>{item.reference && item.reference !== item.url && <a href={item.reference} target="_blank" rel="noreferrer">Official setup reference <ArrowUpRight size={13} /></a>}{logo && <a href={logo.guidelines} target="_blank" rel="noreferrer">Logo usage guidelines <ArrowUpRight size={13} /></a>}</div>
      </div></details></article>;
    })}</div></section>;
    })}</div>
    {!categories.length && <div role="status" className="food-feedback">No platform playbooks match. Clear the filters or try another platform name.</div>}
    <div className="platform-playbook-footer"><p>Paid communities, software, newsletters, courses, services, affiliate programs, and campaign rewards have different operating models. Neither clicks nor tentative buying interest guarantee revenue.</p><Link href="/demo?tab=growth&store=digital" className="food-button food-dark">Practice a growth plan <ArrowRight size={16} /></Link></div>
  </section>;
}
