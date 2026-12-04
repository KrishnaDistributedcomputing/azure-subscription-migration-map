"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserDatabase } from "@/lib/supabase";
import { accountPassword } from "@/lib/accounts";
import { errorMessage } from "@/lib/errors";

export default function ResetPassword() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const input = new FormData(event.currentTarget);
      const password = accountPassword.parse(input.get("password"));
      if (password !== input.get("confirm_password")) throw new Error("The new passwords do not match.");
      const db = browserDatabase();
      const { data: { user }, error: userError } = await db.auth.getUser();
      if (userError || !user?.email) throw new Error("Sign in before changing your password. For recovery, contact your platform administrator.");
      const verified = await db.auth.signInWithPassword({ email: user.email, password: String(input.get("current_password")) });
      if (verified.error) throw new Error("The current password is incorrect.");
      const { error } = await db.auth.updateUser({ password });
      if (error) throw error;
      router.push("/organizations"); router.refresh();
    } catch (e) { setError(errorMessage(e, "Password reset failed.")); }
    finally { setBusy(false); }
  }
  return <main className="reset-wrap"><form className="panel reset-card" onSubmit={submit}><span className="eyebrow">SOCIALDESK</span><h1>Change your password.</h1><label>Current password<input name="current_password" type="password" required maxLength={128} autoComplete="current-password" /></label><label>New password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" /></label><label>Confirm new password<input name="confirm_password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" /></label>{error && <p className="notice error" role="alert">{error}</p>}<button className="button primary" disabled={busy}>{busy ? "Saving..." : "Update password"}</button><a href="/organizations">Back to your organizations</a></form></main>;
}
