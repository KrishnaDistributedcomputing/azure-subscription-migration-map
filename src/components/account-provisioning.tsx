"use client";

import { useState } from "react";
import { api } from "@/lib/client-api";
import { suggestAdminUsername, suggestUsername } from "@/lib/accounts";
import { errorMessage } from "@/lib/errors";
import { organizationRole, organizationRoles, type OrganizationAccess, type OrganizationRole } from "@/lib/organizations";
import { InvitationLink } from "./invitation-link";

export function AccountProvisioning({ preview, organization, reset = false }: {
  preview: boolean; organization?: OrganizationAccess; reset?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountRole, setAccountRole] = useState<OrganizationRole>("member");
  const [generated, setGenerated] = useState(false);
  const roles = organization?.role === "owner" ? organizationRoles : organizationRoles.filter(role => role !== "owner");
  const professional = Boolean(organization && (accountRole === "owner" || accountRole === "admin"));
  function generateName(role: OrganizationRole) {
    setError(""); setMessage(""); setLink("");
    try {
      setAccountName(organization && (role === "owner" || role === "admin") ? suggestAdminUsername(organization) : suggestUsername());
      setGenerated(true);
    } catch (error) {
      setAccountName(""); setGenerated(false);
      setError(errorMessage(error, "A username could not be generated. Please retry."));
    }
  }
  return <section className="panel settings-card account-provisioning"><h2>{reset ? "Reset an account password" : "Create a user account"}</h2><p>{reset
    ? "Only platform administrators can reset global account passwords. Organization roles do not grant access to another organization through password recovery."
    : "Create a unique username and initial password. Share credentials privately; saved passwords cannot be retrieved. No email is required."}</p>
    <form onSubmit={async event => {
      event.preventDefault();
      if (preview) { setError("Account changes are unavailable in the local preview."); return; }
      setBusy(true); setError(""); setMessage(""); setLink("");
      const form = event.currentTarget; const data = new FormData(form);
      try {
        const result = await api<{ username?: string; invitationUrl?: string }>("/api/accounts", reset ? "PATCH" : "POST", {
          username: data.get("username"), password: data.get("password"),
          ...(organization ? { organization_id: organization.id, role: data.get("role") } : {})
        });
        setMessage(reset ? "Password reset. Share the replacement password privately." : `Account ${result.username} created. Share the credentials privately.`);
        setLink(result.invitationUrl ?? ""); setAccountName(""); setAccountRole("member"); setGenerated(false); form.reset();
      } catch (e) { setError(e instanceof Error ? e.message : "Account management failed."); }
      finally { setBusy(false); }
    }}><div className="form-grid"><label>Username<input name="username" value={accountName} onChange={event => { setAccountName(event.target.value); setGenerated(false); }} required minLength={3} maxLength={32} autoComplete="off" autoCapitalize="none" spellCheck={false} disabled={busy || preview} /></label><label>{reset ? "Replacement password" : "Initial password"}<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" disabled={busy || preview} /></label>{organization && <label>New account role<select name="role" value={accountRole} disabled={busy} onChange={event => {
        const role = organizationRole.parse(event.target.value);
        const nextProfessional = role === "owner" || role === "admin";
        setAccountRole(role);
        if (generated && nextProfessional !== professional) generateName(role);
      }}>{roles.map(role => <option key={role} value={role}>{role}</option>)}</select></label>}</div>
      {!reset && <p className="region-hint">{professional
        ? `Administrator suggestions use ${organization?.name}'s name with an admin suffix. Existing account usernames are never renamed.`
        : "Try a family-friendly Star Wars or Harry Potter-inspired name."} Suggestions are not reserved; if a name is taken, generate another. You can also enter your own username.</p>}
      {preview && organization && <p className="region-hint">Preview names and roles only. Real account creation is disabled.</p>}
      <div className="account-actions">{!reset && <button className="button secondary" type="button" disabled={busy} onClick={() => generateName(accountRole)}>{professional ? "Suggest admin username" : "Suggest fun username"}</button>}
      <button className="button primary" disabled={busy || preview}>{busy ? "Saving..." : reset ? "Reset password" : organization ? "Create account & invitation" : "Create username account"}</button></div>
    </form>{error && <p className="notice error" role="alert">{error}</p>}{message && <p className="notice" role="status">{message}</p>}{link && <InvitationLink url={link} />}
  </section>;
}
