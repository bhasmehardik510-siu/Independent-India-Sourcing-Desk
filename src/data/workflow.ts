export interface WorkflowStage {
  stageNumber: number;
  id: string;
  title: string;
  agencyAction: string;
  buyerInput: string;
  buyerDeliverable: string;
  approvalGate: string;
}

export type ArrangementPartyRole =
  | "Agency"
  | "Manufacturer"
  | "Buyer"
  | "External Specialists";

export interface ArrangementRole {
  role: ArrangementPartyRole;
  summary: string;
  responsibilities: string[];
  explicitExclusions: string[];
}

export const workflowStages: WorkflowStage[] = [
  {
    stageNumber: 1,
    id: "client-brief",
    title: "Client Brief",
    agencyAction:
      "Review submitted Sourcing Brief, classify the buyer track (Indian INR domestic or International export), and prepare clarifying technical and commercial questions within two working days.",
    buyerInput:
      "Product description, approximate order quantity or MOQ target, delivery destination or Incoterms preference, target timeline, and known regulatory or packaging needs.",
    buyerDeliverable:
      "Structured Brief Acknowledgement and Clarification Summary confirming requirement parameters and scope assumptions.",
    approvalGate:
      "Buyer confirms specification assumptions and written engagement scope before screening begins.",
  },
  {
    stageNumber: 2,
    id: "feasibility-compliance-screening",
    title: "Feasibility & Compliance Screening",
    agencyAction:
      "Evaluate Indian manufacturing cluster fit, realistic MOQ economics, category boundaries (Printing & Packaging, Food & Agriculture, or exploratory non-core feasibility), and whether specialist testing or regulatory checks will be needed.",
    buyerInput:
      "Target landed budget, destination country compliance expectations (if exporting), and confirmation of acceptable trade-offs on tooling or MOQ.",
    buyerDeliverable:
      "Feasibility & Scope Proposal outlining realistic supply options, expected third-party cost items, and commercial boundaries.",
    approvalGate:
      "Buyer approves scoped engagement fee structure and authorizes supplier market outreach.",
  },
  {
    stageNumber: 3,
    id: "supplier-longlist",
    title: "Supplier Longlist",
    agencyAction:
      "Conduct structured desk research and direct outreach across relevant Indian industrial hubs to identify direct manufacturers or primary processors, separating factories from pure trading intermediaries.",
    buyerInput:
      "Feedback on preferred regions, exclusion of any incumbent or conflicting vendors, and confirmation of priority criteria.",
    buyerDeliverable:
      "Initial Supplier Longlist containing anonymised or scoped candidate profiles, cluster locations, primary product lines, and preliminary fit notes.",
    approvalGate:
      "Buyer selects priority candidate profiles to advance into structured screening and identity checks.",
  },
  {
    stageNumber: 4,
    id: "initial-supplier-qualification",
    title: "Initial Supplier Qualification",
    agencyAction:
      "Verify publicly accessible business registration records (such as GSTIN or MCA listings), gather stated capacity and machinery profiles, and log every verified fact alongside explicit unassessed gaps.",
    buyerInput:
      "Confirmation of minimum qualification thresholds (e.g., export readiness, domestic GST invoicing, or minimum monthly capacity).",
    buyerDeliverable:
      "Supplier Qualification Summary carrying separate Status, Date Checked, Evidence/Source, Scope, and Outstanding Information labels.",
    approvalGate:
      "Buyer approves the qualified shortlist to receive standardized RFQ documentation.",
  },
  {
    stageNumber: 5,
    id: "rfq-quotation-normalisation",
    title: "RFQ & Quotation Normalisation",
    agencyAction:
      "Issue uniform RFQ packs so all bidders price identical material grades, dimensions, and packaging specs, then normalise returned quotes onto an apples-to-apples matrix highlighting tooling, freight, and payment exclusions.",
    buyerInput:
      "Finalised technical drawings, artwork/dielines, target order volumes, and acceptable payment or delivery terms.",
    buyerDeliverable:
      "Normalised Quotation Comparison Matrix (table + CSV/PDF summary) detailing unit price, MOQ, tooling charges, lead time, and commercial risk notes.",
    approvalGate:
      "Buyer selects 1–3 candidates for physical sampling and signs off on pre-approved sample/courier budgets.",
  },
  {
    stageNumber: 6,
    id: "sample-prototype-coordination",
    title: "Sample & Prototype Coordination",
    agencyAction:
      "Coordinate sample specifications, tooling/die readiness, batch version tags (v1, v2, golden sample candidate), dispatch tracking, and structured buyer corrective feedback logs.",
    buyerInput:
      "Pre-approval of actual supplier sample/tooling charges and courier fees, followed by timely physical inspection and written feedback upon receipt.",
    buyerDeliverable:
      "Sample Approval Register capturing version history, dimensional/visual check notes, and documented revision instructions.",
    approvalGate:
      "Buyer issues written Sample Sign-Off (or requests a revised sample iteration) before site audit or commercial commitment.",
  },
  {
    stageNumber: 7,
    id: "supplier-audit-technical-review",
    title: "Supplier Audit or Technical Review",
    agencyAction:
      "Coordinate an on-site factory observation visit within an agreed checklist and/or arrange independent accredited third-party inspection or NABL/ISO-17025 laboratory testing where required.",
    buyerInput:
      "Approval of specific checklist items, inter-city travel estimates, or external inspection/lab testing quotes prior to booking.",
    buyerDeliverable:
      "Factory Visit Observation Report and/or external specialist inspection and laboratory test reports with explicit scope limits.",
    approvalGate:
      "Buyer reviews factual findings and risk observations and decides whether to proceed to direct commercial contracting.",
  },
  {
    stageNumber: 8,
    id: "commercial-hand-off",
    title: "Commercial Hand-off",
    agencyAction:
      "Organise verified commercial terms, finalised specification sheets, golden-sample references, and supplier bank/registration dossiers so the buyer can contract directly with the chosen manufacturer.",
    buyerInput:
      "Execution of the direct Purchase Order or Supply Agreement with the manufacturer, direct product payment, and appointment of customs/freight partners if exporting.",
    buyerDeliverable:
      "Commercial Hand-off Dossier containing aligned quotation assumptions, spec sheets, and documented pre-order verification records.",
    approvalGate:
      "Buyer executes direct purchase contract with the manufacturer and confirms whether post-PO Production Monitoring is requested.",
  },
  {
    stageNumber: 9,
    id: "production-monitoring",
    title: "Production Monitoring",
    agencyAction:
      "Track agreed post-order milestones (raw material arrival, tooling/plate setup, print/production progress, packing readiness) via scheduled supplier check-ins and timestamped evidence logs.",
    buyerInput:
      "Written authorization for any specification deviations, schedule adjustments, or optional mid-production on-site check visits.",
    buyerDeliverable:
      "Production Progress Report logging milestone completion status, schedule variances, and documented specification change records.",
    approvalGate:
      "Buyer reviews production readiness status and authorizes pre-shipment inspection or dispatch release.",
  },
  {
    stageNumber: 10,
    id: "pre-shipment-project-close-out",
    title: "Pre-Shipment & Project Close-out",
    agencyAction:
      "Coordinate final external pre-shipment AQL inspection if scoped, compile close-out documentation, and record supplier schedule and quality adherence for future re-orders.",
    buyerInput:
      "Final dispatch release to manufacturer, customs/logistics clearance via appointed specialists, and post-delivery receipt confirmation.",
    buyerDeliverable:
      "Project Close-out Dossier and factual Supplier Performance Summary noting actual vs. quoted lead times and observed issues.",
    approvalGate:
      "Formal project close-out confirmation and archival of verified records for repeat procurement cycles.",
  },
];

