import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HowWeWorkPage, {
  metadata as howWeWorkMetadata,
} from "@/app/how-we-work/page";
import IndianBuyersPage, {
  metadata as indianBuyersMetadata,
} from "@/app/indian-buyers/page";
import InternationalBuyersPage, {
  metadata as internationalBuyersMetadata,
} from "@/app/international-buyers/page";
import SampleReportsPage, {
  metadata as sampleReportsMetadata,
} from "@/app/sample-reports/page";
import ServicesPage, {
  metadata as servicesMetadata,
} from "@/app/services/page";
import SupplierVerificationPage, {
  metadata as supplierVerificationMetadata,
} from "@/app/supplier-verification/page";
import { getActiveIndustries } from "@/config/industries";
import { servicesCatalogue } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
  sampleReportsLibrary,
} from "@/data/sample-reports";
import {
  nonConflationRules,
  verificationSpecimen,
  verificationStatuses,
} from "@/data/verification";
import { arrangementRoles, workflowStages } from "@/data/workflow";

afterEach(() => {
  cleanup();
});

describe("Operational route metadata exports", () => {
  it("exports route-specific SEO titles and descriptions for all 6 pages", () => {
    const metadataList = [
      indianBuyersMetadata,
      internationalBuyersMetadata,
      servicesMetadata,
      howWeWorkMetadata,
      supplierVerificationMetadata,
      sampleReportsMetadata,
    ];

    for (const meta of metadataList) {
      expect(typeof meta.title).toBe("string");
      expect((meta.title as string).length).toBeGreaterThan(10);
      expect(typeof meta.description).toBe("string");
      expect((meta.description as string).length).toBeGreaterThan(40);
    }
  });
});

describe("/indian-buyers page (Journey A)", () => {
  it("renders INR framing, domestic concerns, co-active categories, verbatim statements, and national CTA", () => {
    const { container } = render(<IndianBuyersPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Domestic Sourcing Across Indian Manufacturing Hubs/i,
      })
    ).toBeInTheDocument();

    expect(screen.getAllByText(/INR/).length).toBeGreaterThanOrEqual(4);

    for (const concern of [
      "Supplier reliability",
      "Inconsistent quotations",
      "Distance from manufacturing centres",
      "Minimum order quantities (MOQs)",
      "Delayed production",
      "Difficulty comparing manufacturers",
      "Need for additional or backup suppliers",
    ]) {
      expect(
        screen.getByRole("heading", { name: concern })
      ).toBeInTheDocument();
    }

    for (const industry of getActiveIndustries()) {
      expect(
        screen.getByRole("heading", { name: industry.name })
      ).toBeInTheDocument();
    }

    expect(screen.getByText(siteConfig.pricingStatement)).toBeInTheDocument();
    expect(
      screen.getByText(siteConfig.noHiddenCommissionStatement)
    ).toBeInTheDocument();

    const ctas = screen.getAllByRole("link", {
      name: "Submit Your Requirement",
    });
    expect(ctas.length).toBeGreaterThanOrEqual(2);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "/contact?type=national");
    }

    expect(container.textContent).not.toMatch(/Empowering global businesses/i);
  });
});

describe("/international-buyers page (Journey B)", () => {
  it("renders non-exporter boundary, cross-border concerns, Incoterms note, and international CTA", () => {
    render(<InternationalBuyersPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /India-Based Sourcing Representation for Overseas Buyers/i,
      })
    ).toBeInTheDocument();

    const boundaryNote = screen.getByRole("note", {
      name: "Non-exporter and customs boundary notice",
    });
    expect(
      within(boundaryNote).getByText(
        /NOT an exporter, importer of record, customs broker, or freight forwarder/i
      )
    ).toBeInTheDocument();

    for (const concern of [
      "Real Indian manufacturers vs. traders",
      "Supplier verification",
      "Language and communication differences",
      "Product specification differences",
      "Factory access",
      "Quality-documentation availability",
      "Shipment coordination boundaries",
      "Commercial transparency",
    ]) {
      expect(
        screen.getByRole("heading", { name: concern })
      ).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", { name: "Incoterms quote normalization" })
    ).toBeInTheDocument();

    const ctas = screen.getAllByRole("link", {
      name: "Start Your India Sourcing Enquiry",
    });
    expect(ctas.length).toBeGreaterThanOrEqual(2);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "/contact?type=international");
    }
  });
});

