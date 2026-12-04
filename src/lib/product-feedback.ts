import { z } from "zod";
import { currencyCode, currencyStep } from "./regions";

export const buyingInterest = { yes: "Yes, I would pay for SocialDesk", maybe: "Maybe, I need more information", free_only: "Only if it is free", no: "No, it is not for me" };
export const paymentPeriods = { monthly: "Per month", annual: "Per year", one_time: "One-time purchase" };
export const productFeedbackInput = z.object({
  request_id: z.uuid(),
  interest: z.enum(["yes", "maybe", "free_only", "no"]),
  amount: z.number().finite().min(0).max(999999999).nullable(),
  currency: currencyCode,
  billing_period: z.enum(["monthly", "annual", "one_time"]),
  comments: z.string().trim().max(2000),
  consent: z.literal(true, { error: "Please agree to save your feedback." }),
  website: z.string().max(0, "Leave the website field empty.")
}).strict().superRefine((input, context) => {
  if (input.interest === "yes" && input.amount === null) context.addIssue({ code: "custom", path: ["amount"], message: "Tell us the maximum price you would be comfortable paying." });
  if ((input.interest === "yes" || input.interest === "maybe") && input.amount === 0) context.addIssue({ code: "custom", path: ["amount"], message: "Choose 'Only if it is free' for a zero-price preference." });
  if ((input.interest === "no" || input.interest === "free_only") && input.amount !== null) context.addIssue({ code: "custom", path: ["amount"], message: "A price is not needed for this buying-interest choice." });
  if (input.amount !== null && currencyCode.safeParse(input.currency).success && !z.number().multipleOf(currencyStep(input.currency)).safeParse(input.amount).success) {
    context.addIssue({ code: "custom", path: ["amount"], message: "Use the supported decimal precision for your selected currency." });
  }
});
export type ProductFeedbackInput = z.infer<typeof productFeedbackInput>;
export const productFeedbackSaved = z.object({ id: z.uuid() });
