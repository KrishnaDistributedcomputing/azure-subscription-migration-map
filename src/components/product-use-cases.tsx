"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, BookOpen, Code2, Megaphone, Users } from "lucide-react";
import { demoMoney } from "@/lib/food-demo";
import { isPlaybookGoal, playbookCategories, type PlaybookGoal } from "@/lib/platform-playbooks";
import { findProductUseCase, filterProductUseCases, productUseCases, productUseCaseUrl, projectProductUseCase, scenarioInput, type ProductUseCase } from "@/lib/product-use-cases";
import { ProductModelArtwork } from "./product-model-artwork";
import { FoodShowcase } from "./food-playground";

export function ProductConceptPreview({ item }: { item: ProductUseCase }) {
  const Icon = item.goal === "software" ? Code2 : item.goal === "community" ? Users : item.goal === "affiliate" || item.goal === "content" ? Megaphone : BookOpen;
  return <article className={`offer-concept offer-concept-${item.goal}`} aria-label={`${item.platformName} product concept`}>
    <div className="offer-concept-top"><span><Icon size={17} />ORIGINAL SOCIALDESK CONCEPT</span><strong>{item.platformName}</strong></div>
    <ProductModelArtwork item={item} />
    <div className="offer-concept-body"><span className="food-kicker">{playbookCategories[item.goal].title}</span><h3>{item.title}</h3><p>{item.format}</p>
      <div className="offer-preview-lines">{item.goal === "community" ? <><span>Welcome &amp; introductions</span><span>Weekly peer session</span><span>Member resource shelf</span></> : item.goal === "newsletter" ? <><span>Issue 01 · A useful first read</span><span>Original stories &amp; practical notes</span><span>Permission-based reader updates</span></> : item.goal === "services" || item.goal === "content" ? <><span>Clear brief &amp; deliverables</span><span>Agreed scope &amp; usage rights</span><span>Review and acceptance</span></> : item.goal === "affiliate" ? <><span>Balanced product comparison</span><span>Commercial relationship disclosed</span><span>Approval and qualifying referrals</span></> : <><span>Preview the resource</span><span>Understand access &amp; delivery</span><span>Get started with a clear next step</span></>}</div>
      <strong className="offer-sample-price">{item.price === null ? "Platform/program-dependent earnings" : `${demoMoney(item.price)}${item.recurring ? " / month" : ""}`}<small>{item.price === null ? "No direct product price or payout promise." : "Fictional USD offer price, not a platform fee."}</small></strong>
      <p className="offer-preview-disclaimer">Original layout, not a replica of {item.platformName}. Illustrated charts and badges are fictional, not live data or approvals. No checkout, account connection, delivery, or publishing is performed.</p>
    </div>
  </article>;
}

export function HeroProductExplorer() {
  const [goal, setGoal] = useState<PlaybookGoal | "food">("food");
  const [id, setId] = useState(productUseCases[0].id);
  const [error, setError] = useState("");
  const offers = goal === "food" ? [] : filterProductUseCases("", goal);
  const selected = offers.find(item => item.id === id) ?? offers[0];
  return <div className="hero-product-explorer"><div className="hero-product-picker"><label>Preview a product type<select value={goal} onChange={event => {
    const value = event.target.value;
    if (value === "food") { setGoal(value); setError(""); }
    else if (isPlaybookGoal(value)) { const first = filterProductUseCases("", value)[0]; if (!first) { setError("This category has no available product previews."); return; } setGoal(value); setId(first.id); setError(""); }
    else setError("Choose a supported product preview category.");
  }}><option value="food">Food · bread, buns &amp; cookies</option>{Object.keys(playbookCategories).filter(isPlaybookGoal).map(value => <option key={value} value={value}>{playbookCategories[value].title}</option>)}</select></label><span>Food + 28 platform-correlated product examples</span></div>
    {error && <div role="alert" className="food-feedback food-error">{error}</div>}
    {goal === "food" ? <FoodShowcase /> : selected && <><label className="hero-platform-picker">Preview platform<select value={selected.id} onChange={event => { if (offers.some(item => item.id === event.target.value)) { setId(event.target.value); setError(""); } else setError("Choose a supported platform preview."); }}>{offers.map(item => <option key={item.id} value={item.id}>{item.platformName}</option>)}</select></label><ProductConceptPreview item={selected} /><Link className="food-button food-coral hero-case-link" href={productUseCaseUrl(selected)}>Explore this sample use case <ArrowUpRight size={16} /></Link></>}
  </div>;
}

