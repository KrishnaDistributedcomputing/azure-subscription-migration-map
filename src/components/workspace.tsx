"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, BarChart3, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp,
  Clock3, ExternalLink, Globe2, Grip, Instagram, LayoutDashboard,
  Link2, ListFilter, Loader2, LogOut, Menu, MoreHorizontal, Plus, Search,
  Settings2, ShieldCheck, Sparkles, Target, TrendingUp, Users, Wallet, X
} from "lucide-react";
import { browserDatabase } from "@/lib/supabase";
import {
  filterLeads, leadInput, metrics, platforms, stageLabels, stages, toCsv,
  type Connection, type Lead, type LeadInput, type LeadKey, type Platform, type Stage
} from "@/lib/models";
import { previewLeads } from "@/lib/preview";
import { Modal } from "./modal";
import { SocialDeskLogo } from "./socialdesk-logo";
import {
  countryMap, currencyOptions, currencyStep, dateKey, preferencesSchema, type RegionalPreferences
} from "@/lib/regions";
import {
  DateLabel, Money, RegionalContext, RegionalForm, RegionalOnboarding, useRegion
} from "./regional-settings";
import { api } from "@/lib/client-api";
import { canEditOrganization, canManageOrganization, organizationPath, previewOrganization, type OrganizationAccess } from "@/lib/organizations";
import { OrganizationContext, useOrganization } from "./organization-context";
import { OrganizationTeam } from "./organization-team";

type View = "overview" | "leads" | "pipeline" | "followups" | "integrations" | "settings" | "team";
const viewTitles: Record<View, string> = {
  overview: "Overview", leads: "All leads", pipeline: "Pipeline",
  followups: "Follow-ups", integrations: "Connections", settings: "Settings", team: "Users & access"
};
const money = (value: number, currency: string) => <Money value={value} currency={currency} />;
const initials = (name: string) => name.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase();
const shortDate = (date: string) => <DateLabel value={date} />;

