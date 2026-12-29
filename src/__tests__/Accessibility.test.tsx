import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { routes } from "../routes";

function renderPage(path = "/") {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return { ...render(<RouterProvider router={router} />), router };
}

describe("Site accessibility", () => {
  it("offers a first-tab skip link that focuses main without changing routes", async () => {
    const user = userEvent.setup();
    const { router } = renderPage("/pricing");
    await user.tab();
    const skip = screen.getByRole("link", { name: "Skip to main content" });
    expect(skip).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("main")).toHaveFocus();
    expect(router.state.location.pathname).toBe("/pricing");
    await user.tab();
    expect(screen.getByRole("switch", { name: "Yearly billing" })).toHaveFocus();
  });

  it("uses real navigation links, sets document titles and focuses the new page heading", async () => {
    const user = userEvent.setup();
    renderPage();
    expect(document.title).toBe("Home | Photosnap");
    const link = within(screen.getByRole("navigation", { name: "Primary" })).getByRole("link", { name: "Features" });
    link.focus();
    await user.keyboard("{Enter}");
    const heading = await screen.findByRole("heading", { level: 1, name: "Features" });
    expect(heading).toHaveFocus();
    expect(document.title).toBe("Features | Photosnap");
    expect(link).toHaveAttribute("aria-current", "page");
    expect(within(screen.getByRole("navigation", { name: "Footer" })).getByRole("link", { name: "Features" })).toHaveAttribute("aria-current", "page");
  });

  it("navigates to the Stories page using the home page calls to action", async () => {
    const user = userEvent.setup();
    renderPage();
    const [link] = screen.getAllByRole("link", { name: "View the stories" });
    link.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("heading", { level: 1, name: "Hazy full moon of Appalachia" })).toHaveFocus();
  });

  it("does not provide misleading destinations or tab stops for unfinished story and invite links", async () => {
    const user = userEvent.setup();
    renderPage("/stories");
    const stories = screen.getAllByRole("link", { name: /^Read (the )?story:/i });
    expect(stories).toHaveLength(17);
    expect(new Set(stories.map((link) => link.getAttribute("aria-label"))).size).toBe(17);
    for (const link of [...stories, ...screen.getAllByRole("link", { name: "GET AN INVITE" })]) {
      expect(link).toHaveAttribute("aria-disabled", "true");
      expect(link).not.toHaveAttribute("href");
    }
    const visited = new Set<Element>();
    for (let index = 0; index < 12; index++) {
      await user.tab();
      if (document.activeElement) visited.add(document.activeElement);
    }
    expect([...visited].some((element) => element.matches('[aria-disabled="true"]'))).toBe(false);
    expect(visited.has(screen.getByRole("link", { name: "Photosnap home" }))).toBe(true);
  });

  it("closes the mobile menu on navigation and focuses the destination heading", async () => {
    const matchMedia = vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    try {
      const user = userEvent.setup();
      const { container } = renderPage();
      await user.tab();
      await user.tab();
      await user.tab();
      expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
      await user.keyboard("{Enter}");
      const nav = screen.getByRole("navigation", { name: "Primary" });
      expect(nav).toBeVisible();
      const results = await axe.run(container, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        rules: { "color-contrast": { enabled: false } },
      });
      expect(results.violations.map(({ id }) => id)).toEqual([]);
      await user.tab();
      expect(within(nav).getByRole("link", { name: "Stories" })).toHaveFocus();
      await user.keyboard("{Enter}");
      expect(await screen.findByRole("heading", { level: 1, name: "Hazy full moon of Appalachia" })).toHaveFocus();
      expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
      expect(nav).toHaveAttribute("hidden");
    } finally {
      matchMedia.mockRestore();
    }
  });

  it("describes the story photographs without announcing decorative arrow icons", () => {
    renderPage("/stories");
    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("img")).toHaveLength(17);
    expect(within(main).getByRole("img", { name: "Lone tree reflected in still water" })).toBeInTheDocument();
    expect(within(main).getByRole("img", { name: "Full moon above layers of hazy blue mountains" })).toBeInTheDocument();
    for (const arrow of main.querySelectorAll('img[src$="arrow.svg"]')) {
      expect(arrow).toHaveAttribute("alt", "");
    }
  });

  it.each(["/", "/stories", "/features", "/pricing"])("has one named main landmark and no detectable axe WCAG violations on %s", async (path) => {
    const { container } = renderPage(path);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(screen.getByRole("main")).toHaveAccessibleName(heading.textContent?.trim());
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    const results = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      // jsdom doesn't render pixels; contrast and layout need real-browser checks.
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results.violations.map(({ id, nodes }) => ({ id, elements: nodes.map(({ target }) => target) }))).toEqual([]);
  });
});