describe("/services page (10-service catalogue)", () => {
  it("renders all 10 services with all 5 required detail blocks, uniform pricing statement, and no-lab notice", () => {
    const { container } = render(<ServicesPage />);

    expect(
      screen.getByText(siteConfig.pricingStatement)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText((_, el) =>
        el?.tagName === "P" &&
        Boolean(el.textContent?.includes(siteConfig.pricingStatement))
      ).length
    ).toBeGreaterThanOrEqual(2);

    const labNotice = screen.getByRole("note", {
      name: "Laboratory and certification boundary disclosure",
    });
    expect(labNotice.textContent).toMatch(
      /does not own or operate an accredited laboratory/i
    );

    for (const service of servicesCatalogue) {
      const article = container.querySelector(`#${service.id}`) as HTMLElement;
      expect(article).toBeInTheDocument();

      expect(
        within(article).getByRole("heading", { name: service.title })
      ).toBeInTheDocument();
      expect(
        within(article).getByRole("heading", { name: "What It Includes" })
      ).toBeInTheDocument();
      expect(
        within(article).getByRole("heading", {
          name: "What the Buyer Receives",
        })
      ).toBeInTheDocument();
      expect(
        within(article).getByRole("heading", {
          name: "What It Does Not Include",
        })
      ).toBeInTheDocument();
      expect(
        within(article).getByRole("heading", {
          name: "Who Performs Specialist Work",
        })
      ).toBeInTheDocument();
      expect(
        within(article).getByRole("heading", {
          name: "Additional Expenses Note",
        })
      ).toBeInTheDocument();

      expect(
        within(article).getByText(service.specialistPerformer)
      ).toBeInTheDocument();
      expect(
        within(article).getByText(service.additionalExpensesNote)
      ).toBeInTheDocument();
    }

    // Ensure no fabricated fixed agency fee pricing appears on /services
    expect(container.textContent).not.toMatch(/\$\s?\d{2,}/);
    expect(container.textContent).not.toMatch(/INR\s?\d{1,3}(,\d{3})+/);
  });
});

describe("/how-we-work page (10 stages + 4-party arrangement)", () => {
  it("renders all 10 workflow stages with all 4 fields, 4-party arrangement matrix, and payment diagram", () => {
    const { container } = render(<HowWeWorkPage />);

    expect(
      screen.getByText(/Buyer Remains Final Decision-Maker/i)
    ).toBeInTheDocument();

    for (const stage of workflowStages) {
      const item = container.querySelector(`#${stage.id}`) as HTMLElement;
      expect(item).toBeInTheDocument();
      expect(
        within(item).getByRole("heading", { name: stage.title })
      ).toBeInTheDocument();
      expect(within(item).getByText("What the Agency Does")).toBeInTheDocument();
      expect(
        within(item).getByText("What the Buyer Provides")
      ).toBeInTheDocument();
      expect(
        within(item).getByText("What the Buyer Receives")
      ).toBeInTheDocument();
      expect(
        within(item).getByText(/Approval Gate Before Moving Forward:/i)
      ).toBeInTheDocument();
      expect(within(item).getByText(stage.approvalGate)).toBeInTheDocument();
    }

    const arrangementSection = container.querySelector(
      "#sourcing-arrangement"
    ) as HTMLElement;
    expect(
      within(arrangementSection).getByRole("heading", {
        name: "How Our Sourcing Arrangement Works",
      })
    ).toBeInTheDocument();

    for (const party of arrangementRoles) {
      expect(
        within(arrangementSection).getByRole("heading", { name: party.role })
      ).toBeInTheDocument();
      expect(
        within(arrangementSection).getByText(party.explicitExclusions[0])
      ).toBeInTheDocument();
    }

    expect(
      screen.getByText("Two Strictly Separated Payment Channels")
    ).toBeInTheDocument();
  });
});

