"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, ShieldCheck, Users } from "lucide-react";
import { api } from "@/lib/client-api";
import { organizationPath, organizationRoles, type OrganizationAccess, type OrganizationInvitation, type OrganizationMember, type OrganizationRole } from "@/lib/organizations";
import { useRouter } from "next/navigation";
import { AccountProvisioning } from "./account-provisioning";
import { InvitationLink } from "./invitation-link";

export function OrganizationTeam({ organization, userId, preview, now }: { organization: OrganizationAccess; userId: string; preview: boolean; now: number }) {
  const router = useRouter();
  const [members, setMembers] = useState<OrganizationMember[]>([]);
  const [invitations, setInvitations] = useState<OrganizationInvitation[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(!preview);
  const [link, setLink] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const path = `/api/organizations/${organization.id}`;
  const roles = organization.role === "owner" ? organizationRoles : organizationRoles.filter(role => role !== "owner");
  const fetchTeam = useCallback(() => api<{ members: OrganizationMember[]; invitations: OrganizationInvitation[] }>(`/api/organizations/${organization.id}`, "GET"), [organization.id]);
  async function load() {
    const result = await fetchTeam();
    setMembers(result.members); setInvitations(result.invitations);
  }
  useEffect(() => {
    if (preview) return;
    let active = true;
    void fetchTeam().then(result => { if (active) { setMembers(result.members); setInvitations(result.invitations); } })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "Users could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [fetchTeam, preview]);
  async function action(fn: () => Promise<void>) {
    setBusy(true); setError(""); setMessage("");
    try { await fn(); await load(); setConfirm(""); }
    catch (e) { setError(e instanceof Error ? e.message : "User management failed."); }
    finally { setBusy(false); }
  }
  return <div className="organization-team">
    <section className="panel settings-card"><span className="settings-icon"><ShieldCheck size={22} /></span><h2>The right access. The right people.</h2><p>{organization.name} has its own login page and independent team memberships.</p><a className="organization-login-link" href={`${organizationPath(organization.slug)}/login`}>{organizationPath(organization.slug)}/login</a>
      <div className="role-guide"><p><strong>Owner</strong> manages ownership, users, integrations, and CRM data.</p><p><strong>Admin</strong> manages non-owner users, integrations, and CRM data.</p><p><strong>Member</strong> reads, creates, edits, deletes, and exports CRM data.</p><p><strong>Viewer</strong> reads and exports CRM data, without editing it.</p></div>
      <p className="region-hint">The last owner cannot be removed or demoted. Add another owner before transferring ownership.</p>
      <p className="region-hint">Offboarding a teammate also requires reviewing shared ingestion keys and external platform grants. Membership removal does not rotate organization-owned secrets.</p>
    </section>
    <AccountProvisioning preview={preview} organization={organization} />
    <section className="panel settings-card"><span className="settings-icon"><Users size={22} /></span><h2>Invite someone into the team.</h2><p>Invite an existing username. Invitations grant access only to this organization, never to your other customer workspaces.</p>
      {preview && <div className="notice warning">User management is unavailable in the local preview. Configure Supabase and apply migrations 001 through 004 to create username accounts and manage users.</div>}
      <form onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        void action(async () => {
          setLink("");
          const result = await api<{ invitationUrl: string }>(path, "POST", { username: data.get("username"), role: data.get("role") });
          setLink(result.invitationUrl); form.reset();
        });
      }}><div className="form-grid"><label>Invite username<input name="username" required minLength={3} maxLength={32} placeholder="teammate" disabled={busy || preview} /></label><label>Organization role<select name="role" defaultValue="member" disabled={busy || preview}>{roles.map(role => <option key={role} value={role}>{role}</option>)}</select></label></div><button className="button primary" disabled={busy || preview}><Plus size={16} />Generate invitation link</button></form>
      {link && <InvitationLink url={link} />}
      {error && <div className="notice error" role="alert">{error}<button className="text-button" disabled={busy} onClick={() => void action(load)}>Retry loading users</button></div>}
      {message && <p className="notice" role="status">{message}</p>}
    </section>
    <section className="panel settings-card team-list"><h2>Organization members</h2>{loading && <p role="status">Loading members...</p>}{!preview && !loading && !members.length && <p>No members could be displayed.</p>}{members.map(member => {
      const protectedOwner = member.role === "owner" && organization.role !== "owner";
      const lastOwner = member.role === "owner" && members.filter(item => item.role === "owner").length === 1;
      return <div className="team-row" key={member.user_id}><div><strong>{member.username}</strong><small>{member.user_id === userId ? "Your membership" : "Organization member"}</small></div><label><span className="sr-only">Role for {member.username}</span><select aria-label={`Role for ${member.username}`} value={member.role} disabled={busy || protectedOwner || lastOwner} onChange={event => {
        const role = event.target.value as OrganizationRole;
        void action(async () => { await api(path, "PATCH", { user_id: member.user_id, role }); if (member.user_id === userId) router.refresh(); });
      }}>{[...new Set([member.role, ...roles])].map(role => <option key={role} value={role}>{role}</option>)}</select></label><button className="button secondary small-button text-danger" disabled={busy || protectedOwner || lastOwner} onClick={() => {
        if (confirm !== member.user_id) { setConfirm(member.user_id); return; }
        void action(async () => { await api(path, "DELETE", { user_id: member.user_id }); if (member.user_id === userId) { router.push("/organizations"); router.refresh(); } });
      }}>{confirm === member.user_id ? "Confirm removal" : "Remove"}</button></div>;
    })}</section>
    <section className="panel settings-card team-list"><h2>Invitations</h2><p>Generate a new link to replace a lost or expired invitation. Old pending links for that username are revoked.</p>{invitations.map(invitation => {
      const inactive = Boolean(invitation.accepted_at || invitation.revoked_at || new Date(invitation.expires_at).getTime() <= now);
      return <div className="team-row" key={invitation.id}><div><strong>{invitation.username}</strong><small>{invitation.role} / {invitation.accepted_at ? "Accepted" : invitation.revoked_at ? "Revoked" : inactive ? "Expired" : "Pending"}</small></div><button className="button secondary small-button" disabled={busy || inactive || (invitation.role === "owner" && organization.role !== "owner")} onClick={() => void action(async () => { await api(`${path}/invitations`, "DELETE", { id: invitation.id }); setMessage("Invitation revoked."); })}>Revoke</button></div>;
    })}{!invitations.length && <p>No invitations to display.</p>}</section>
  </div>;
}
