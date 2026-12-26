export type VerificationStatusLabel =
  | "Not Checked"
  | "Business Identity Checked"
  | "Factory Visited"
  | "Documents Reviewed"
  | "Manufacturing Capability Assessed"
  | "Sample Evaluated"
  | "Independent Testing Completed";

export interface VerificationStatus {
  id: string;
  label: VerificationStatusLabel;
  whatItChecks: string;
  typicalEvidence: string;
  whatItDoesNotProve: string;
}

export interface VerificationSpecimen {
  illustrativeNote: string;
  supplierLabel: string;
  status: VerificationStatusLabel;
  dateChecked: string;
  evidenceSource: string;
  assessmentScope: string;
  outstandingInformation: string;
}

export const verificationStatuses: VerificationStatus[] = [
  {
    id: "not-checked",
    label: "Not Checked",
    whatItChecks:
      "Indicates that no desk registry lookup, document check, site visit, or sample evaluation has been performed yet for the referenced supplier or attribute.",
    typicalEvidence:
      "No verification evidence collected; entry reflects raw market discovery or an unverified directory/enquiry listing only.",
    whatItDoesNotProve:
      "Does not prove business existence, operating status, manufacturing capability, legal standing, or product suitability.",
  },
  {
    id: "business-identity-checked",
    label: "Business Identity Checked",
    whatItChecks:
      "Confirms basic legal existence, GSTIN / MCA / public registration status, declared business address, and primary contact reachability.",
    typicalEvidence:
      "Public GST portal taxpayer lookup, MCA master data extract, IEC/FSSAI public registry check (where applicable), and direct phone/email confirmation.",
    whatItDoesNotProve:
      "Does not prove the entity owns a factory, manufactures in-house rather than trading, has available capacity, or meets product quality standards.",
  },
  {
    id: "factory-visited",
    label: "Factory Visited",
    whatItChecks:
      "Records factual physical observations on a specific visit date: premises location, visible machinery, apparent active lines, storage conditions, and staff interviews.",
    typicalEvidence:
      "Timestamped on-site observation checklist, exterior/floor photographs (with permission), and management interview notes recorded during the visit.",
    whatItDoesNotProve:
      "Does not certify ongoing mass-production quality, structural safety, statutory labour/environmental compliance, or undisclosed subcontracting on other dates.",
  },
  {
    id: "documents-reviewed",
    label: "Documents Reviewed",
    whatItChecks:
      "Examines supplier-supplied operational and statutory records—such as machinery lists, ISO/FSSAI certificates, past test reports, or process checklists—for completeness and consistency.",
    typicalEvidence:
      "Copies of supplier certificates, equipment asset schedules, quality control logs, and cross-checks of certificate numbers against public issuing registries where available.",
    whatItDoesNotProve:
      "Does not independently verify physical adherence on the production floor or guarantee that historical certificates apply to the buyer's specific SKU.",
  },
  {
    id: "manufacturing-capability-assessed",
    label: "Manufacturing Capability Assessed",
    whatItChecks:
      "Evaluates whether observed or documented equipment, shift capacity, raw-material sourcing, and in-house vs. outsourced finishing processes align with the buyer's target specification and volume.",
    typicalEvidence:
      "Structured capability review combining machinery specifications, stated shift throughput, tooling/die handling process, and tolerance capability notes.",
    whatItDoesNotProve:
      "Does not guarantee defect-free commercial runs, punctual delivery under peak load, or regulatory product compliance without sample and lot testing.",
  },
  {
    id: "sample-evaluated",
    label: "Sample Evaluated",
    whatItChecks:
      "Assesses physical pre-production or stock samples against agreed buyer visual, dimensional, print, structural fit, or packaging criteria.",
    typicalEvidence:
      "Sample Approval Register entry, batch/version ID (v1, v2, golden sample), measured dimensions/weight checks, and buyer sign-off remarks.",
    whatItDoesNotProve:
      "Does not automatically certify mass-production consistency, chemical/food-contact safety, or compliance with accredited laboratory parameters.",
  },
  {
    id: "independent-testing-completed",
    label: "Independent Testing Completed",
    whatItChecks:
      "Confirms that submitted samples or pre-shipment lots were tested or inspected by an independent accredited third-party inspection agency or NABL/ISO-17025 laboratory under a defined test protocol.",
    typicalEvidence:
      "Official test report or inspection certificate issued directly by the appointed accredited laboratory or third-party inspection firm, stating batch ID and test method.",
    whatItDoesNotProve:
      "Does not cover parameters outside the tested scope, nor guarantee subsequent untested production lots unless batch-by-batch inspection is contracted.",
  },
];

export const nonConflationRules: string[] = [
  "A GST verification does not prove manufacturing capability or confirm that a seller operates its own factory.",
  "A factory visit does not certify product quality, regulatory compliance, or continuous process adherence.",
  "An inspection or sample evaluation does not automatically certify mass production compliance across future shipments.",
  "Statuses are never combined into a single verified badge—each verification dimension is reported separately with its exact scope and gaps.",
  "Supplier profiles remain private unless a clear commercial reason and explicit permission exist to share identifiable records.",
];

export const verificationSpecimen: VerificationSpecimen = {
  illustrativeNote:
    "Illustrative example format only — demonstrates how the five mandatory verification label fields appear on buyer deliverables; not a real supplier record.",
  supplierLabel: "Supplier A (Illustrative Format)",
  status: "Factory Visited",
  dateChecked: "14 Oct 2026 (Illustrative)",
  evidenceSource:
    "Public GSTIN taxpayer portal record + announced on-site observation checklist at MIDC Hingna facility (illustrative)",
  assessmentScope:
    "Verified active GST registration, 4-colour offset press and automatic die-cutter presence, and dry finished-goods storage.",
  outstandingInformation:
    "Bursting Factor (BF) / ECT laboratory test report, food-contact ink migration certificate, and audited annual financial statements remain Not Assessed.",
};
