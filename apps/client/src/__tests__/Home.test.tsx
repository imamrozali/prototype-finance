import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import Home from "../app/page";

describe("Home Component", () => {
  it("renders main headings and links", () => {
    render(<Home />);

    expect(
      screen.getByText(/To get started, edit the page.tsx file/i),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Templates/i })).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/templates"),
    );
    expect(screen.getByRole("link", { name: /Learning/i })).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/learn"),
    );
  });

  it("simulates click on Deploy Now button", async () => {
    render(<Home />);
    const user = userEvent.setup();

    const deployButton = screen.getByRole("link", { name: /Deploy Now/i });
    await user.click(deployButton);

    expect(deployButton).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/new"),
    );
  });
});
