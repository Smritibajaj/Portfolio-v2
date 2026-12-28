import { describe, expect, it } from "vitest";
import { validateContact } from "./contact";

describe("validateContact", () => {
  it("rejects empty fields", () => {
    const result = validateContact({ name: "", email: "", message: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBeTruthy();
      expect(result.errors.email).toBeTruthy();
      expect(result.errors.message).toBeTruthy();
    }
  });

  it("rejects invalid email", () => {
    const result = validateContact({
      name: "Ada",
      email: "not-an-email",
      message: "Hello there",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.email).toBeTruthy();
  });

  it("accepts a complete valid payload", () => {
    expect(
      validateContact({
        name: "Ada",
        email: "ada@example.com",
        message: "Hello there",
      }),
    ).toEqual({ ok: true });
  });
});
