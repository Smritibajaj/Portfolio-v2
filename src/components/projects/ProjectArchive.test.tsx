import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectArchive } from "./ProjectArchive";

describe("ProjectArchive", () => {
  it("keeps archive cards hidden until expanded", () => {
    render(<ProjectArchive />);

    expect(screen.queryByText("UMANG")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show more projects/i }),
    ).toBeInTheDocument();
  });

  it("filters archive projects by technology after expanding", async () => {
    const user = userEvent.setup();
    render(<ProjectArchive />);

    await user.click(screen.getByRole("button", { name: /show more projects/i }));
    expect(screen.getByText("UMANG")).toBeInTheDocument();
    expect(screen.getByText("Rehustle")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "AngularJS" }));

    expect(screen.getByText("UMANG")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText("Rehustle")).not.toBeInTheDocument();
    });
  });
});
