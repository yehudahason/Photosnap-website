import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import Header from "../components/Header";

function setViewport(initialMobile: boolean) {
  const media = new EventTarget();
  const query = Object.assign(media, { matches: initialMobile, media: "(max-width: 47.9375rem)" });
  vi.spyOn(window, "matchMedia").mockReturnValue(query as unknown as MediaQueryList);
  return (mobile: boolean) => {
    act(() => {
      query.matches = mobile;
      media.dispatchEvent(Object.assign(new Event("change"), { matches: mobile }));
    });
  };
}

function renderHeader(pathname = "/") {
  render(
    <MemoryRouter initialEntries={[pathname]}>
      <Header />
      <button>Outside header</button>
    </MemoryRouter>,
  );
}

afterEach(() => vi.restoreAllMocks());

describe("Header accessibility", () => {
  it("names the home link and identifies the current page on desktop", () => {
    renderHeader("/pricing");
    expect(screen.getByRole("link", { name: "Photosnap home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("button", { name: /menu/i })).not.toBeInTheDocument();
  });

  it("opens the mobile menu with Enter, tabs to links, and closes with Escape", async () => {
    setViewport(true);
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    const nav = document.getElementById("primary-navigation");
    expect(toggle).toHaveAttribute("aria-controls", nav?.id);
    expect(nav).toHaveAttribute("hidden");
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.tab();
    expect(screen.getByRole("link", { name: "Photosnap home" })).toHaveFocus();
    await user.tab();
    expect(toggle).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAccessibleName("Close menu");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(nav).not.toHaveAttribute("hidden");
    await user.tab();
    expect(screen.getByRole("link", { name: "Stories" })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(nav).toHaveAttribute("hidden");
    await user.tab();
    expect(screen.getByRole("button", { name: "Outside header" })).toHaveFocus();
  });

  it("closes when focus leaves, and restores toggle focus on the current-route link", async () => {
    setViewport(true);
    const user = userEvent.setup();
    renderHeader("/pricing");
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    await user.tab();
    await user.tab();
    await user.tab();
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.keyboard(" ");
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(screen.getByRole("button", { name: "Outside header" })).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the disclosure across desktop/mobile viewport changes", async () => {
    const resize = setViewport(true);
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    resize(false);
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeVisible();
    expect(toggle).not.toBeVisible();
    expect(screen.getByRole("link", { name: "Photosnap home" })).toHaveFocus();
    resize(true);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("primary-navigation")).toHaveAttribute("hidden");
  });
});
