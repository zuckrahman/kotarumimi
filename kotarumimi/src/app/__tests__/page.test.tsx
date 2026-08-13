import { render, screen } from "@testing-library/react";
import Home from "../page";

describe("Home", () => {
  it("renders the getting started instructions", () => {
    render(<Home />);

    expect(screen.getByText(/Get started by editing/)).toBeInTheDocument();
    expect(screen.getByText("src/app/page.tsx")).toBeInTheDocument();
  });

  it("renders the Next.js and Vercel logos", () => {
    render(<Home />);

    expect(screen.getByAltText("Next.js Logo")).toBeInTheDocument();
    expect(screen.getByAltText("Vercel Logo")).toBeInTheDocument();
  });

  it("renders the four documentation cards with their headings", () => {
    render(<Home />);

    for (const heading of ["Docs", "Learn", "Templates", "Deploy"]) {
      expect(
        screen.getByRole("heading", { name: new RegExp(`^${heading}`) })
      ).toBeInTheDocument();
    }
  });

  it("points every card at an nextjs.org or vercel.com destination", () => {
    render(<Home />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(5);

    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.getAttribute("href")).toMatch(
        /^https:\/\/(nextjs\.org|vercel\.com)/
      );
    }
  });

  it("renders its content inside a main landmark", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toContainElement(
      screen.getByAltText("Next.js Logo")
    );
  });
});