function TikTok({ size = 17 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2c.4 2.6 1.8 4.2 4.4 4.4v4a10 10 0 0 1-4.4-1.3v7.1a6.6 6.6 0 1 1-5.7-6.5v4a2.7 2.7 0 1 0 1.8 2.5V2h3.9Z" /></svg>;
}

function PlatformBadge({ platform, compact = false }: { platform: Platform; compact?: boolean }) {
  return <span className={`platform-badge ${platform}`}>{platform === "instagram" ? <Instagram size={13} /> : platform === "tiktok" ? <TikTok size={12} /> : <Users size={12} />}{!compact && (platform === "instagram" ? "Instagram" : platform === "tiktok" ? "TikTok" : "Manual")}</span>;
}

function Avatar({ name, index = 0, small = false }: { name: string; index?: number; small?: boolean }) {
  return <span className={`avatar avatar-${index % 6} ${small ? "avatar-small" : ""}`}>{initials(name)}</span>;
}

export function Workspace({ preview, email, userId, initialView, initialError, justConnected, now, suggestedCountry, organization: suppliedOrganization }: {
  preview: boolean; email: string; userId: string; initialView: View; initialError: string; justConnected: boolean; now: number; suggestedCountry?: string;
  organization?: OrganizationAccess;
}) {
  if (!preview && !suppliedOrganization) throw new Error("An organization is required for a live workspace.");
  const organization = suppliedOrganization ?? previewOrganization;
  const canEdit = canEditOrganization(organization.role);
  const canManage = canManageOrganization(organization.role);
  const [view, setView] = useState<View>(initialView);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [keys, setKeys] = useState<LeadKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(initialError);
  const [toast, setToast] = useState(justConnected ? "Account connected. Lead ingestion is configured separately." : "");
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState("all");
  const [stage, setStage] = useState("all");
  const [range, setRange] = useState("30");
  const [editor, setEditor] = useState<Lead | "new" | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preferences, setPreferences] = useState<RegionalPreferences | null>(null);
  const [reportCurrency, setReportCurrency] = useState("USD");
  const search = useRef<HTMLInputElement>(null);
  const previewRef = useRef<Lead[]>([]);

  const navigate = useCallback((next: View) => {
    setView(next); setMobile(false);
    history.replaceState(null, "", `${organizationPath(organization.slug)}?view=${next}`);
  }, [organization.slug]);

  const load = useCallback(async () => {
    try {
      if (preview) {
        const stored = localStorage.getItem("socialdesk-preview-v1");
        const row = leadInput.safeExtend({
          id: z.string(), owner_id: z.string(), organization_id: z.string().default("preview"),
          external_id: z.string().nullable(),
          created_at: z.iso.datetime(),
          updated_at: z.iso.datetime()
        });
        const data = stored ? row.array().parse(JSON.parse(stored)) : previewLeads();
        previewRef.current = data;
        setLeads(data);
        const savedPreferences = localStorage.getItem("socialdesk-region-v1");
        if (savedPreferences) {
          const parsed = preferencesSchema.parse(JSON.parse(savedPreferences));
          setPreferences(parsed); setReportCurrency(parsed.currency);
        }
      } else {
        const db = browserDatabase();
        const all: Lead[] = [];
        for (let offset = 0; ; offset += 1000) {
          const { data, error } = await db.from("leads").select("*").eq("organization_id", organization.id).order("created_at", { ascending: false }).order("id").range(offset, offset + 999);
          if (error) throw error;
          all.push(...data);
          if (data.length < 1000) break;
        }
        const [accounts, keyList, region] = await Promise.all([
          db.from("social_connections").select("*").eq("organization_id", organization.id),
          db.from("lead_keys").select("id,label,created_at").eq("organization_id", organization.id).order("created_at", { ascending: false }),
          db.from("account_preferences").select("*").eq("owner_id", userId).maybeSingle()
        ]);
        if (accounts.error) throw accounts.error;
        if (keyList.error) throw keyList.error;
        if (region.error) throw new Error("Regional settings could not be loaded. Check your connection and apply database migration 002.");
        if (region.data) {
          const parsed = preferencesSchema.parse(region.data);
          setPreferences(parsed); setReportCurrency(parsed.currency);
        }
        setLeads(all); setConnections(accounts.data); setKeys(keyList.data);
      }
    } catch (e) {
      setLeads([]); setConnections([]); setKeys([]);
      setError(e instanceof Error ? e.message : "The workspace could not be loaded.");
    } finally { setLoading(false); }
  }, [preview, userId, organization.id]);

  useEffect(() => {
    // Browser persistence cannot be read during server rendering.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        event.preventDefault(); search.current?.focus();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [load]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  function persistPreview(next: Lead[]) {
    localStorage.setItem("socialdesk-preview-v1", JSON.stringify(next));
    previewRef.current = next;
    setLeads(next);
  }

  async function savePreferences(input: RegionalPreferences) {
    const parsed = preferencesSchema.parse(input);
    if (preview) localStorage.setItem("socialdesk-region-v1", JSON.stringify(parsed));
    else await api("/api/preferences", "PUT", parsed);
    setPreferences(parsed); setReportCurrency(parsed.currency);
    setToast(preview ? "Regional preferences saved in this browser." : "Regional preferences saved to your account.");
  }

  async function saveLead(input: LeadInput, existing?: Lead) {
    if (!canEdit) throw new Error("Your organization role is read-only.");
    if (preview) {
      const now = new Date().toISOString();
      const saved: Lead = { ...input, id: existing?.id ?? crypto.randomUUID(), owner_id: userId, organization_id: organization.id, external_id: existing?.external_id ?? null, created_at: existing?.created_at ?? now, updated_at: now };
      persistPreview(existing ? previewRef.current.map(l => l.id === existing.id ? saved : l) : [saved, ...previewRef.current]);
    } else {
      const db = browserDatabase();
      const result = existing
        ? await db.from("leads").update(leadInput.parse(input)).eq("id", existing.id).eq("organization_id", organization.id).select("*").single()
        : await db.from("leads").insert({ ...leadInput.parse(input), owner_id: userId, organization_id: organization.id }).select("*").single();
      if (result.error) throw result.error;
      setLeads(previous => existing ? previous.map(l => l.id === existing.id ? result.data : l) : [result.data, ...previous]);
    }
    setToast(preview ? "Saved to this browser's preview workspace." : "Lead saved to your workspace.");
  }

  async function deleteLead(lead: Lead) {
    if (!canEdit) throw new Error("Your organization role is read-only.");
    if (preview) persistPreview(previewRef.current.filter(l => l.id !== lead.id));
    else {
      const { error } = await browserDatabase().from("leads").delete().eq("id", lead.id).eq("organization_id", organization.id).select("id").single();
      if (error) throw error;
      setLeads(previous => previous.filter(l => l.id !== lead.id));
    }
    setToast("Lead deleted.");
  }

  async function changeStage(lead: Lead, next: Stage) {
    setBusy(true);
    try { await saveLead({ ...lead, stage: next }, lead); }
    catch (e) { setError(e instanceof Error ? e.message : "Stage update failed."); }
    finally { setBusy(false); }
  }

  async function completeFollowup(lead: Lead) {
    setBusy(true);
    try { await saveLead({ ...lead, next_follow_up: null }, lead); }
    catch (e) { setError(e instanceof Error ? e.message : "Follow-up update failed."); }
    finally { setBusy(false); }
  }

  function exportLeads() {
    const blob = new Blob(["\uFEFF" + toCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `socialdesk-leads-${dateKey(new Date(), preferences!.timezone)}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setToast(`Exported ${filtered.length} leads.`);
  }

  const cutoff = range === "all" ? null : new Date(now - Number(range) * 86400000);
  const periodLeads = leads.filter(l => !cutoff || new Date(l.created_at) >= cutoff);
  const filtered = filterLeads(periodLeads, query, platform, stage);
  const stats = metrics(periodLeads, reportCurrency);
  const today = dateKey(new Date(now), preferences?.timezone ?? "UTC");
  const reportLeads = periodLeads.filter(lead => lead.currency === reportCurrency);
  const reportingCurrencies = [...new Set([reportCurrency, ...leads.map(lead => lead.currency)])].sort();
  const followups = leads.filter(l => l.next_follow_up && !["won", "lost"].includes(l.stage)).sort((a, b) => a.next_follow_up!.localeCompare(b.next_follow_up!));
  const due = followups.filter(l => l.next_follow_up! <= today);
  const name = preview ? "Alex" : email.split("@")[0].split(/[._-]/)[0];
  const nav = [
    { id: "overview" as View, icon: LayoutDashboard, label: "Overview" },
    { id: "leads" as View, icon: Users, label: "All leads", count: leads.length },
    { id: "pipeline" as View, icon: Grip, label: "Pipeline" },
    { id: "followups" as View, icon: Clock3, label: "Follow-ups", count: due.length }
  ];

  if (!loading && !preferences) return <RegionalOnboarding preview={preview} suggestedCountry={suggestedCountry} save={savePreferences} error={error} retry={() => void load()} />;

  return <OrganizationContext.Provider value={organization}><RegionalContext.Provider value={preferences}><div className="app-shell">
    {mobile && <button className="sidebar-backdrop" onClick={() => setMobile(false)} aria-label="Close navigation" />}
    <aside className={`sidebar ${mobile ? "is-open" : ""}`}>
      <Link href="/" className="brand"><SocialDeskLogo /></Link>
      <Link className="workspace-picker" href="/organizations" aria-label="Switch organization"><span className="workspace-symbol">{organization.name[0]}<span /></span><span><strong>{organization.name}</strong><small>{preview ? "Local preview" : `${organization.role} access`}</small></span><ChevronDown size={15} /></Link>
      <div className="nav-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        {nav.map(item => <button key={item.id} className={`nav-item ${view === item.id ? "selected" : ""}`} aria-current={view === item.id ? "page" : undefined} onClick={() => navigate(item.id)}><item.icon size={18} /><span>{item.label}</span>{item.count !== undefined && <span className="nav-count">{item.count}</span>}</button>)}
      </nav>
      <div className="nav-label channels-label">MANAGE</div>
      <nav aria-label="Workspace management">{canManage && <><button className={`nav-item ${view === "integrations" ? "selected" : ""}`} onClick={() => navigate("integrations")}><Link2 size={18} /><span>Connections</span><span className="tiny-dot" /></button><button className={`nav-item ${view === "team" ? "selected" : ""}`} onClick={() => navigate("team")}><ShieldCheck size={18} /><span>Users & access</span></button></>}<button className={`nav-item ${view === "settings" ? "selected" : ""}`} onClick={() => navigate("settings")}><Settings2 size={18} /><span>Settings</span></button></nav>
      <div className="sidebar-bottom">
        <div className="growth-card"><span className="growth-icon"><Sparkles size={18} /></span><h3>Good connections.<br />Great possibilities.</h3><p>Your next big opportunity starts with a follow-up.</p><button onClick={() => navigate("followups")}>Make a connection <ArrowUpRight size={15} /></button><span className="growth-decoration" /></div>
        <button className="help-button" onClick={() => setShowSetup(true)}><CircleHelp size={17} />Help & getting started<ArrowUpRight size={14} /></button>
        <button className="profile" onClick={() => navigate("settings")}><Avatar name={preview ? "Alex Morgan" : email} index={2} /><span><strong>{preview ? "Alex Morgan" : name}</strong><small>{preview ? "Preview workspace" : `${organization.role} access`}</small></span><MoreHorizontal size={18} /></button>
      </div>
    </aside>

    <div className="main-shell">
      <header className="topbar"><div className="breadcrumb"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobile(true)}><Menu size={21} /></button><span>Workspace</span><ChevronRight size={14} /><strong>{viewTitles[view]}</strong></div><div className="topbar-actions">{preferences && <button className="region-header-button" onClick={() => navigate("settings")} aria-label="Change country and regional preferences"><Globe2 size={15} />{countryMap.get(preferences.country_code)?.name}</button>}<div className="global-search"><Search size={16} /><input ref={search} aria-label="Search leads" placeholder="Search anything..." value={query} onChange={e => { setQuery(e.target.value); if (e.target.value) navigate("leads"); }} /><kbd>/</kbd></div><span className="header-divider" /><button className="header-avatar" aria-label="Open account settings" onClick={() => navigate("settings")}>{initials(preview ? "Alex Morgan" : email)}</button></div></header>
      {preview && <div className="preview-banner"><span><span className="preview-dot" /><strong>Preview workspace</strong><span className="preview-explanation">Sample data. Changes stay in this browser.</span></span><button onClick={() => setShowSetup(true)}>Connect your database <ArrowUpRight size={13} /></button></div>}
      {!preview && organization.is_demo && <div className="notice warning" role="status">Sample workspace: fictional leads and amounts, not real customers or payments. Edits are saved in this separate organization. Users &amp; access shows actual members; Connections shows only real authorized connections. Your account settings apply across workspaces.</div>}

      <main className="main-content" id="main-content">
        {error && <div className="notice error workspace-error" role="alert"><span>{error}</span><button className="text-button" onClick={() => void load()}>Retry</button><button className="icon-button" aria-label="Dismiss error" onClick={() => setError("")}><X size={16} /></button></div>}
        <div className="page-heading"><div><div className="eyebrow">{view === "overview" ? "YOUR GROWTH, AT A GLANCE" : "YOUR SOCIAL WORKSPACE"}</div><h1>{view === "overview" ? <>A good day to grow, <span className="greeting-name">{name}.</span><span className="greeting-sun" aria-hidden="true">&#10035;</span></> : viewTitles[view]}</h1><p>{view === "overview" ? "A little more connection. A lot more possibility. Here's your business today." : view === "leads" ? "Every conversation is the beginning of something. Keep yours moving." : view === "pipeline" ? "From first hello to a happy customer. See what comes next." : view === "followups" ? "A thoughtful follow-up makes all the difference." : view === "integrations" ? "Bring your social world into one focused workspace." : view === "team" ? "Give every teammate the access they need, and nothing more." : "A workspace that works the way you do."}</p></div><div className="heading-actions">{!["settings", "integrations", "team"].includes(view) && <><button className="button secondary export-button" onClick={exportLeads} disabled={loading}><ArrowDownToLine size={16} />Export</button>{canEdit && <button className="button primary" onClick={() => setEditor("new")}><Plus size={17} />Add lead</button>}</>}</div></div>

        {loading ? <div className="loading-state"><Loader2 className="spin" size={25} /><h2>Getting your workspace ready...</h2></div> : <>
          {view === "overview" && <>
            <div className="section-heading"><div className="section-title"><span className="live-dot" />Business overview<span className="muted-pill">{preview ? "Sample data" : "Your workspace"}</span></div><div className="filter-group"><label className="select-wrap"><span>Amounts in</span><select aria-label="Reporting currency" value={reportCurrency} onChange={event => setReportCurrency(event.target.value)}>{reportingCurrencies.map(currency => <option key={currency} value={currency}>{currency}</option>)}</select></label><Range value={range} onChange={setRange} /></div></div>
            <p className="reporting-note">Monetary totals include {reportCurrency} leads only. Lead counts include all currencies. No currency conversion.</p>
            <div className="stat-grid">
              <Stat label="Total leads" value={String(stats.total)} icon={<Users size={18} />} detail={`${periodLeads.filter(l => l.stage === "new").length} ready for a first hello`} tone="mint" values={periodLeads.map(l => l.value)} />
              <Stat label="Pipeline value" value={money(stats.pipeline, reportCurrency)} icon={<Wallet size={18} />} detail={`Open opportunities in ${reportCurrency}`} tone="blue" values={reportLeads.filter(l => !["won", "lost"].includes(l.stage)).map(l => l.value)} />
              <Stat label="Revenue won" value={money(stats.won, reportCurrency)} icon={<TrendingUp size={18} />} detail={`${reportLeads.filter(l => l.stage === "won").length} customers in ${reportCurrency}`} tone="peach" values={reportLeads.filter(l => l.stage === "won").map(l => l.value)} />
              <Stat label="Win rate" value={`${stats.conversion}%`} icon={<Target size={18} />} detail="Won leads / all closed leads" tone="lilac" values={periodLeads.filter(l => ["won", "lost"].includes(l.stage)).map(l => l.stage === "won" ? 5 : 1)} />
            </div>
            <div className="charts-grid"><LeadChart leads={periodLeads} range={range} now={now} /><SourceChart leads={periodLeads} /></div>
            <div className="lower-grid"><section className="panel recent-panel"><div className="panel-heading"><div><h2>Fresh connections<span className="heading-count">{periodLeads.length}</span></h2><p>Your latest leads, with their next chapter ahead.</p></div><button className="text-button arrow-link" onClick={() => navigate("leads")}>View all leads <ArrowUpRight size={15} /></button></div><LeadTable leads={filtered.slice(0, 5)} edit={setEditor} changeStage={changeStage} busy={busy} compact /></section><section className="panel followup-panel"><div className="panel-heading"><div><h2>A little nudge<Clock3 size={16} /></h2><p>Good relationships need a little tending.</p></div></div><div className="followup-heading"><span>UP NEXT</span><span>{due.length} due</span></div>{followups.slice(0, 3).map((lead, i) => <button className="followup-item" key={lead.id} onClick={() => setEditor(lead)}><Avatar name={lead.name} index={i + 2} small /><span><strong>{lead.name}</strong><small>{lead.stage === "proposal" ? "Follow up on proposal" : lead.stage === "new" ? "Make the first introduction" : "Check in & keep things moving"}</small></span><span className={`due-label ${lead.next_follow_up! < today ? "overdue" : ""}`}>{lead.next_follow_up === today ? "Today" : lead.next_follow_up! < today ? "Overdue" : shortDate(lead.next_follow_up!)}</span></button>)}{!followups.length && <div className="mini-empty"><CheckCircle2 size={24} /><p>All caught up. A little breathing room.</p></div>}<button className="followups-link" onClick={() => navigate("followups")}>See all follow-ups <ArrowRight size={15} /></button></section></div>
            <div className="workspace-footer"><span><ShieldCheck size={14} />{preview ? "Preview data is saved on this device only." : "Customer data is isolated to this organization."}</span><span>Small connections. Meaningful growth.<span className="footer-flower">&#10035;</span></span></div>
          </>}

          {view === "leads" && <section className="panel leads-page">
            <div className="leads-toolbar"><div className="tabs">
              <button className={stage === "all" ? "active" : ""} onClick={() => setStage("all")}>All leads <span>{periodLeads.length}</span></button>
              <button className={stage === "new" ? "active" : ""} onClick={() => setStage("new")}>New leads</button>
              <button className={stage === "qualified" ? "active" : ""} onClick={() => setStage("qualified")}>Qualified</button>
            </div><div className="filter-group"><label className="select-wrap"><ListFilter size={15} /><select aria-label="Filter platform" value={platform} onChange={e => setPlatform(e.target.value)}>
              <option value="all">All platforms</option>{platforms.map(p => <option key={p} value={p}>{p === "tiktok" ? "TikTok" : p === "instagram" ? "Instagram" : "Manual"}</option>)}
            </select></label><Range value={range} onChange={setRange} /></div></div>
            <div className="table-search"><Search size={17} /><input aria-label="Filter leads by name" placeholder="Find a name, handle, or company..." value={query} onChange={e => setQuery(e.target.value)} />
              {query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}<span>{filtered.length} leads</span>
            </div><LeadTable leads={filtered} edit={setEditor} changeStage={changeStage} busy={busy} />
            <div className="table-footer"><span>{filtered.length} of {periodLeads.length} leads</span><span>Each amount retains its recorded currency</span></div>
          </section>}

          {view === "pipeline" && <>
            <div className="section-heading"><div className="section-title">Your pipeline<span className="muted-pill">Totals grouped by currency</span></div><Range value={range} onChange={setRange} /></div>
            <div className="pipeline-board">{stages.map(s => {
              const column = filtered.filter(l => l.stage === s);
              return <section className={`pipeline-column column-${s}`} key={s}>
                <div className="column-heading"><span className={`stage-dot stage-dot-${s}`} /><h2>{stageLabels[s]}</h2><span>{column.length}</span></div>
                <div className="column-value"><CurrencyTotals leads={column} /></div>
                {column.map((lead, i) => <article className="pipeline-card" key={lead.id}>
                  <div className="pipeline-card-top"><PlatformBadge platform={lead.platform} compact /><button className="icon-button" aria-label={`Edit ${lead.name}`} onClick={() => setEditor(lead)}><MoreHorizontal size={18} /></button></div>
                  <button className="lead-name-button" onClick={() => setEditor(lead)}>{lead.name}</button><p>{lead.company || lead.handle || "Individual lead"}</p>
                  <strong className="deal-value">{money(lead.value, lead.currency)}</strong>
                  <div className="pipeline-card-bottom"><Avatar name={lead.name} index={i} small /><select aria-label={`Stage for ${lead.name}`} value={lead.stage} disabled={busy || !canEdit} onChange={e => void changeStage(lead, e.target.value as Stage)}>{stages.map(s => <option key={s} value={s}>{stageLabels[s]}</option>)}</select></div>
                </article>)}
                {!column.length && <div className="empty-column">Room for a new opportunity.</div>}
              </section>;
            })}</div>
          </>}

          {view === "followups" && <section className="panel"><div className="panel-heading"><div><h2>Keep the conversation going</h2><p>{due.length} follow-ups are due. Open a lead to reschedule or add notes.</p></div><span className="muted-pill">{followups.length} scheduled</span></div><div className="followup-list">{followups.map((lead, i) => <div className="followup-row" key={lead.id}><button className="complete-button" aria-label={`Complete follow-up for ${lead.name}`} disabled={busy || !canEdit} onClick={() => void completeFollowup(lead)}><Check size={16} /></button><Avatar name={lead.name} index={i} /><button className="followup-person" onClick={() => setEditor(lead)}><strong>{lead.name}</strong><small>{lead.company || lead.handle || "Individual lead"}</small></button><PlatformBadge platform={lead.platform} /><span className={`due-label ${lead.next_follow_up! < today ? "overdue" : ""}`}>{lead.next_follow_up === today ? "Today" : shortDate(lead.next_follow_up!)}</span><button className="button secondary small-button" onClick={() => setEditor(lead)}>Open lead<ArrowUpRight size={14} /></button></div>)}{!followups.length && <Empty title="Nothing waiting on you." text="Add a follow-up date to a lead and it will appear here." />}</div></section>}

          {view === "integrations" && canManage && <Connections preview={preview} connections={connections} keys={keys} refresh={load} notify={setToast} />}
          {view === "team" && canManage && <OrganizationTeam organization={organization} userId={userId} preview={preview} now={now} />}
          {view === "settings" && <Settings preview={preview} email={email} savePreferences={savePreferences} onSetup={() => setShowSetup(true)} onReset={() => {
            try { const data = previewLeads(); persistPreview(data); setToast("Preview data restored."); }
            catch (e) { setError(e instanceof Error ? e.message : "Preview reset failed."); }
          }} />}
        </>}
      </main>
    </div>
    {toast && <div className="toast" role="status"><CheckCircle2 size={18} />{toast}<button className="icon-button" aria-label="Dismiss notification" onClick={() => setToast("")}><X size={15} /></button></div>}
    {editor && <LeadEditor lead={editor === "new" ? undefined : editor} onClose={() => setEditor(null)} save={saveLead} remove={deleteLead} />}
    {showSetup && <Modal title="Make it your own." onClose={() => setShowSetup(false)}><p className="modal-description">SocialDesk is built for Vercel and Supabase PostgreSQL. Your accounts and live data need a few things in place first.</p><ol className="setup-steps"><li><span>1</span><div><h3>Create a Supabase project</h3><p>Apply the SQL migration, enable email authentication, and configure your email delivery.</p></div></li><li><span>2</span><div><h3>Connect your environment</h3><p>Set the Supabase URL, anon key, service-role key, app URL, and encryption key in Vercel. Never share keys in chat.</p></div></li><li><span>3</span><div><h3>Register your social apps</h3><p>Add Instagram Business Login and TikTok Login Kit, register the callback URLs, and obtain platform approval.</p></div></li></ol><div className="notice">The project README includes the exact setup steps and API contract. No database or social accounts are connected in preview mode.</div><div className="modal-footer"><a className="button secondary" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Open Supabase<ExternalLink size={15} /></a><button className="button primary" onClick={() => setShowSetup(false)}>Got it<Check size={15} /></button></div></Modal>}
  </div></RegionalContext.Provider></OrganizationContext.Provider>;
}

function Range({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="select-wrap date-select"><CalendarDays size={15} /><select aria-label="Date range" value={value} onChange={e => onChange(e.target.value)}><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">All time</option></select><ChevronDown size={13} /></label>;
}

function CurrencyTotals({ leads }: { leads: Lead[] }) {
  const totals = new Map<string, number>();
  leads.forEach(lead => totals.set(lead.currency, (totals.get(lead.currency) ?? 0) + lead.value));
  return totals.size ? [...totals].map(([currency, value]) => <span className="currency-total" key={currency}>{money(value, currency)}</span>) : <span>No deal value</span>;
}

function Stat({ label, value, icon, detail, tone, values }: { label: string; value: React.ReactNode; icon: React.ReactNode; detail: string; tone: string; values: number[] }) {
  const data = values.slice(-8);
  const max = Math.max(...data, 1);
  const points = data.length ? data.map((v, i) => `${i * 68 / Math.max(data.length - 1, 1)},${24 - v / max * 20}`).join(" ") : "0,24 68,24";
  return <section className={`stat-card stat-${tone}`}><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-value">{value}<svg viewBox="0 0 72 30" className="sparkline" aria-hidden="true"><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg></div><div className="stat-detail"><span className="detail-dot" />{detail}</div></section>;
}

function LeadChart({ leads, range, now }: { leads: Lead[]; range: string; now: number }) {
  const preferences = useRegion();
  const days = range === "all" ? Math.max(30, ...leads.map(l => Math.ceil((now - new Date(l.created_at).getTime()) / 86400000) + 1)) : Number(range);
  const start = now - days * 86400000;
  const buckets = Array.from({ length: 7 }, (_, i) => ({
    label: new Date(start + (i + 0.5) * days / 7 * 86400000).toLocaleDateString(preferences.locale, { month: "short", day: "numeric", timeZone: preferences.timezone }),
    instagram: 0, tiktok: 0, manual: 0
  }));
  leads.forEach(l => {
    const index = Math.min(6, Math.max(0, Math.floor((new Date(l.created_at).getTime() - start) / (days / 7 * 86400000))));
    buckets[index][l.platform]++;
  });
  const max = Math.max(4, ...buckets.map(b => Math.max(b.instagram, b.tiktok, b.manual)));
  const path = (platform: Platform) => buckets.map((b, i) => `${i ? "L" : "M"}${48 + i * 87} ${174 - b[platform] / max * 142}`).join(" ");
  return <section className="panel chart-panel"><div className="panel-heading"><div><h2>Every hello counts <span className="subtle-dot" /></h2><p>New leads finding their way to your business.</p></div><span className="chart-period">By channel<ChevronDown size={13} /></span></div><div className="chart-legend"><span><i className="legend-mint" />Instagram</span><span><i className="legend-peach" />TikTok</span>{leads.some(l => l.platform === "manual") && <span><i className="legend-lilac" />Manual</span>}</div><div className="line-chart"><svg viewBox="0 0 600 215" role="img" aria-label={`New leads by channel over ${days} days`}><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#459d83" stopOpacity=".17" /><stop offset="100%" stopColor="#459d83" stopOpacity="0" /></linearGradient></defs>{[0, 1, 2, 3, 4].map(t => <g key={t}><line x1="48" x2="580" y1={174 - t * 35.5} y2={174 - t * 35.5} stroke="#edf0ed" strokeDasharray={t === 0 ? undefined : "4 4"} /><text x="30" y={178 - t * 35.5} textAnchor="end">{Number((t * max / 4).toFixed(1))}</text></g>)}<path d={`${path("instagram")} L570 174 L48 174 Z`} fill="url(#chart-fill)" /><path d={path("instagram")} stroke="#40997d" /><path d={path("tiktok")} stroke="#e4a181" />{leads.some(l => l.platform === "manual") && <path d={path("manual")} stroke="#a49ac5" />}{buckets.map((b, i) => <g key={i}><circle cx={48 + i * 87} cy={174 - b.instagram / max * 142} r="3" fill="#40997d"><title>{b.label}: {b.instagram} Instagram leads</title></circle><text x={48 + i * 87} y="205" textAnchor="middle">{b.label}</text></g>)}</svg></div><div className="chart-bottom"><span><span className="live-dot" />{leads.length} new opportunities in this period</span><span>Keep the conversation going<ArrowUpRight size={13} /></span></div></section>;
}

function SourceChart({ leads }: { leads: Lead[] }) {
  const instagram = leads.filter(l => l.platform === "instagram").length;
  const tiktok = leads.filter(l => l.platform === "tiktok").length;
  const manual = leads.length - instagram - tiktok;
  const percent = (n: number) => leads.length ? n / leads.length * 100 : 0;
  const ig = percent(instagram);
  const tt = percent(tiktok);
  return <section className="panel source-panel"><div className="panel-heading"><div><h2>Where it all begins</h2><p>Your leads, by platform.</p></div><BarChart3 size={17} className="muted" /></div><div className="source-content"><div className="donut" role="img" aria-label={`${instagram} Instagram, ${tiktok} TikTok, ${manual} manual leads`} style={{ background: leads.length ? `conic-gradient(#4e947d 0% ${ig}%, #e8ad90 ${ig}% ${ig + tt}%, #c1b6d6 ${ig + tt}% 100%)` : "#e9eeeb" }}><div><span>{leads.length}</span><small>Total leads</small></div></div><div className="source-list">{([["instagram", instagram], ["tiktok", tiktok], ["manual", manual]] as const).map(([platform, count]) => <div key={platform}><PlatformBadge platform={platform} /><strong>{count}</strong><span>{Math.round(percent(count))}%</span></div>)}</div></div><div className="source-note"><Sparkles size={14} /><span>{leads.length ? `${instagram >= tiktok ? "Instagram" : "TikTok"} is your leading social channel. Keep showing up.` : "Your next connection is out there."}</span></div></section>;
}

function LeadTable({ leads, edit, changeStage, busy, compact = false }: {
  leads: Lead[]; edit: (lead: Lead) => void; changeStage: (lead: Lead, stage: Stage) => Promise<void>; busy: boolean; compact?: boolean;
}) {
  const canEdit = canEditOrganization(useOrganization().role);
  if (!leads.length) return <Empty title="A fresh start for new connections." text="Add your first lead, adjust your filters, or connect a lead source." />;
  return <div className="table-scroll"><table className={compact ? "compact-table" : ""}>
    <thead><tr><th>Lead <ArrowDown size={11} /></th><th>Platform</th><th>Status</th><th>Deal value</th>{!compact && <th>Follow-up</th>}<th><span className="sr-only">Actions</span></th></tr></thead>
    <tbody>{leads.map((lead, i) => <tr key={lead.id}>
      <td><button className="table-person" onClick={() => edit(lead)}><Avatar name={lead.name} index={i} /><span><strong>{lead.name}</strong><small>{lead.handle ? `@${lead.handle.replace(/^@/, "")}` : lead.email || lead.company || "New connection"}</small></span></button></td>
      <td><PlatformBadge platform={lead.platform} /></td>
      <td><label className={`stage-badge stage-${lead.stage}`}><span /><select aria-label={`Stage for ${lead.name}`} value={lead.stage} disabled={busy || !canEdit} onChange={e => void changeStage(lead, e.target.value as Stage)}>{stages.map(s => <option key={s} value={s}>{stageLabels[s]}</option>)}</select></label></td>
      <td className="value-cell">{money(lead.value, lead.currency)}</td>
      {!compact && <td className="muted">{lead.next_follow_up ? shortDate(lead.next_follow_up) : "Not scheduled"}</td>}
      <td><button className="icon-button row-open" aria-label={`Open ${lead.name}`} onClick={() => edit(lead)}><ArrowUpRight size={16} /></button></td>
    </tr>)}</tbody>
  </table></div>;
}

function Empty({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><span><Users size={25} /></span><h3>{title}</h3><p>{text}</p></div>;
}

function LeadEditor({ lead, onClose, save, remove }: { lead?: Lead; onClose: () => void; save: (input: LeadInput, existing?: Lead) => Promise<void>; remove: (lead: Lead) => Promise<void> }) {
  const preferences = useRegion();
  const readOnly = !canEditOrganization(useOrganization().role);
  const [currency, setCurrency] = useState(lead?.currency ?? preferences.currency);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      if (readOnly) throw new Error("Your organization role is read-only.");
      const data = new FormData(event.currentTarget);
      const input = leadInput.parse({
        ...Object.fromEntries(data), value: Number(data.get("value"))
      });
      await save(input, lead); onClose();
    } catch (e) { setError(e instanceof Error ? e.message : "The lead could not be saved."); }
    finally { setBusy(false); }
  }
  return <Modal title={lead ? "A connection worth keeping." : "Start with a hello."} onClose={() => { if (!busy) onClose(); }} wide>
    <p className="modal-description">{lead ? "A little context goes a long way. Keep this relationship moving." : "Add a new lead and give your next opportunity a place to grow."}</p>
    {readOnly && <p className="notice">Viewer access: customer details are read-only.</p>}
    <form onSubmit={submit}><fieldset className="lead-fields" disabled={readOnly || busy}><div className="form-grid">
      <label>Full name <span className="required">*</span><input name="name" defaultValue={lead?.name} placeholder="e.g. Olivia Rhye" required maxLength={120} autoFocus /></label>
      <label>Company<input name="company" defaultValue={lead?.company} placeholder="Company or brand" maxLength={120} /></label>
      <label>Email<input name="email" type="email" defaultValue={lead?.email} placeholder="hello@company.com" /></label>
      <label>Phone<input name="phone" type="tel" defaultValue={lead?.phone} placeholder="Include country calling code" maxLength={40} /></label>
      <label>Platform<select name="platform" defaultValue={lead?.platform ?? "instagram"}>{platforms.map(p => <option key={p} value={p}>{p === "tiktok" ? "TikTok" : p === "instagram" ? "Instagram" : "Manual"}</option>)}</select></label>
      <label>Social handle<input name="handle" defaultValue={lead?.handle} placeholder="@yourconnection" maxLength={100} /></label>
      <label>Stage<select name="stage" defaultValue={lead?.stage ?? "new"}>{stages.map(s => <option key={s} value={s}>{stageLabels[s]}</option>)}</select></label>
      <label>Currency{lead ? <input name="currency" aria-label="Currency" value={currency} readOnly /> : <select name="currency" aria-label="Currency" value={currency} onChange={event => setCurrency(event.target.value)}>{currencyOptions.map(code => <option key={code} value={code}>{code}</option>)}</select>}</label>
      <label>Deal value ({currency})<input name="value" type="number" defaultValue={lead?.value ?? 0} min="0" max="999999999" step={currencyStep(currency)} required /></label>
      <label>Next follow-up<input name="next_follow_up" type="date" defaultValue={lead?.next_follow_up ?? ""} /></label>
      <label className="span-two">Relationship notes<textarea name="notes" defaultValue={lead?.notes} placeholder="What are they interested in? What should happen next?" rows={3} maxLength={5000} /></label>
    </div></fieldset>{error && <div className="notice error" role="alert">{error}</div>}<div className="modal-footer">{lead && !readOnly ? <button className={`button ${confirm ? "danger" : "text-danger"}`} type="button" disabled={busy} onClick={async () => {
    if (!confirm) { setConfirm(true); return; }
    setBusy(true); setError("");
    try { await remove(lead); onClose(); } catch (e) { setError(e instanceof Error ? e.message : "Delete failed."); } finally { setBusy(false); }
  }}>{confirm ? "Confirm deletion" : "Delete lead"}</button> : <span className="form-hint"><ShieldCheck size={14} />Private to your organization</span>}<div><button className="button secondary" type="button" onClick={onClose} disabled={busy}>{readOnly ? "Close" : "Cancel"}</button>{!readOnly && <button className="button primary" disabled={busy}>{busy ? <Loader2 className="spin" size={16} /> : <Check size={16} />}{busy ? "Saving..." : "Save lead"}</button>}</div></div></form></Modal>;
}

function Connections({ preview, connections, keys, refresh, notify }: { preview: boolean; connections: Connection[]; keys: LeadKey[]; refresh: () => Promise<void>; notify: (message: string) => void }) {
  const organization = useOrganization();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [newKey, setNewKey] = useState("");
  const [label, setLabel] = useState("");
  async function action(id: string, fn: () => Promise<void>) {
    setBusy(id); setError("");
    try { await fn(); } catch (e) { setError(e instanceof Error ? e.message : "This action failed."); }
    finally { setBusy(""); }
  }
  return <div className="connections-page">
    {error && <div className="notice error" role="alert">{error}</div>}
    <div className="notice connection-notice"><ShieldCheck size={20} /><span>Official account connections, not scraping. Connect accounts you manage with their owners&apos; consent. Profile authorization does not import followers, DMs, or advertising leads.</span></div>
    <div className="connection-grid">{(["instagram", "tiktok"] as const).map(provider => {
      const connection = connections.find(c => c.provider === provider);
      const expired = connection && new Date(connection.expires_at) < new Date();
      return <section className="panel connection-card" key={provider}><div className="connection-card-top"><span className={`connection-icon ${provider}`}>{provider === "instagram" ? <Instagram size={28} /> : <TikTok size={27} />}</span><span className={`connection-status ${connection && !expired ? "connected" : ""}`}>{connection ? expired ? "Reconnect needed" : "Connected" : "Not connected"}</span></div><h2>{provider === "instagram" ? "Instagram" : "TikTok"}</h2><p>{provider === "instagram" ? "Connect your professional account with Instagram Business Login." : "Verify your TikTok account with Login Kit and the official Display API."}</p>{connection && <div className="connected-account"><strong>{connection.account_name}</strong><small>Authorization expires {shortDate(connection.expires_at)}</small></div>}<div className="connection-features"><span><Check size={14} />Verified account identity</span><span><Check size={14} />Encrypted server-side credentials</span><span><Check size={14} />Refresh and expiration checks</span></div><div className="connection-actions"><button className="button primary" disabled={Boolean(busy)} onClick={() => void action(provider, async () => {
        if (preview) throw new Error("Connect Supabase and configure your approved developer app before authorizing an account. Follow the project README.");
        const { url } = await api<{ url: string }>(`/api/connect/${provider}`, "POST", undefined, organization.id);
        location.assign(url);
      })}>{busy === provider ? <Loader2 className="spin" size={16} /> : <Plus size={16} />}{connection ? "Reconnect account" : "Connect account"}</button>{connection && <><button className="button secondary" disabled={Boolean(busy)} onClick={() => void action(connection.id, async () => { await api(`/api/connections/${connection.id}`, "POST", undefined, organization.id); await refresh(); notify("Connection verified and credentials refreshed where needed."); })}>Verify</button><button className="text-button text-danger" disabled={Boolean(busy)} onClick={() => void action(connection.id, async () => { await api(`/api/connections/${connection.id}`, "DELETE", undefined, organization.id); await refresh(); notify("Local connection removed. Revoke SocialDesk permissions in the platform's account settings as well."); })}>Disconnect</button></>}</div></section>;
    })}</div>
    <section className="panel ingestion-panel"><div className="panel-heading"><div><h2>Let the right leads find you.</h2><p>Receive opted-in leads from approved ad-lead connectors or your own forms.</p></div><span className="muted-pill">Server-to-server API</span></div><div className="ingestion-content"><p>Generate a scoped key and send JSON to the endpoint below on your application domain. Each key belongs only to this organization. Repeated external IDs are ignored, keeping your pipeline updates intact.</p><code className="endpoint">POST /api/integrations/leads</code><div className="notice warning">This is a SocialDesk connector endpoint, not a native Meta or TikTok webhook. Ad-lead retrieval and mapping must be configured in an approved integration with the required platform permissions.</div><form className="key-form" onSubmit={event => {
      event.preventDefault();
      void action("key", async () => {
        if (preview) throw new Error("API keys require a configured Supabase database and a signed-in account.");
        const { key } = await api<{ key: string }>("/api/keys", "POST", { label }, organization.id);
        setNewKey(key); setLabel(""); await refresh();
      });
    }}><label>Key label<input value={label} onChange={e => setLabel(e.target.value)} placeholder="e.g. Website contact form" required maxLength={80} /></label><button className="button primary" disabled={Boolean(busy) || keys.length >= 5}><Plus size={16} />Create key</button></form>{newKey && <div className="notice"><strong>Copy this key now. It is shown only once.</strong><code className="secret-key">{newKey}</code><button className="text-button" onClick={() => setNewKey("")}>I have saved the key</button></div>}{keys.map(key => <div className="api-key-row" key={key.id}><span><strong>{key.label}</strong><small>Created {shortDate(key.created_at)}</small></span><button className="text-button text-danger" disabled={Boolean(busy)} onClick={() => void action(key.id, async () => { await api("/api/keys", "DELETE", { id: key.id }, organization.id); await refresh(); notify("Ingestion key revoked."); })}>Revoke</button></div>)}</div></section>
  </div>;
}

function Settings({ preview, email, onSetup, onReset, savePreferences }: {
  preview: boolean; email: string; onSetup: () => void; onReset: () => void;
  savePreferences: (preferences: RegionalPreferences) => Promise<void>;
}) {
  const router = useRouter();
  const preferences = useRegion();
  const organization = useOrganization();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  return <div className="settings-grid"><section className="panel settings-card">
    <span className="settings-icon"><Globe2 size={22} /></span><h2>Your place in the world.</h2>
    <p>App access is open to every listed country and region. Confirm your operating location and regional preferences.</p>
    <RegionalForm initial={preferences} save={savePreferences} />
  </section><div className="settings-account-column"><section className="panel settings-card"><span className="settings-icon"><Users size={22} /></span><h2>Your corner of the internet.</h2><p>Every lead, note, and follow-up belongs to this organization and is protected by PostgreSQL row-level security. Regional preferences remain personal to your account.</p><dl><div>  <dt>Username</dt><dd>{email}</dd></div><div><dt>Organization</dt><dd>{organization.name}</dd></div><div><dt>Your role</dt><dd>{organization.role}</dd></div><div><dt>Country or region</dt><dd>{countryMap.get(preferences.country_code)?.name}</dd></div><div><dt>Default currency</dt><dd>{preferences.currency}</dd></div><div><dt>Data storage</dt><dd>{preview ? "This browser only" : "Supabase PostgreSQL"}</dd></div></dl><Link className="button secondary" href="/organizations">Switch organization<ArrowUpRight size={16} /></Link>{preview ? <button className="button primary" onClick={onSetup}>Set up your live workspace<ArrowUpRight size={16} /></button> : <><a className="button secondary" href="/reset-password">Change password<ArrowUpRight size={16} /></a><button className="button secondary" disabled={busy} onClick={async () => {
    setBusy(true); setError("");
    try { const { error } = await browserDatabase().auth.signOut(); if (error) throw error; router.push("/login"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "Sign-out failed."); setBusy(false); }
  }}><LogOut size={16} />Sign out</button></>}{error && <p className="notice error" role="alert">{error}</p>}</section><section className="panel settings-card"><span className="settings-icon peach"><ShieldCheck size={22} /></span><h2>Clear boundaries. Better trust.</h2><p>Only store leads you have a lawful basis to contact. Platform profile connections do not grant permission to scrape personal data or send unsolicited messages.</p><div className="notice">Use the lead editor to update or permanently delete contact data. Revoking an ingestion key immediately prevents new requests using that key.</div>{preview && <><h3>Start the preview fresh</h3><p>Restore the sample workspace and remove your local preview edits.</p><button className="button secondary" onClick={() => { if (confirm) { onReset(); setConfirm(false); } else setConfirm(true); }}>{confirm ? "Confirm reset preview data" : "Reset preview data"}</button></>}</section></div></div>;
}
