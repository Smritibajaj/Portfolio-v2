import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { projects } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";

describe("ProjectModal", () => {
  const athena = projects.find((project) => project.id === "dampsoft-athena")!;

  it("renders project details in an accessible dialog", () => {
    render(<ProjectModal project={athena} onClose={() => undefined} />);

    const dialog = screen.getByRole("dialog", { name: /dampsoft/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("sales at Hamburg fair")).toBeInTheDocument();
    expect(screen.getByText("60s → 6s")).toBeInTheDocument();
    expect(screen.getByText("React Native")).toBeInTheDocument();
  });

  it("calls onClose when the close button is pressed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProjectModal project={athena} onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: /close/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders nothing when no project is selected", () => {
    const { container } = render(
      <ProjectModal project={null} onClose={() => undefined} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
