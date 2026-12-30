// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Home } from "../../src/pages/Home";
import { ResumePage } from "../../src/pages/ResumePage";
import { ContactPage } from "../../src/pages/ContactPage";
import { SideNav } from "../../src/components/SideNav";
import { creativePortfolioUrl, eventsPortfolioUrl } from "../../src/data/externalPortfolios";
import { ProjectList } from "../../src/components/lists/ProjectList";
import { CaseStudyNavigation } from "../../src/components/CaseStudyNavigation";
import { FicSonPage } from "../../src/pages/projects/FicSonPage";
import { SonifyingHourglassPage } from "../../src/pages/projects/SonifyingHourglassPage";
import { NeoviciProjectPage } from "../../src/pages/projects/NeoviciProjectPage";
import { selectedWork } from "../../src/data/projects";
import { caseStudyDetails } from "../../src/data/caseStudies";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Portfolio discovery", () => {
  it("features the same three design studies on the homepage, in order", () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    const section = screen.getByRole("region", { name: "Selected design work" });
    const links = within(section).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/projects/neovici",
      "/projects/fictitious-soundscapes",
      "/projects/sonifying-hourglass",
    ]);
    expect(screen.getByRole("link", { name: "Research & teaching" })).toHaveAttribute("href", "/projects/kth");
    expect(screen.queryByRole("link", { name: /explore event work/i })).not.toBeInTheDocument();
  });
  it("groups GitHub separately and links to the independent creative portfolio", () => {
    render(<MemoryRouter><ProjectList /></MemoryRouter>);
    const design = screen.getByRole("region", { name: "Selected design work" });
    expect(within(design).queryByRole("heading", { name: "GitHub" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Engineering" })).getByRole("heading", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Creative practice" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Music arrangements" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Indie Film Music Contest 2026" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visit my separate creative portfolio." })).toHaveAttribute("href", creativePortfolioUrl);
  });
  it("has a summary for each selected case", () => {
    expect(selectedWork.map((project) => project.slug)).toEqual(Object.keys(caseStudyDetails));
  });
  it("derives adjacent navigation from the catalogue", () => {
    render(<MemoryRouter><CaseStudyNavigation slug="fictitious-soundscapes" /></MemoryRouter>);
    const nav = screen.getByRole("navigation", { name: "Case study navigation" });
    expect(within(nav).getByRole("link", { name: /previous case study.*neovici/i })).toHaveAttribute("href", "/projects/neovici");
    expect(within(nav).getByRole("link", { name: /next case study.*sonifying hourglass/i })).toHaveAttribute("href", "/projects/sonifying-hourglass");
  });
});

describe("Case study structure", () => {
  it.each([FicSonPage, SonifyingHourglassPage, NeoviciProjectPage])("renders a shared overview and navigation with no nested main", (Page) => {
    render(<MemoryRouter><main><Page /></main></MemoryRouter>);
    expect(screen.getByRole("region", { name: "Overview" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Case study navigation" })).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});

describe("Independent portfolio navigation", () => {
  it("only exposes the frontend and UX CV downloads in the résumé", () => {
    const { container } = render(<MemoryRouter><ResumePage /></MemoryRouter>);
    const filenames = Array.from(container.querySelectorAll("a[download]"), link => link.getAttribute("href")?.split("/").pop());
    expect(filenames).toEqual(["Carlo_Barone_Programming_CV_EN.pdf", "Carlo_Barone_Programming_CV_SV.pdf"]);
    expect(screen.queryByRole("heading", { name: /events & leadership/i })).not.toBeInTheDocument();
  });

  it("keeps both separate portfolio links on the contact page", () => {
    render(<MemoryRouter><ContactPage /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Visit my separate events portfolio." })).toHaveAttribute("href", eventsPortfolioUrl);
    expect(screen.getByRole("link", { name: "Visit my separate creative portfolio." })).toHaveAttribute("href", creativePortfolioUrl);
  });

  it("keeps the main menu focused on design and engineering", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }));
    const { container } = render(<MemoryRouter><SideNav /></MemoryRouter>);
    const marks = [...container.querySelectorAll<HTMLImageElement>(".sideNavBrandMark")];
    expect(marks).toHaveLength(2);
    expect(marks.every(mark => mark.getAttribute("src")?.includes("carloFavicon.svg?v=2"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const navigation = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(within(navigation).getAllByRole("link").map(link => link.textContent?.trim())).toEqual(["Home", "Résumé", "Projects", "Contact"]);
  });
});
