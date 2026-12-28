import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SimmyAgent } from "./SimmyAgent";

describe("SimmyAgent", () => {
  it("shows the live agent and switches tasks", async () => {
    const user = userEvent.setup();
    render(<SimmyAgent />);

    expect(screen.getByText("simmy-agent · live")).toBeInTheDocument();
    expect(screen.getByText("→ Querying knowledge graph")).toBeInTheDocument();
    expect(screen.getByText("src/ai/documentPipeline.ts")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "API service" }));

    expect(screen.getByText("src/api/inference.service.ts")).toBeInTheDocument();
    expect(
      screen.getByText("→ Writing src/api/inference.service.ts"),
    ).toBeInTheDocument();
  });
});
