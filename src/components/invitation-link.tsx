"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function InvitationLink({ url }: { url: string }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  return <div className="notice invitation-link"><strong>Copy this invitation now. It is shown only once.</strong><p>Share it privately with the intended recipient. It expires in 7 days and requires the recipient&apos;s matching username account.</p><input aria-label="Invitation link" value={url} readOnly onFocus={event => event.currentTarget.select()} /><button className="button secondary small-button" type="button" onClick={async () => {
    setError(""); setMessage("");
    try { await navigator.clipboard.writeText(url); setMessage("Invitation copied."); }
    catch { setError("Clipboard access failed. Select and copy the invitation link manually."); }
  }}><Copy size={14} />Copy invitation</button>{message && <p role="status">{message}</p>}{error && <p className="text-danger" role="alert">{error}</p>}</div>;
}
