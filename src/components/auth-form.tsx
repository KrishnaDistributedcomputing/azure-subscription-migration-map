"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import { browserDatabase } from "@/lib/supabase";
import { accountCredentials, usernameAuthEmail, usernameHint } from "@/lib/accounts";
import { errorMessage } from "@/lib/errors";
import { organizationPath, safeAuthNext } from "@/lib/organizations";

const subscribe = () => () => {};

export function AuthForm({ configured, initialError, organization, next }: {
  configured: boolean; initialError: string; organization?: { name: string; slug: string }; next?: string;
}) {
  const router = useRouter();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(initialError);
  const destination = organization ? organizationPath(organization.slug) : safeAuthNext(next);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setMessage(""); setBusy(true);
    const data = new FormData(event.currentTarget);
    try {
      const input = accountCredentials.parse({ username: data.get("username"), password: data.get("password") });
      const db = browserDatabase();
      const { error } = await db.auth.signInWithPassword({ email: usernameAuthEmail(input.username), password: input.password });
      if (error) throw new Error("The username or password is incorrect, or sign-in is temporarily unavailable.");
      router.push(destination); router.refresh();
    } catch (e) { setError(errorMessage(e, "Authentication failed. Please retry.")); }
    finally { setBusy(false); }
  }

  return <main className="auth-page">
    <section className="auth-story">
      <Link href="/" className="brand"><SocialDeskLogo /></Link>
      <div><span className="eyebrow">LESS ADMIN. MORE CONNECTION.</span><h1>Your next customer<br />is already in<br />the conversation<span>.</span></h1><p>Bring your social leads into focus.<br />Build relationships that move your business forward.</p></div>
      <small>Made for businesses that grow through social.</small>
    </section>
    <section className="auth-form-wrap">
      <Link href="/" className="back-link">Explore SocialDesk <ArrowUpRight size={16} /></Link>
      <div className="auth-form">
        <span className="eyebrow">{organization ? `${organization.name} / MEMBER ACCESS` : "YOUR RELATIONSHIPS, IN ONE PLACE"}</span>
        <h2>Welcome back.</h2>
        <p>{organization ? `Sign in to ${organization.name}. Only invited members can access this organization.` : "Sign in with the username and password provided by your administrator."}</p>
        {!configured && <div className="notice warning">Sign-in requires Supabase. Configure the environment and apply the database migrations first. The workspace is currently a local preview.</div>}
        <form onSubmit={submit}>
          <label>Username<input name="username" placeholder="your_username" required autoComplete="username" minLength={3} maxLength={32} autoCapitalize="none" spellCheck={false} aria-describedby="username-hint" /></label>
          <p className="region-hint" id="username-hint">{usernameHint}</p>
          <label>Password<input name="password" type="password" placeholder="At least 12 characters" required minLength={12} maxLength={128} autoComplete="current-password" /></label>
          {error && <div className="notice error" role="alert">{error}</div>}
          {message && <div className="notice" role="status">{message}</div>}
          <button className="button primary wide" disabled={busy || !configured || !hydrated}>{busy ? "Please wait..." : "Sign in"}<ArrowRight size={17} /></button>
        </form>
        <div className="auth-switch"><button className="text-button" disabled={!hydrated || busy} onClick={() => setMessage("Contact your platform administrator to reset your password. Password-reset emails are not used.")}>Forgot password?</button><p className="region-hint">Accounts are created by administrators. No email address is required. New team members should sign in, then open the invitation link shared by their organization administrator.</p></div>
      </div>
    </section>
  </main>;
}
