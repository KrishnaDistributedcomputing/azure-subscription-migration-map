"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, ArrowUpRight, LogOut, ShieldCheck } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import { browserDatabase } from "@/lib/supabase";
import { organizationPath, type OrganizationAccess } from "@/lib/organizations";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client-api";
import { errorMessage } from "@/lib/errors";

export function OrganizationDirectory({ organizations, email, platformAdmin, preview = false, initialError = "" }: {
  organizations: OrganizationAccess[]; email: string; platformAdmin: boolean; preview?: boolean; initialError?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState(initialError);
  const [busy, setBusy] = useState(false);
  return <main className="organization-page">
    <header className="organization-header"><Link href="/" className="brand"><SocialDeskLogo /></Link><span className="global-tag"><ShieldCheck size={16} />One account. Separate organizations.</span></header>
    <section className="organization-intro"><span className="eyebrow">YOUR ORGANIZATIONS</span><h1>A place for every team.</h1><p>Choose an organization. Your role and customer data are kept separate in each workspace.</p><div className="organization-account"><span>{email}</span>{!preview && <button className="text-button" disabled={busy} onClick={async () => {
      setBusy(true); setError("");
      try { const { error } = await browserDatabase().auth.signOut(); if (error) throw error; router.push("/login"); router.refresh(); }
      catch (e) { setError(e instanceof Error ? e.message : "Sign-out failed."); setBusy(false); }
    }}><LogOut size={15} />Sign out</button>}</div></section>
    {preview && <div className="notice warning">Local preview only. Creating organizations requires Supabase and migrations 001 through 006.</div>}
    {error && <div className="notice error" role="alert">{error}</div>}
    <div className="organization-cards">{organizations.map(organization => <Link className="panel organization-card" key={organization.id} href={organizationPath(organization.slug)}><span className="settings-icon"><Building2 size={24} /></span><span className="muted-pill">{organization.is_demo ? `Sample data / ${organization.role}` : organization.role}</span><h2>{organization.name}</h2><p>/org/{organization.slug}</p><span className="arrow-link">Open workspace <ArrowUpRight size={17} /></span></Link>)}</div>
    <section className="panel settings-card organization-create-card"><h2>Explore with sample data</h2><p>Open your separate SocialDesk Demo workspace with 24 fictional leads across eight countries, all pipeline stages, notes, follow-ups, and reports. Customer workspaces stay unchanged.</p>
      <button className="button secondary" disabled={busy || preview} onClick={async () => {
        setError(""); setBusy(true);
        try {
          const result = await api<{ slug: string }>("/api/organizations/demo", "POST", {});
          router.push(organizationPath(result.slug)); router.refresh();
        } catch (error) { setError(errorMessage(error, "Your demo workspace could not be opened.")); setBusy(false); }
      }}>{busy ? "Opening..." : "Open sample workspace"}<ArrowUpRight size={16} /></button>
      <p className="region-hint">Only you are added as owner. No fake users, live social connections, invitations, or API keys are created. Reopening keeps your edits and does not add duplicates. Your account settings stay unchanged.</p>
    </section>
    <section className="panel settings-card organization-create-card"><h2>Create your organization</h2><p>Enter a name and start working. You become the owner automatically; we create the workspace URL for you.</p>
      <form onSubmit={async event => {
        event.preventDefault(); setError(""); setBusy(true);
        const data = new FormData(event.currentTarget);
        try {
          const result = await api<{ slug: string }>("/api/organizations", "POST", { name: data.get("name") });
          router.push(organizationPath(result.slug)); router.refresh();
        } catch (error) { setError(errorMessage(error, "Your organization could not be created.")); setBusy(false); }
      }}><label>Organization name<input name="name" required maxLength={100} placeholder="Your business or team name" disabled={busy || preview} /></label>
        <button className="button primary" disabled={busy || preview}>{busy ? "Creating..." : "Create & open workspace"}<ArrowUpRight size={16} /></button>
      </form><p className="region-hint">Joining an existing team instead? Open the invitation link shared by its administrator. Creating a workspace does not grant access to other organizations.</p>
    </section>
    {!preview && <Link className="button secondary" href="/reset-password">Change password</Link>}
    {platformAdmin && <Link className="button primary" href="/platform">Onboard a customer organization <ArrowUpRight size={16} /></Link>}
  </main>;
}
