import { describe, expect, it } from "vitest";
import { achievements } from "./achievements";

describe("achievements", () => {
  it("records the Bliq Hackathon win without extra claims", () => {
    expect(achievements).toEqual([
      {
        id: "bliq-hackathon",
        title: "Bliq Hackathon Winner",
        detail: "Winner — Bliq Hackathon",
      },
    ]);
  });
});
