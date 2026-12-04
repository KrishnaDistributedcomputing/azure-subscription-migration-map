import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { AccessError, requireSameOrigin, routeError, serverDatabase } from "@/lib/server";
import { productFeedbackInput, productFeedbackSaved } from "@/lib/product-feedback";

async function readFeedbackBody(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") throw new AccessError("Submit feedback as JSON.", 415);
  const reader = request.body?.getReader();
  if (!reader) throw new AccessError("Feedback is required.", 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        throw new AccessError("Feedback is too large. Keep your comments under 2,000 characters.", 413);
      }
      chunks.push(chunk.value);
    }
  } finally { reader.releaseLock(); }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw new AccessError("Feedback could not be read. Please retry.", 400); }
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const input = productFeedbackInput.parse(await readFeedbackBody(request));
    const secret = process.env.FEEDBACK_SUBMISSION_SECRET;
    if (!secret || !/^[a-f0-9]{64}$/.test(secret)) throw new AccessError("Feedback collection is not configured yet. Please try again later.", 503);
    const address = (request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
    if (!isIP(address)) throw new AccessError("Your submission source could not be verified. Please retry.", 503);
    const rateKey = createHmac("sha256", secret).update(address).digest("hex");
    const db = await serverDatabase();
    const { data, error } = await db.rpc("submit_product_feedback", {
      p_token: secret, p_rate_key: rateKey, p_request_id: input.request_id,
      p_interest: input.interest, p_amount: input.amount, p_currency: input.currency,
      p_billing_period: input.billing_period, p_comments: input.comments, p_consent: input.consent
    });
    if (error) {
      if (error.code === "P0001" && error.message === "feedback_rate_limit") throw new AccessError("Too many feedback submissions. Please try again in an hour.", 429);
      if (error.code === "23505") throw new AccessError("This submission has already been saved with different details. Reopen the form and try again.", 409);
      console.error("[SocialDesk feedback storage]", error.code);
      throw new AccessError("Your feedback could not be saved. Please try again later.", 503);
    }
    const saved = productFeedbackSaved.safeParse({ id: data });
    if (!saved.success) throw new AccessError("Your feedback was not confirmed as saved. Please retry.", 503);
    return NextResponse.json(saved.data, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
