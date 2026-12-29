import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Pricing from "../pages/Pricing";

describe("Pricing accessibility", () => {
  it("switches billing by keyboard, updates all prices and announces the change", async () => {
    const user = userEvent.setup();
    render(<Pricing />);
    const billing = screen.getByRole("switch", { name: "Yearly billing" });
    expect(billing).not.toBeChecked();
    expect(screen.getByText("$19")).toBeInTheDocument();
    expect(screen.getByText("$39")).toBeInTheDocument();
    expect(screen.getByText("$99")).toBeInTheDocument();
    await user.tab();
    expect(billing).toHaveFocus();
    await user.keyboard(" ");
    expect(billing).toBeChecked();
    expect(screen.getByText("$190")).toBeInTheDocument();
    expect(screen.getByText("$390")).toBeInTheDocument();
    expect(screen.getByText("$990")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Yearly prices: Basic $190, Pro $390, Business $990 per year.");
    await user.keyboard(" ");
    expect(billing).not.toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("Monthly prices: Basic $19, Pro $39, Business $99 per month.");
  });

  it("supports native keyboard selection with one announced selected plan", async () => {
    const user = userEvent.setup();
    render(<Pricing />);
    const basic = screen.getByRole("button", { name: "Pick Plan: Basic" });
    const pro = screen.getByRole("button", { name: "Pick Plan: Pro" });
    const business = screen.getByRole("button", { name: "Pick Plan: Business" });
    expect(pro).toHaveAttribute("aria-pressed", "true");
    await user.tab();
    await user.tab();
    expect(basic).toHaveFocus();
    expect(basic).toHaveAccessibleDescription("$19 Per Month");
    await user.keyboard("{Enter}");
    expect(basic).toHaveAttribute("aria-pressed", "true");
    expect(pro).toHaveAttribute("aria-pressed", "false");
    await user.tab();
    await user.tab();
    expect(business).toHaveFocus();
    await user.keyboard(" ");
    expect(business).toHaveAttribute("aria-pressed", "true");
    expect(basic).toHaveAttribute("aria-pressed", "false");
  });

  it("labels every comparison cell with both its feature and plan, including unavailable features", () => {
    render(<Pricing />);
    const table = screen.getByRole("table", { name: "Compare" });
    const headers = within(table).getAllByRole("columnheader");
    expect(headers.map((header) => header.textContent)).toEqual(["The Features", "Basic", "Pro", "Business"]);
    const rows = within(table).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(8);
    rows.forEach((row, index) => {
      const feature = within(row).getByRole("rowheader");
      const cells = within(row).getAllByRole("cell");
      expect(cells).toHaveLength(3);
      cells.forEach((cell, plan) => {
        expect(cell).toHaveAttribute("headers", `${feature.id} ${headers[plan + 1].id}`);
        const minimum = index < 2 ? 0 : index < 4 ? 1 : 2;
        expect(cell.querySelector(".sr-only")).toHaveTextContent(plan >= minimum ? /^Included$/ : /^Not included$/);
        if (plan >= minimum) {
          expect(cell.querySelector('img[alt=""]')).toBeInTheDocument();
        } else {
          expect(cell.querySelector("img")).not.toBeInTheDocument();
        }
      });
    });
  });
});
