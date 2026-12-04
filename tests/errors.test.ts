import { describe, expect, it } from "vitest";
import { ZodError } from "zod";
import { accountCredentials, usernameHint } from "../src/lib/accounts";
import { errorMessage } from "../src/lib/errors";

describe("readable validation errors", () => {
  it("shows username guidance without exposing serialized validation details", () => {
    const result = accountCredentials.safeParse({ username: "user@example.com", password: "ExamplePassword-OnlyForTests" });
    expect(result.success).toBe(false);
    if (result.success) throw new Error("Invalid username was accepted.");
    expect(errorMessage(result.error, "Invalid account.")).toBe(usernameHint);
    expect(errorMessage(result.error, "Invalid account.")).not.toMatch(/invalid_format|regex|"path"|\[|\]/);
  });
  it("keeps all validation messages readable without echoing submitted credentials", () => {
    const result = accountCredentials.safeParse({ username: "invalid username", password: "tiny-pass" });
    if (result.success) throw new Error("Invalid credentials were accepted.");
    const message = errorMessage(result.error, "Invalid account.");
    expect(message).toContain(usernameHint);
    expect(message).toContain("Use at least 12 characters.");
    expect(message).not.toContain("tiny-pass");
  });
  it("preserves ordinary errors and explicit fallbacks", () => {
    expect(errorMessage(new Error("Access denied."), "Please retry.")).toBe("Access denied.");
    expect(errorMessage(null, "Please retry.")).toBe("Please retry.");
    expect(errorMessage(new ZodError([]), "Please retry.")).toBe("Please retry.");
  });
});
