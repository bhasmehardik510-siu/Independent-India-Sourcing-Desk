import { cleanup, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { getActiveIndustries, getPlannedIndustries } from "@/config/industries";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/faqs";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
} from "@/data/sample-reports";
import {
  nonConflationRules,
  verificationSpecimen,
  verificationStatuses,
} from "@/data/verification";
import { workflowStages } from "@/data/workflow";

afterEach(() => {
  cleanup();
});

describe("Homepage (Sections B–M)", () => {
  it("renders Sections B through M in strict vertical DOM order", () => {
    const { container } = render(<HomePage />);

    const sections = Array.from(container.querySelectorAll("section"));
    const sectionIds = sections.map((section) => section.id).filter(Boolean);

    expect(sectionIds).toEqual([
      "hero",
      "buyer-pathways",
      "what-we-do",
      "our-process",
      "supplier-verification",
      "sample-comparison",
      "why-independent-agency",
      "commercial-transparency",
      "when-not-to-hire-us",
      "where-we-are-today",
      "faqs",
      "final-cta",
    ]);
  });

  it("renders the exact Hero headline, subheading, CTAs, and factual operating strip without generic hype", () => {
    const { container } = render(<HomePage />);
    const hero = container.querySelector("#hero") as HTMLElement;

    expect(
      within(hero).getByRole("heading", {
        level: 1,
        name: "Find the Right Indian Manufacturers. Make Better Sourcing Decisions.",
      })
    ).toBeInTheDocument();

    expect(
      within(hero).getByText(
        "We help Indian and international businesses discover, evaluate and coordinate suitable manufacturers and suppliers across India."
      )
    ).toBeInTheDocument();

    expect(
      within(hero).getByRole("link", { name: "Submit a Sourcing Brief" })
    ).toHaveAttribute("href", "/contact");
    expect(
      within(hero).getByRole("link", { name: "Explore Our Process" })
    ).toHaveAttribute("href", "/how-we-work");

    expect(within(hero).getByText(/Nagpur, Maharashtra/i)).toBeInTheDocument();
    expect(
      within(hero).getAllByText(/Buyer-side only/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      within(hero).getByText(/2 working days acknowledgement/i)
    ).toBeInTheDocument();

    const pageText = container.textContent ?? "";
    expect(pageText).not.toMatch(/Empowering global businesses/i);
    expect(pageText).not.toMatch(/Your trusted partner for success/i);
  });

  it("renders equal-prominence Indian Buyers and International Buyers pathways", () => {
    const { container } = render(<HomePage />);
    const pathways = container.querySelector("#buyer-pathways") as HTMLElement;

    expect(
      within(pathways).getByRole("heading", { name: "For Indian Buyers" })
    ).toBeInTheDocument();
    expect(
      within(pathways).getByRole("heading", {
        name: "For International Buyers",
      })
    ).toBeInTheDocument();

    expect(
      within(pathways).getByRole("link", { name: "Explore National Sourcing" })
    ).toHaveAttribute("href", "/indian-buyers");
    expect(
      within(pathways).getByRole("link", { name: "Submit Domestic Brief" })
    ).toHaveAttribute("href", "/contact?type=national");

    expect(
      within(pathways).getByRole("link", { name: "Explore India Sourcing" })
    ).toHaveAttribute("href", "/international-buyers");
    expect(
      within(pathways).getByRole("link", {
        name: "Submit International Brief",
      })
    ).toHaveAttribute("href", "/contact?type=international");
  });

  it("renders all 8 core functions, co-active industries, and inactive planned expansion note", () => {
    const { container } = render(<HomePage />);
    const section = container.querySelector("#what-we-do") as HTMLElement;

    for (const label of [
      "Supplier identification",
      "Supplier screening",
      "Manufacturer qualification",
      "RFQ coordination",
      "Quotation comparisons",
      "Factory assessments",
      "Sample coordination",
      "Production follow-up",
    ]) {
      expect(
        within(section).getByRole("heading", { name: label })
      ).toBeInTheDocument();
    }

    for (const category of getActiveIndustries()) {
      expect(
        within(section).getByRole("heading", { name: category.name })
      ).toBeInTheDocument();
    }

    expect(
      within(section).getByText(
        new RegExp(`${getPlannedIndustries().length} planned expansion categories`)
      )
    ).toBeInTheDocument();
    expect(within(section).getByText(/remain inactive/i)).toBeInTheDocument();
    expect(
      within(section).getByRole("link", {
        name: /View all 10 modular services/i,
      })
    ).toHaveAttribute("href", "/services");
  });

  it("renders the 10-stage workflow and 7-status verification framework with specimen card", () => {
    const { container } = render(<HomePage />);
    const processSection = container.querySelector(
      "#our-process"
    ) as HTMLElement;
    const verificationSection = container.querySelector(
      "#supplier-verification"
    ) as HTMLElement;

    for (const stage of workflowStages) {
      expect(
        within(processSection).getByRole("heading", { name: stage.title })
      ).toBeInTheDocument();
    }
    expect(
      within(processSection).getByRole("link", {
        name: /View full process & 4-party matrix/i,
      })
    ).toHaveAttribute("href", "/how-we-work");

    for (const status of verificationStatuses) {
      expect(
        within(verificationSection).getAllByText(status.label).length
      ).toBeGreaterThanOrEqual(1);
    }
    expect(
      within(verificationSection).getByText(nonConflationRules[0])
    ).toBeInTheDocument();
    expect(
      within(verificationSection).getByText(verificationSpecimen.supplierLabel)
    ).toBeInTheDocument();
    expect(
      within(verificationSection).getByText(
        verificationSpecimen.outstandingInformation
      )
    ).toBeInTheDocument();
    expect(
      within(verificationSection).getByRole("link", {
        name: "Read verification rules",
      })
    ).toHaveAttribute("href", "/supplier-verification");
    expect(
      within(verificationSection).queryByText(/^Verified$/i)
    ).not.toBeInTheDocument();
  });

  it("renders SampleComparisonPreview with watermark banner, documentation/risk columns, and PDF/CSV downloads", () => {
    const { container } = render(<HomePage />);
    const sampleSection = container.querySelector(
      "#sample-comparison"
    ) as HTMLElement;

    expect(
      within(sampleSection).getByText(SAMPLE_WATERMARK)
    ).toBeInTheDocument();

    for (const row of sampleComparisonRows) {
      expect(
        within(sampleSection).getByRole("rowheader", {
          name: row.supplierLabel,
        })
      ).toBeInTheDocument();
      expect(
        within(sampleSection).getByText(row.documentationStatus)
      ).toBeInTheDocument();
      expect(
        within(sampleSection).getByText(row.verificationStatus)
      ).toBeInTheDocument();
      expect(
        within(sampleSection).getByText(row.riskObservations)
      ).toBeInTheDocument();
    }

    expect(
      within(sampleSection).getByRole("link", { name: /Download Sample PDF/i })
    ).toHaveAttribute("href", "/api/reports/comparison-pdf");
    expect(
      within(sampleSection).getByRole("link", { name: /Download Sample CSV/i })
    ).toHaveAttribute("href", "/api/reports/comparison-csv");
    expect(
      within(sampleSection).getByRole("link", {
        name: /Explore all 6 sample reports/i,
      })
    ).toHaveAttribute("href", "/sample-reports");
  });

  it("renders IndependenceComparison across all 5 procurement dimensions", () => {
    const { container } = render(<HomePage />);
    const comparison = container.querySelector(
      "#why-independent-agency"
    ) as HTMLElement;

    expect(
      within(comparison).getByRole("heading", {
        name: "Why Use an Independent Sourcing Agency?",
      })
    ).toBeInTheDocument();

    for (const dimension of [
      "Verification",
      "RFQ Normalization",
      "Factory Visits",
      "Commercial Independence",
      "Accountability",
    ]) {
      expect(
        within(comparison).getByRole("rowheader", { name: dimension })
      ).toBeInTheDocument();
    }
  });

  it("renders Commercial Transparency verbatim copy, PaymentFlowDiagram, and policy links", () => {
    const { container } = render(<HomePage />);
    const commercial = container.querySelector(
      "#commercial-transparency"
    ) as HTMLElement;

    expect(
      within(commercial).getByText(siteConfig.noHiddenCommissionStatement)
    ).toBeInTheDocument();
    expect(
      within(commercial).getByText(siteConfig.pricingStatement)
    ).toBeInTheDocument();
    expect(
      within(commercial).getByText("Two Strictly Separated Payment Channels")
    ).toBeInTheDocument();
    expect(
      within(commercial).getByRole("link", {
        name: "Read refund & stop-work policy",
      })
    ).toHaveAttribute("href", "/legal/refund-and-stop-work-policy");
    expect(
      within(commercial).getByRole("link", {
        name: "Read confidentiality policy",
      })
    ).toHaveAttribute("href", "/legal/confidentiality-and-conflict-policy");
  });

  it("renders When Not to Hire Us (5 points), Where We Are Today, curated FAQs, and Final CTA", () => {
    const { container } = render(<HomePage />);

    const disqual = container.querySelector(
      "#when-not-to-hire-us"
    ) as HTMLElement;
    expect(
      within(disqual).getByRole("heading", { name: "When Not to Hire Us" })
    ).toBeInTheDocument();
    expect(within(disqual).getAllByRole("listitem")).toHaveLength(5);

    const stage = container.querySelector(
      "#where-we-are-today"
    ) as HTMLElement;
    expect(
      within(stage).getByRole("heading", { name: "Where We Are Today" })
    ).toBeInTheDocument();
    expect(
      within(stage).getByText(/Founder-Led, Early-Stage Desk/i)
    ).toBeInTheDocument();
    expect(
      within(stage).getByText(/Nagpur, Maharashtra, India/i)
    ).toBeInTheDocument();
    expect(
      within(stage).getByText(/NABL \/ ISO-17025 laboratories/i)
    ).toBeInTheDocument();

    const faqs = container.querySelector("#faqs") as HTMLElement;
    expect(faqs.querySelectorAll("details")).toHaveLength(8);
    expect(
      within(faqs).getByRole("link", {
        name: new RegExp(`View all ${faqItems.length} FAQs`),
      })
    ).toHaveAttribute("href", "/faqs");

    const finalCta = container.querySelector("#final-cta") as HTMLElement;
    expect(
      within(finalCta).getByText(
        new RegExp(siteConfig.responseCommitment.replace(/\./g, "\\."))
      )
    ).toBeInTheDocument();
    expect(
      within(finalCta).getByRole("link", { name: "Submit a Sourcing Brief" })
    ).toHaveAttribute("href", "/contact");
  });

  it("renders editorial industrial photography and visual 3-step summary with descriptive alt text", () => {
    const { container } = render(<HomePage />);

    const hero = container.querySelector("#hero") as HTMLElement;
    const heroImg = within(hero).getByAltText(
      /Indian packaging manufacturing inspection table/i
    );
    expect(heroImg).toBeInTheDocument();
    expect(heroImg.getAttribute("src")).toContain("hero-manufacturing.jpg");
    expect(within(hero).getByText("Find & check Indian factories")).toBeInTheDocument();
    expect(within(hero).getByText("Compare normalized quotes")).toBeInTheDocument();
    expect(within(hero).getByText("You contract & pay direct")).toBeInTheDocument();

    const whatWeDo = container.querySelector("#what-we-do") as HTMLElement;
    const packagingImg = within(whatWeDo).getByAltText(
      /Precision offset printing rollers/i
    );
    const agroImg = within(whatWeDo).getByAltText(
      /Stainless steel commodity inspection trays/i
    );
    expect(packagingImg.getAttribute("src")).toContain("printing-packaging.jpg");
    expect(agroImg.getAttribute("src")).toContain("food-agriculture.jpg");
  });
});
