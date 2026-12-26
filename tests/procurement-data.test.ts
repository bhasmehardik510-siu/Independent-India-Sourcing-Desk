import { describe, it, expect } from "vitest";
import { workflowStages, arrangementRoles } from "@/data/workflow";
import {
  verificationStatuses,
  nonConflationRules,
  verificationSpecimen,
} from "@/data/verification";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
  sampleReportsLibrary,
} from "@/data/sample-reports";

describe("10-Stage Procurement Workflow & Responsibility Matrix (src/data/workflow.ts)", () => {
  it("defines all 10 workflow stages in exact order with required operational fields", () => {
    expect(workflowStages).toHaveLength(10);
    expect(workflowStages.map((stage) => stage.stageNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
    expect(workflowStages.map((stage) => stage.title)).toEqual([
      "Client Brief",
      "Feasibility & Compliance Screening",
      "Supplier Longlist",
      "Initial Supplier Qualification",
      "RFQ & Quotation Normalisation",
      "Sample & Prototype Coordination",
      "Supplier Audit or Technical Review",
      "Commercial Hand-off",
      "Production Monitoring",
      "Pre-Shipment & Project Close-out",
    ]);

    const ids = new Set<string>();
    for (const stage of workflowStages) {
      expect(stage.id.trim().length).toBeGreaterThan(0);
      expect(ids.has(stage.id)).toBe(false);
      ids.add(stage.id);
      expect(stage.agencyAction.trim().length).toBeGreaterThan(0);
      expect(stage.buyerInput.trim().length).toBeGreaterThan(0);
      expect(stage.buyerDeliverable.trim().length).toBeGreaterThan(0);
      expect(stage.approvalGate.trim().length).toBeGreaterThan(0);
    }
  });

  it("defines the 4-party arrangement matrix with clear boundaries and exclusions", () => {
    expect(arrangementRoles).toHaveLength(4);
    expect(arrangementRoles.map((party) => party.role)).toEqual([
      "Agency",
      "Manufacturer",
      "Buyer",
      "External Specialists",
    ]);

    for (const party of arrangementRoles) {
      expect(party.responsibilities.length).toBeGreaterThan(0);
      expect(party.explicitExclusions.length).toBeGreaterThan(0);
    }

    const agency = arrangementRoles.find((party) => party.role === "Agency");
    const buyer = arrangementRoles.find((party) => party.role === "Buyer");
    expect(agency).toBeDefined();
    expect(buyer).toBeDefined();

    const agencyExclusionsText = agency!.explicitExclusions.join(" ").toLowerCase();
    expect(agencyExclusionsText).toContain("product quality");
    expect(agencyExclusionsText).toContain("customs");
    expect(agencyExclusionsText).toContain("delivery");

    const buyerText = buyer!.responsibilities.join(" ").toLowerCase();
    expect(buyerText).toMatch(/final decision|purchase/);
  });
});

describe("7-Status Supplier Verification Framework (src/data/verification.ts)", () => {
  it("defines the exact 7 distinct verification statuses and never collapses them", () => {
    expect(verificationStatuses).toHaveLength(7);
    expect(verificationStatuses.map((status) => status.label)).toEqual([
      "Not Checked",
      "Business Identity Checked",
      "Factory Visited",
      "Documents Reviewed",
      "Manufacturing Capability Assessed",
      "Sample Evaluated",
      "Independent Testing Completed",
    ]);

    const ids = new Set<string>();
    for (const status of verificationStatuses) {
      expect(status.id.trim().length).toBeGreaterThan(0);
      expect(ids.has(status.id)).toBe(false);
      ids.add(status.id);
      expect(status.whatItChecks.trim().length).toBeGreaterThan(0);
      expect(status.typicalEvidence.trim().length).toBeGreaterThan(0);
      expect(status.whatItDoesNotProve.trim().length).toBeGreaterThan(0);
    }
  });

  it("enforces all 5 non-conflation rules and provides a 5-field illustrative specimen", () => {
    expect(nonConflationRules.length).toBeGreaterThanOrEqual(5);
    const rulesText = nonConflationRules.join(" ").toLowerCase();
    expect(rulesText).toContain("gst");
    expect(rulesText).toContain("factory visit");
    expect(rulesText).toContain("mass production");
    expect(rulesText).toContain("single");
    expect(rulesText).toContain("private");

    expect(verificationSpecimen.status.trim().length).toBeGreaterThan(0);
    expect(verificationSpecimen.dateChecked.trim().length).toBeGreaterThan(0);
    expect(verificationSpecimen.evidenceSource.trim().length).toBeGreaterThan(0);
    expect(verificationSpecimen.assessmentScope.trim().length).toBeGreaterThan(0);
    expect(verificationSpecimen.outstandingInformation.trim().length).toBeGreaterThan(0);
    expect(verificationSpecimen.illustrativeNote.toLowerCase()).toContain("illustrative");
  });
});

describe("Canonical Illustrative Sample Reports & Comparison Matrix (src/data/sample-reports.ts)", () => {
  it("defines the exact watermark and 3 fictional comparison suppliers with all required fields", () => {
    expect(SAMPLE_WATERMARK).toBe(
      "ILLUSTRATIVE SAMPLE — FICTIONAL SUPPLIER DATA — NOT AN ACTUAL COMMERCIAL QUOTATION"
    );
    expect(sampleComparisonRows).toHaveLength(3);
    expect(sampleComparisonRows.map((row) => row.supplierLabel)).toEqual([
      "Supplier A",
      "Supplier B",
      "Supplier C",
    ]);

    const validStatuses = new Set(verificationStatuses.map((s) => s.label));

    for (const row of sampleComparisonRows) {
      expect(row.product.trim().length).toBeGreaterThan(0);
      expect(row.specification.trim().length).toBeGreaterThan(0);
      expect(row.unitPrice.trim().length).toBeGreaterThan(0);
      expect(row.moq.trim().length).toBeGreaterThan(0);
      expect(row.monthlyProductionCapacity.trim().length).toBeGreaterThan(0);
      expect(row.leadTime.trim().length).toBeGreaterThan(0);
      expect(row.paymentTerms.trim().length).toBeGreaterThan(0);
      expect(row.documentationStatus.trim().length).toBeGreaterThan(0);
      expect(validStatuses.has(row.verificationStatus)).toBe(true);
      expect(row.riskObservations.trim().length).toBeGreaterThan(0);
    }
  });

  it("defines all 6 illustrative B2B procurement documents with complete metadata and disclaimers", () => {
    expect(sampleReportsLibrary).toHaveLength(6);
    expect(sampleReportsLibrary.map((report) => report.title)).toEqual([
      "Supplier Comparison Report",
      "Supplier Qualification Report",
      "Quotation Comparison Matrix",
      "Sample Approval Register",
      "Factory Visit Observation Report",
      "Production Progress Report",
    ]);

    const docIds = new Set<string>();
    for (const report of sampleReportsLibrary) {
      expect(report.id.trim().length).toBeGreaterThan(0);
      expect(report.docId.trim().length).toBeGreaterThan(0);
      expect(docIds.has(report.docId)).toBe(false);
      docIds.add(report.docId);
      expect(report.date.trim().length).toBeGreaterThan(0);
      expect(report.version.trim().length).toBeGreaterThan(0);
      expect(report.preparedBy.trim().length).toBeGreaterThan(0);
      expect(report.scope.trim().length).toBeGreaterThan(0);
      expect(report.evidence.length).toBeGreaterThan(0);
      expect(report.observations.length).toBeGreaterThan(0);
      expect(report.limitations.length).toBeGreaterThan(0);
      expect(report.disclaimer.trim().length).toBeGreaterThan(0);
      expect(report.watermark).toBe(SAMPLE_WATERMARK);
      expect(report.sections.length).toBeGreaterThan(0);
    }

    const comparisonReport = sampleReportsLibrary.find(
      (report) => report.title === "Supplier Comparison Report"
    );
    expect(comparisonReport?.comparisonRows).toEqual(sampleComparisonRows);
  });
});
