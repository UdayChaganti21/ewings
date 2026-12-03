import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CounsellingForm } from "./CounsellingForm";

const { from, insert } = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from },
}));

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText("Student Name"), { target: { value: "Test Student" } });
  fireEvent.change(screen.getByLabelText("Mobile Number"), { target: { value: "9876543210" } });
  fireEvent.click(screen.getByLabelText("Student"));
  fireEvent.click(screen.getByLabelText("Intermediate"));
  fireEvent.click(screen.getByLabelText("Yes"));
  fireEvent.click(screen.getByLabelText("Georgia"));
  fireEvent.click(screen.getByRole("button", { name: "Get Free Counselling" }));
}

describe("CounsellingForm submission errors", () => {
  beforeEach(() => {
    from.mockReturnValue({ insert });
    insert.mockReset();
  });

  it("shows a retry message when Supabase returns an insert error", async () => {
    insert.mockResolvedValue({ error: new Error("permission denied") });
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<CounsellingForm />);

    fillRequiredFields();

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not submit right now");
    expect(consoleError).toHaveBeenCalledWith(
      "[CounsellingForm] Supabase insert failed",
      expect.objectContaining({ message: "permission denied" }),
    );
    expect(screen.getByRole("button", { name: "Get Free Counselling" })).toBeEnabled();
    consoleError.mockRestore();
  });

  it("recovers if the Supabase request throws", async () => {
    insert.mockRejectedValue(new Error("network unavailable"));
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<CounsellingForm />);

    fillRequiredFields();

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not submit right now");
    expect(screen.getByRole("button", { name: "Get Free Counselling" })).toBeEnabled();
    expect(consoleError).toHaveBeenCalledWith(
      "[CounsellingForm] Could not submit counselling lead",
      expect.objectContaining({ message: "network unavailable" }),
    );
    consoleError.mockRestore();
  });
});
