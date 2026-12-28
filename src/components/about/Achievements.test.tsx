import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Achievements } from "./Achievements";

describe("Achievements", () => {
  it("shows the Bliq Hackathon win", () => {
    render(<Achievements />);

    expect(
      screen.getByRole("heading", { name: "Bliq Hackathon Winner" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Winner — Bliq Hackathon")).toBeInTheDocument();
  });
});