export function ProductUseCaseStudio({ initialCase, embedded = false }: { initialCase?: unknown; embedded?: boolean }) {
  const initial = findProductUseCase(initialCase) ?? productUseCases[0];
  const [query, setQuery] = useState("");
  const [goal, setGoal] = useState<PlaybookGoal | "all">("all");
  const [selectedId, setSelectedId] = useState(initial.id);
  const [visits, setVisits] = useState(String(initial.visits));
  const [conversion, setConversion] = useState(String(initial.conversion));
  const [budget, setBudget] = useState(String(initial.budget));
  const [projection, setProjection] = useState(projectProductUseCase(initial, { visits: initial.visits, conversion: initial.conversion, budget: initial.budget }));
  const [error, setError] = useState("");
  const selected = findProductUseCase(selectedId);
  if (!selected) throw new Error("The selected product use case is unavailable.");
  const results = filterProductUseCases(query, goal);
  function select(item: ProductUseCase) { setSelectedId(item.id); setVisits(String(item.visits)); setConversion(String(item.conversion)); setBudget(String(item.budget)); setProjection(projectProductUseCase(item, { visits: item.visits, conversion: item.conversion, budget: item.budget })); setError(""); }
  return <section id="use-cases" className={`use-case-studio ${embedded ? "use-case-embedded" : "food-section"}`} aria-label="Business use cases">
    <div className="use-case-heading"><span className="food-kicker">MAKE THE POSSIBILITIES TANGIBLE</span><h2>Real ideas.<br /><em>Fictional numbers. Endless what-ifs.</em></h2><p>See what an offer could look like for every one of the 28 platforms. Compare product concepts, explore practical launch and audience steps, and test a financial scenario.</p></div>
    <div className="use-case-counters"><div><strong>{productUseCases.length}</strong><span>Platform-correlated product concepts</span></div><div><strong>{Object.keys(playbookCategories).length}</strong><span>Business models to explore</span></div><div><strong>{productUseCases.reduce((sum, item) => sum + item.reach, 0).toLocaleString("en-US")}</strong><span>Fictional 28-day content views across all examples</span></div></div>
    <div className="use-case-filters"><label>Search product use cases<input type="search" maxLength={120} value={query} onChange={event => setQuery(event.target.value)} placeholder="Try newsletter, consulting, Gumroad, or recipe" /></label><label>Use-case category<select value={goal} onChange={event => { const value = event.target.value; if (value === "all" || isPlaybookGoal(value)) setGoal(value); else setError("Choose a supported use-case category."); }}><option value="all">All business models</option>{Object.keys(playbookCategories).filter(isPlaybookGoal).map(value => <option key={value} value={value}>{playbookCategories[value].title}</option>)}</select></label><button className="food-button food-light" onClick={() => { setQuery(""); setGoal("all"); }}>Clear use-case filters</button><a className="food-button food-light" href="#selected-product-scenario">View selected scenario</a></div>
    <p role="status" className="use-case-result-count">{results.length} of 28 sample use cases. Product names, figures, prices, and layouts are fictional examples, not customer results. Platform names identify real services.</p>
    <div className="use-case-library">{results.map(item => <button className="use-case-card" key={item.id} aria-pressed={selected.id === item.id} onClick={() => select(item)}><small>{item.platformName} · {playbookCategories[item.goal].title}</small><strong>{item.title}</strong><span>{item.format}</span><b>Inspect sample scenario <ArrowUpRight size={14} /></b></button>)}</div>
    {!results.length && <div role="status" className="food-feedback">No product use cases match. Clear the filters or search another platform.</div>}
    {!results.some(item => item.id === selected.id) && <p className="use-case-result-count">The selected scenario is outside these filters. Choose a matching card or clear the filters.</p>}
    <div id="selected-product-scenario" className="use-case-workbench"><ProductConceptPreview item={selected} /><div className="use-case-dashboard" aria-label={`${selected.platformName} scenario dashboard`}>
      <span className="food-kicker">SELECTED SCENARIO · {selected.platformName}</span><h3>{selected.title}</h3><p>{selected.strategy}</p>
      <div className="use-case-funnel"><div><strong>{selected.reach.toLocaleString("en-US")}</strong><small>Sample content views</small></div><div><strong>{selected.visits}</strong><small>Sample offer visits</small></div><div><strong>{selected.conversion}%</strong><small>Assumed outcome rate</small></div></div>
      <h4>Model your what-if</h4><form onSubmit={event => { event.preventDefault(); const parsed = scenarioInput.safeParse({ visits: visits.trim() ? Number(visits) : NaN, conversion: conversion.trim() ? Number(conversion) : NaN, budget: budget.trim() ? Number(budget) : NaN }); if (!parsed.success) { setError(parsed.error.issues[0].message); return; } setProjection(projectProductUseCase(selected, parsed.data)); setError(""); }}><div className="use-case-inputs"><label>Projected offer visits<input type="number" min="0" max="100000" step="1" required value={visits} onChange={event => setVisits(event.target.value)} /></label><label>Projected outcome rate (%)<input type="number" min="0" max="100" step="0.1" required value={conversion} onChange={event => setConversion(event.target.value)} /></label><label>Sample promotion budget (USD)<input type="number" min="0" max="5000" step="1" required value={budget} onChange={event => setBudget(event.target.value)} /></label></div><button className="food-button food-coral" type="submit">Calculate scenario</button><button className="food-button food-light" type="button" onClick={() => select(selected)}>Reset this scenario</button></form>
      {error && <div role="alert" className="food-feedback food-error">{error}</div>}
      <div className="use-case-projection" role="status"><div><strong>{projection.outcomes}</strong><span>Projected qualifying outcomes</span></div><div><strong>{projection.revenue === null ? "Not estimated" : demoMoney(projection.revenue)}</strong><span>Projected gross offer revenue</span></div><div><strong>{projection.contribution === null ? "Not estimated" : demoMoney(projection.contribution)}</strong><span>Contribution after sample unit costs and promotion</span></div></div>
      {projection.contribution !== null && projection.contribution < 0 && <p className="use-case-loss">Sample costs exceed revenue in this scenario.</p>}
      <p className="use-case-assumptions">{selected.price === null ? "Royalties, affiliate approvals, and campaign rewards depend on platform/program rules; no direct sale price or earnings estimate is invented." : `Assumed offer price ${demoMoney(selected.price)}${selected.recurring ? " per monthly billing period" : ""}; sample unit cost ${demoMoney(selected.unitCost)}. Figures exclude platform/payment fees, overhead, tax, refunds, and other costs. This is not net profit or guaranteed revenue.`}</p>
      <details className="use-case-launch"><summary>Launch and audience-building actions</summary><h4>Launch the offer</h4><ol>{selected.steps.map(step => <li key={step}>{step}</li>)}</ol><h4>Build the audience</h4><ol>{selected.audience.map(step => <li key={step}>{step}</li>)}</ol><p>{selected.caveat}</p></details>
      {!embedded && <Link href={productUseCaseUrl(selected)} className="food-button food-dark">Open matching practice demo <ArrowUpRight size={16} /></Link>}
      <p className="use-case-assumptions">This scenario does not seed orders, publish content, connect accounts, or save research responses. Changing examples resets the what-if inputs. Refresh starts a new planning session.</p>
    </div></div>
  </section>;
}
