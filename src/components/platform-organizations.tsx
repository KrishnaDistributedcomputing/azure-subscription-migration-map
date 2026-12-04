"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, Plus } from "lucide-react";
import { api } from "@/lib/client-api";
import { organizationPath, type Organization } from "@/lib/organizations";
import { InvitationLink } from "./invitation-link";
import { AccountProvisioning } from "./account-provisioning";

export function PlatformOrganizations({ initialOrganizations, preview }: { initialOrganizations: Organization[]; preview: boolean }) {
  const [organizations, setOrganizations] = useState(initialOrganizations);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <main className="organization-page"><header className="organization-header"><Link className="back-link" href="/organizations">Back to your organizations</Link><span className="global-tag">Platform administration</span></header><section className="organization-intro"><span className="eyebrow">CUSTOMER ONBOARDING</span><h1>A workspace of their own.</h1><p>Create a customer organization, reserve its login URL, and invite its first owner. Platform access does not automatically grant access to customer CRM data.</p></section>
    {preview && <div className="notice warning">Provisioning requires Supabase, migrations 001 through 004, and an administrator account listed in PLATFORM_ADMIN_USER_IDS. This preview cannot create real organizations.</div>}
    <AccountProvisioning preview={preview} />
    <AccountProvisioning preview={preview} reset />
    <section className="panel settings-card"><span className="settings-icon"><Building2 size={24} /></span><h2>Create a customer organization</h2><form onSubmit={async event => {
      event.preventDefault(); setBusy(true); setError(""); setLink("");
      const form = event.currentTarget; const data = new FormData(form);
      try {
        const input = { name: String(data.get("name")), slug: String(data.get("slug")), username: String(data.get("username")) };
        const result = await api<{ id: string; invitationUrl: string }>("/api/platform/organizations", "POST", input);
        setLink(result.invitationUrl); setOrganizations(previous => [{ id: result.id, name: input.name, slug: input.slug, created_at: new Date().toISOString() }, ...previous]); form.reset();
      } catch (e) { setError(e instanceof Error ? e.message : "Organization provisioning failed."); }
      finally { setBusy(false); }
    }}><div className="form-grid"><label>Organization name<input name="name" required maxLength={100} disabled={preview || busy} placeholder="Acme Studio" /></label><label>Organization URL slug<input name="slug" required minLength={3} maxLength={63} pattern="[a-z0-9][a-z0-9-]{1,61}[a-z0-9]" disabled={preview || busy} placeholder="acme-studio" /></label><label className="span-two">First owner username<input name="username" required minLength={3} maxLength={32} disabled={preview || busy} placeholder="acme_owner" /></label></div><p className="region-hint">Create the owner&apos;s username account first. Login URL: /org/your-slug/login. Share credentials and the invitation privately; no email is sent.</p><button className="button primary" disabled={busy || preview}><Plus size={16} />Create organization & owner invitation</button></form>
    {error && <p className="notice error" role="alert">{error}</p>}{link && <InvitationLink key={link} url={link} />}</section>
    <section className="panel settings-card"><h2>Customer organizations</h2><p>Latest 100 organizations. Login pages expose organization names, not memberships or customer data.</p>{organizations.map(organization => <div className="team-row" key={organization.id}><div><strong>{organization.name}</strong><a href={`${organizationPath(organization.slug)}/login`}>{organizationPath(organization.slug)}/login</a></div><form className="owner-renewal" onSubmit={async event => {
      event.preventDefault(); setBusy(true); setError(""); setLink("");
      const data = new FormData(event.currentTarget);
      try { const result = await api<{ invitationUrl: string }>("/api/platform/organizations", "PATCH", { id: organization.id, username: data.get("username") }); setLink(result.invitationUrl); }
      catch (e) { setError(e instanceof Error ? e.message : "Owner invitation renewal failed."); }
      finally { setBusy(false); }
    }}><label><span className="sr-only">Owner username for {organization.name}</span><input aria-label={`Owner username for ${organization.name}`} name="username" required minLength={3} maxLength={32} placeholder="First owner username" disabled={preview || busy} /></label><button className="button secondary small-button" disabled={preview || busy}>Renew first-owner invite</button></form></div>)}<p className="region-hint">Renewal is only available before an owner has joined. Existing organizations manage ownership in Users & access.</p></section>
  </main>;
}
