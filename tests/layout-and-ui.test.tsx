import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DataTableWrapper } from "@/components/ui/DataTableWrapper";
import { PaymentFlowDiagram } from "@/components/ui/PaymentFlowDiagram";
import { ProvisionalBanner } from "@/components/ui/ProvisionalBanner";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VerificationLabelCard } from "@/components/ui/VerificationLabelCard";
import { siteConfig } from "@/config/site";
import { verificationSpecimen } from "@/data/verification";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

afterEach(() => {
  cleanup();
});

describe("SiteHeader", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  it("renders skip link, brand identity, primary routes, Resources dropdown, and CTA", () => {
    render(<SiteHeader />);

    const skipLink = screen.getByRole("link", { name: "Skip to main content" });
    expect(skipLink).toHaveAttribute("href", "#main-content");

    expect(screen.getByText(siteConfig.brandName)).toBeInTheDocument();
    expect(screen.getByText("Nagpur, India")).toBeInTheDocument();

    const primaryNav = screen.getByRole("navigation", {
      name: "Primary navigation",
    });
    for (const label of [
      "Indian Buyers",
      "International Buyers",
      "Services",
      "How We Work",
      "Supplier Verification",
      "Submit Sourcing Brief",
    ]) {
      expect(within(primaryNav).getByRole("link", { name: label })).toBeInTheDocument();
    }

    const resourcesButton = within(primaryNav).getByRole("button", {
      name: "Resources",
    });
    expect(resourcesButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(resourcesButton);
    expect(resourcesButton).toHaveAttribute("aria-expanded", "true");

    const resourcesMenu = screen.getByRole("menu", { name: "Resources" });
    for (const label of ["Sample Reports", "Knowledge Centre", "About", "FAQs"]) {
      expect(within(resourcesMenu).getByRole("menuitem", { name: new RegExp(label) })).toBeInTheDocument();
    }

    fireEvent.keyDown(document, { key: "Escape" });
    expect(resourcesButton).toHaveAttribute("aria-expanded", "false");
    expect(resourcesButton).toHaveFocus();
  });

  it("highlights active routes and toggles the accessible mobile drawer with Escape close", () => {
    mockPathname = "/knowledge-centre/some-guide";
    render(<SiteHeader />);

    const toggle = screen.getByRole("button", { name: "Open navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    const drawer = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(within(drawer).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(drawer).getByRole("link", { name: /Knowledge Centre/ })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(within(drawer).getByRole("link", { name: "Submit Sourcing Brief" })).toHaveAttribute(
      "href",
      "/contact"
    );

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });
});

describe("SiteFooter", () => {
  it("renders Nagpur location, role boundary, registration notice, and all 4 footer columns", () => {
    render(<SiteFooter />);

    expect(screen.getByText(siteConfig.brandName)).toBeInTheDocument();
    expect(screen.getByText(siteConfig.location)).toBeInTheDocument();
    expect(screen.getByText(siteConfig.responseCommitment)).toBeInTheDocument();
    expect(screen.getByText(siteConfig.agencyRoleBoundary)).toBeInTheDocument();
    expect(screen.getByText(siteConfig.registrationNotice)).toBeInTheDocument();

    for (const group of siteConfig.footerLinks) {
      expect(screen.getByRole("heading", { name: group.title })).toBeInTheDocument();
      for (const link of group.links) {
        expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
          "href",
          link.href
        );
      }
    }
  });
});

describe("Core UI components", () => {
  it("renders SectionHeader with configurable heading level and optional eyebrow/description", () => {
    render(
      <SectionHeader
        as="h1"
        eyebrow="Operations"
        title="Supplier Verification Framework"
        description="Structured evidence without combined badges."
        align="center"
      />
    );

    expect(screen.getByRole("heading", { level: 1, name: "Supplier Verification Framework" })).toBeInTheDocument();
    expect(screen.getByText("Operations")).toBeInTheDocument();
    expect(screen.getByText("Structured evidence without combined badges.")).toBeInTheDocument();
  });

  it("renders VerificationLabelCard distinctly for checked and Not Checked statuses", () => {
    const { rerender } = render(<VerificationLabelCard {...verificationSpecimen} />);

    expect(screen.getByText(verificationSpecimen.supplierLabel)).toBeInTheDocument();
    expect(screen.getAllByText("Factory Visited").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(verificationSpecimen.dateChecked)).toBeInTheDocument();
    expect(screen.getByText(verificationSpecimen.evidenceSource)).toBeInTheDocument();
    expect(screen.getByText(verificationSpecimen.assessmentScope)).toBeInTheDocument();
    expect(screen.getByText(verificationSpecimen.outstandingInformation)).toBeInTheDocument();
    expect(screen.getByText("Not Assessed / Outstanding")).toBeInTheDocument();
    expect(screen.getByText(verificationSpecimen.illustrativeNote)).toBeInTheDocument();
    expect(screen.queryByText(/^Verified$/i)).not.toBeInTheDocument();

    rerender(
      <VerificationLabelCard
        supplierLabel="Supplier B"
        status="Not Checked"
        dateChecked="Pending"
        evidenceSource="Raw enquiry list"
        assessmentScope="None performed"
        outstandingInformation="All identity, premises, and testing checks remain outstanding."
      />
    );

    expect(screen.getAllByText("Not Checked").length).toBeGreaterThanOrEqual(1);
  });

  it("renders PaymentFlowDiagram with both payment channels and all 5 bank-safety rules", () => {
    render(<PaymentFlowDiagram />);

    expect(screen.getByText("Service Fee")).toBeInTheDocument();
    expect(screen.getByText("AGENCY")).toBeInTheDocument();
    expect(screen.getByText("Product Payment")).toBeInTheDocument();
    expect(screen.getByText("MANUFACTURER")).toBeInTheDocument();
    expect(screen.getAllByText("BUYER")).toHaveLength(2);

    for (const ruleIndex of ["01", "02", "03", "04", "05"]) {
      expect(screen.getByText(ruleIndex)).toBeInTheDocument();
    }
    expect(screen.getByText("No collection of product funds")).toBeInTheDocument();
    expect(screen.getByText("No personal bank accounts")).toBeInTheDocument();
    expect(screen.getByText("Buyer approves all product payments")).toBeInTheDocument();
  });

  it("renders ProvisionalBanner using siteConfig.provisionalLegalNotice by default", () => {
    render(<ProvisionalBanner />);

    const banner = screen.getByRole("note", { name: "Provisional legal review notice" });
    expect(within(banner).getByText(siteConfig.provisionalLegalNotice)).toBeInTheDocument();
  });

  it("renders DataTableWrapper as a keyboard-scrollable accessible region", () => {
    render(
      <DataTableWrapper caption="Party responsibility matrix">
        <table>
          <thead>
            <tr>
              <th>Stage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Brief Intake</td>
            </tr>
          </tbody>
        </table>
      </DataTableWrapper>
    );

    const region = screen.getByRole("region", { name: "Party responsibility matrix" });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(screen.getByText("Swipe horizontally to view all columns")).toBeInTheDocument();
    expect(within(region).getByText("Brief Intake")).toBeInTheDocument();
  });
});
