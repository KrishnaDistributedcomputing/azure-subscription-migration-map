"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { api } from "@/lib/client-api";
import { browserDatabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export function AcceptInvitation({ token, email }: { token: string; email: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <main className="organization-page"><section className="panel settings-card invitation-accept"><span className="settings-icon"><ShieldCheck size={24} /></span><span className="eyebrow">YOU&apos;RE INVITED</span><h1>A new team awaits.</h1><p>You are signed in as <strong>{email}</strong>. Accepting this invitation adds a separate organization membership to your account.</p><p>Your username must match the invited account. Invitations expire after 7 days and can only be used once.</p>{error && <p className="notice error" role="alert">{error}</p>}<button className="button primary" disabled={busy} onClick={async () => {
    setBusy(true); setError("");
    try { const result = await api<{ path: string }>("/api/invitations/accept", "POST", { token }); router.push(result.path); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "The invitation could not be accepted."); setBusy(false); }
  }}>Accept organization invitation</button><button className="button secondary" disabled={busy} onClick={async () => {
    setBusy(true); setError("");
    try { const { error } = await browserDatabase().auth.signOut(); if (error) throw error; router.push(`/login?next=${encodeURIComponent(`/invite/${token}`)}`); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "Sign-out failed."); setBusy(false); }
  }}>Use a different account</button><Link className="back-link" href="/organizations">Back to your organizations</Link></section></main>;
}