describe("/supplier-verification page (How We Check Suppliers)", () => {
  it("renders all 7 statuses, all 5 non-conflation rules, 5 mandatory fields, and verification specimen card", () => {
    const { container } = render(<SupplierVerificationPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "How We Check Suppliers",
      })
    ).toBeInTheDocument();

    for (const rule of nonConflationRules) {
      expect(screen.getByText(rule)).toBeInTheDocument();
    }

    for (const status of verificationStatuses) {
      const card = container.querySelector(`#${status.id}`) as HTMLElement;
      expect(card).toBeInTheDocument();
      expect(
        within(card).getByRole("heading", { name: status.label })
      ).toBeInTheDocument();
      expect(within(card).getByText(status.whatItChecks)).toBeInTheDocument();
      expect(
        within(card).getByText(status.typicalEvidence)
      ).toBeInTheDocument();
      expect(
        within(card).getByText(status.whatItDoesNotProve)
      ).toBeInTheDocument();
    }

    for (const fieldName of [
      "Exact Status",
      "Date Checked",
      "Evidence / Source",
      "Assessment Scope",
      "Outstanding Information / Not Assessed",
    ]) {
      expect(screen.getAllByText(fieldName).length).toBeGreaterThanOrEqual(1);
    }

    expect(
      screen.getByText(verificationSpecimen.supplierLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByText(verificationSpecimen.outstandingInformation)
    ).toBeInTheDocument();
  });
});

describe("/sample-reports page & interactive SampleReportLibrary", () => {
  it("renders watermark, PDF/CSV download links, comparison matrix, and switches across all 6 reports", () => {
    render(<SampleReportsPage />);

    expect(screen.getAllByText(SAMPLE_WATERMARK).length).toBeGreaterThanOrEqual(
      2
    );

    const pdfLink = screen.getByRole("link", { name: /Download Sample PDF/i });
    const csvLink = screen.getByRole("link", { name: /Download Sample CSV/i });
    expect(pdfLink).toHaveAttribute("href", "/api/reports/comparison-pdf");
    expect(csvLink).toHaveAttribute("href", "/api/reports/comparison-csv");

    // Default tab shows Supplier Comparison Report with comparison matrix
    const comparisonRegion = screen.getByRole("region", {
      name: /Side-by-side comparison/i,
    });
    for (const row of sampleComparisonRows) {
      expect(
        within(comparisonRegion).getByRole("rowheader", {
          name: row.supplierLabel,
        })
      ).toBeInTheDocument();
      expect(
        within(comparisonRegion).getByText(row.documentationStatus)
      ).toBeInTheDocument();
      expect(
        within(comparisonRegion).getByText(row.riskObservations)
      ).toBeInTheDocument();
      expect(
        within(comparisonRegion).getByText(row.verificationStatus)
      ).toBeInTheDocument();
    }

    // Verify all 6 tabs exist and interactively switch document sheets
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(sampleReportsLibrary.length);

    for (const report of sampleReportsLibrary) {
      const tab = screen.getByRole("tab", {
        name: new RegExp(report.title),
      });
      fireEvent.click(tab);

      expect(tab).toHaveAttribute("aria-selected", "true");
      const panel = screen.getByRole("tabpanel");

      expect(
        within(panel).getByRole("heading", { level: 2, name: report.title })
      ).toBeInTheDocument();
      expect(
        within(panel).getAllByText(report.docId).length
      ).toBeGreaterThanOrEqual(1);
      expect(
        within(panel).getAllByText(report.date).length
      ).toBeGreaterThanOrEqual(1);
      expect(within(panel).getByText(report.version)).toBeInTheDocument();
      expect(
        within(panel).getByText(
          new RegExp(`${siteConfig.brandName}.*Nagpur`, "i")
        )
      ).toBeInTheDocument();
      expect(within(panel).getByText(report.scope)).toBeInTheDocument();
      expect(within(panel).getByText(report.evidence[0])).toBeInTheDocument();
      expect(
        within(panel).getByText(report.observations[0])
      ).toBeInTheDocument();
      expect(
        within(panel).getByText(report.limitations[0])
      ).toBeInTheDocument();
      expect(within(panel).getByText(report.disclaimer)).toBeInTheDocument();
      expect(
        within(panel).getByText(new RegExp(`Watermark: ${SAMPLE_WATERMARK}`))
      ).toBeInTheDocument();
    }
  });
});
