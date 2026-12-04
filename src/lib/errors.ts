import { ZodError } from "zod";

export function errorMessage(error: unknown, fallback: string) {
  if (error instanceof ZodError) return error.issues.map(issue => issue.message).join(" ") || fallback;
  return error instanceof Error ? error.message : fallback;
}