export const arrangementRoles: ArrangementRole[] = [
  {
    role: "Agency",
    summary:
      "Independent buyer-side sourcing and procurement representation desk paid solely by the appointed buyer for defined coordination and verification work.",
    responsibilities: [
      "Identify, screen, and qualify potential Indian manufacturers against the buyer's written brief.",
      "Standardise RFQs and normalise supplier quotations onto transparent, apples-to-apples comparisons.",
      "Coordinate sample version tracking, factual factory observation visits, and post-order milestone follow-ups.",
      "Document every verification activity with explicit Status, Date Checked, Evidence/Source, Scope, and Outstanding Information labels.",
      "Engage and coordinate independent third-party inspectors or accredited laboratories only upon prior buyer approval.",
    ],
    explicitExclusions: [
      "Never accepts undisclosed supplier commissions, rebates, or referral payments.",
      "Never automatically responsible for product quality, statutory compliance, customs clearance, or delivery obligations.",
      "Does not manufacture, hold inventory, re-invoice goods, or act as Exporter of Record / Importer of Record.",
      "Does not operate an accredited testing laboratory or issue food-safety, structural, or regulatory certifications.",
      "Does not sign purchase contracts on the buyer's behalf or handle product purchase funds.",
    ],
  },
  {
    role: "Manufacturer",
    summary:
      "The Indian factory, converter, or agricultural processor directly contracted and paid by the buyer to produce and supply the goods.",
    responsibilities: [
      "Provide accurate corporate registration details, material specifications, capacity figures, and formal commercial quotations.",
      "Produce pre-production samples and bulk orders conforming to the buyer's signed specification and golden sample.",
      "Maintain statutory manufacturing licenses, workplace compliance, and agreed production schedules.",
      "Rectify production defects or commercial non-conformities under the direct supply agreement with the buyer.",
    ],
    explicitExclusions: [
      "Does not dictate agency shortlists or pay undisclosed incentives to influence buyer evaluation.",
      "Cannot rely on an agency site visit or sample check as a blanket waiver of mass-production warranty obligations.",
    ],
  },
  {
    role: "Buyer",
    summary:
      "The appointing principal who retains full commercial authority, selects the supplier, executes contracts, and pays the manufacturer directly.",
    responsibilities: [
      "Remains the final decision-maker on supplier selection, specification trade-offs, pricing, and risk acceptance.",
      "Defines clear product requirements, tolerances, delivery terms, and pre-approved third-party expense limits.",
      "Signs the Purchase Order or Supply Agreement directly with the chosen manufacturer and remits product payments directly.",
      "Determines required regulatory compliance, laboratory testing scope, and destination import requirements.",
    ],
    explicitExclusions: [
      "Cannot treat preliminary identity screening or uncertified factory visits as independent product certification.",
      "Cannot transfer exporter/importer legal liability or product warranty liability to the sourcing agency.",
    ],
  },
  {
    role: "External Specialists",
    summary:
      "Independent accredited third-party inspectors, NABL/ISO-17025 laboratories, customs brokers, freight forwarders, and legal/regulatory advisors.",
    responsibilities: [
      "Execute technical AQL inspections, dimensional/material testing, chemical or microbiological lab analysis, and phytosanitary checks.",
      "Handle domestic/international freight forwarding, marine insurance, export documentation, and destination customs clearance.",
      "Provide formal legal, tax, or regulatory compliance advice where statutory interpretation is required.",
    ],
    explicitExclusions: [
      "Appointed separately at pre-approved buyer cost and operate under their own professional accreditation and terms of engagement.",
      "Are not employees or subsidiaries of the sourcing agency; inspection reports reflect the sampled lot and scope tested.",
    ],
  },
];
