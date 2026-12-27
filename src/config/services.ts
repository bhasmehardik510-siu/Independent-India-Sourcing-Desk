export interface ServiceItem {
  id: string;
  number: number;
  tier: "core" | "extended";
  title: string;
  summary: string;
  includes: string[];
  buyerReceives: string[];
  excludes: string[];
  specialistPerformer: string;
  additionalExpensesNote: string;
}

export const servicesCatalogue: ServiceItem[] = [
  {
    id: "supplier-discovery",
    number: 1,
    tier: "core",
    title: "Supplier Discovery",
    summary:
      "Structured desk research and regional outreach to identify Indian manufacturers and primary converters matching the buyer's product specification and volume tier.",
    includes: [
      "Reviewing buyer product specifications, target volumes, and delivery geography (domestic INR or export).",
      "Researching relevant Indian manufacturing clusters across Maharashtra, Gujarat, Delhi-NCR, Tamil Nadu, and neighbouring hubs.",
      "Filtering out obvious pure retail resellers where direct factory capability is required.",
    ],
    buyerReceives: [
      "Structured Supplier Longlist with location, core product line, stated production focus, and initial contactability notes.",
      "Clear flagging of whether each entity appears to be a direct manufacturer or trader/merchant exporter.",
    ],
    excludes: [
      "Unverified guarantees of capacity, product quality, or export compliance.",
      "Sale of raw, unscreened directory contact dumps without requirement fit.",
    ],
    specialistPerformer: "Agency (desk research and direct supplier outreach).",
    additionalExpensesNote:
      "Included within scoped discovery fee; no separate third-party expenses apply at this stage.",
  },
  {
    id: "supplier-screening",
    number: 2,
    tier: "core",
    title: "Supplier Screening",
    summary:
      "Preliminary verification of business identity, operating location, product relevance, MOQ fit, and initial commercial responsiveness.",
    includes: [
      "Checking publicly accessible Indian registration records (such as GSTIN status or MCA company listings where applicable).",
      "Direct phone and written screening to confirm current product capability, MOQ alignment, and willingness to quote on buyer terms.",
      "Identifying communication responsiveness and basic commercial red flags early.",
    ],
    buyerReceives: [
      "Screened Supplier Shortlist carrying explicit Status, Date Checked, Evidence/Source, Scope, and Not Assessed labels.",
    ],
    excludes: [
      "On-site physical factory inspection or machinery auditing.",
      "Legal opinions, financial credit underwriting, or laboratory product testing.",
    ],
    specialistPerformer:
      "Agency (public registry cross-checks and structured commercial screening).",
    additionalExpensesNote:
      "No third-party expense unless paid external corporate credit reports are explicitly requested and pre-approved by the buyer.",
  },
  {
    id: "supplier-qualification",
    number: 3,
    tier: "extended",
    title: "Supplier Qualification",
    summary:
      "Deeper operational assessment of available supplier documentation, stated machinery/equipment, production capacity, export readiness, and traceable references.",
    includes: [
      "Collecting and reviewing supplier-submitted machinery lists, facility profiles, quality manuals, and statutory certificates.",
      "Evaluating stated shift capacity, in-house vs. outsourced processes, and prior domestic or export handling experience.",
      "Recording gaps or unverified claims explicitly under Outstanding Information / Not Assessed.",
    ],
    buyerReceives: [
      "Supplier Qualification Report documenting reviewed evidence, observed strengths, commercial risks, and unresolved verification items.",
    ],
    excludes: [
      "Certifying regulatory compliance (e.g., FSSAI, BIS, CE, FDA) or issuing legal warranties of supplier solvency.",
    ],
    specialistPerformer:
      "Agency for commercial and documentary review; legal, customs, or technical certification remains the buyer's or appointed specialist's responsibility.",
    additionalExpensesNote:
      "Any specialist technical review or external background check is quoted and pre-approved before commitment.",
  },
  {
    id: "rfq-coordination",
    number: 4,
    tier: "core",
    title: "RFQ Coordination",
    summary:
      "Structuring and issuing standardized Requests for Quotation so every shortlisted supplier prices the exact same specification, packaging, and commercial assumptions.",
    includes: [
      "Translating buyer product specs, tolerance notes, and packaging instructions into a clean, uniform RFQ pack.",
      "Managing supplier clarification questions in a single traceable log so specification updates reach all bidders consistently.",
      "Requesting itemized breakdowns for unit price, tooling/dies, minimum order quantity, and validity period.",
    ],
    buyerReceives: [
      "Issued RFQ dossier, supplier clarification log, and collected primary quotation records.",
    ],
    excludes: [
      "Binding the buyer to a purchase order or executing commercial contracts on the buyer's behalf.",
      "Original engineering CAD design or regulatory labelling drafting.",
    ],
    specialistPerformer: "Agency.",
    additionalExpensesNote:
      "Covered within scoped RFQ coordination work; buyer supplies core technical drawings or product specifications.",
  },
  {
    id: "quotation-comparison",
    number: 5,
    tier: "core",
    title: "Quotation Comparison",
    summary:
      "Normalizing supplier quotes onto an apples-to-apples matrix so hidden exclusions, tooling charges, payment terms, and freight assumptions are visible before selection.",
    includes: [
      "Comparing unit prices (INR or quoted export currency) across consistent MOQ tiers.",
      "Normalizing production lead times, tooling/cylinder charges, payment terms, material specifications, and quote validity.",
      "Highlighting freight/Incoterm assumptions (e.g., Ex-Works vs. FOB) and commercial exclusions or unverified spec gaps.",
    ],
    buyerReceives: [
      "Normalized Quotation Comparison Matrix (structured table + PDF/CSV summary) with clear commercial risk notes.",
    ],
    excludes: [
      "Guaranteeing lowest-price market outcomes or negotiating binding legal contract clauses.",
    ],
    specialistPerformer: "Agency.",
    additionalExpensesNote:
      "No third-party expenses; freight or customs duty estimates require separate freight-forwarder or customs-broker quotes.",
  },
  {
    id: "sample-coordination",
    number: 6,
    tier: "extended",
    title: "Sample Coordination",
    summary:
      "Managing pre-production sample requests, specification tags, dispatch tracking, version logs, and structured buyer feedback records.",
    includes: [
      "Confirming sample specifications, quantities, and sample fees/lead times with selected suppliers.",
      "Logging sample batch IDs, courier tracking details, and version revisions (v1, v2, golden sample candidate).",
      "Consolidating buyer evaluation remarks into actionable corrective instructions for the supplier.",
    ],
    buyerReceives: [
      "Sample Approval Register with version history, dispatch records, and documented buyer/supplier sign-off trail.",
    ],
    excludes: [
      "Paying supplier sample charges, mould/plate fees, or domestic/international courier fees out of agency fees.",
      "Performing accredited laboratory testing on sample materials.",
    ],
    specialistPerformer: "Agency (coordination, tracking, and version logging).",
    additionalExpensesNote:
      "Actual supplier sample charges, custom tooling setup fees, and domestic/international courier costs are borne directly by the buyer or reimbursed strictly on pre-approved actuals.",
  },
  {
    id: "factory-visit-coordination",
    number: 7,
    tier: "extended",
    title: "Factory Visit Coordination",
    summary:
      "Conducting or coordinating structured on-site factory visits to record factual facility, machinery, housekeeping, and process observations within an agreed checklist.",
    includes: [
      "Scheduling announced site visits and defining the observation checklist with the buyer beforehand.",
      "Documenting visible premises, equipment presence, active production lines, storage conditions, and staff/process interviews.",
      "Capturing timestamped factual observations alongside explicit limits on what could not be observed.",
    ],
    buyerReceives: [
      "Factory Visit Observation Report distinguishing observed facts from unverified supplier statements.",
    ],
    excludes: [
      "Certifying mass-production product quality, structural engineering safety, or statutory labour/environmental compliance audits.",
    ],
    specialistPerformer:
      "Agency (for commercial/process observation within Nagpur/Maharashtra and feasible hubs) or appointed independent local inspector where specialist technical depth or distant travel is required.",
    additionalExpensesNote:
      "Inter-city travel, accommodation, and third-party inspector fees are estimated in advance and incurred only upon written buyer approval.",
  },
  {
    id: "independent-inspection-coordination",
    number: 8,
    tier: "extended",
    title: "Independent Inspection Coordination",
    summary:
      "When required, we will arrange external third-party inspection firms or accredited testing laboratories for technical quality checks, pre-shipment AQL inspections, or laboratory testing.",
    includes: [
      "Scoping inspection criteria (e.g., AQL sampling, dimensional checks, moisture/migratory lab tests) based on buyer requirements.",
      "Obtaining quotes and scheduling appointments with independent accredited inspection agencies or NABL/ISO-17025 laboratories.",
      "Reviewing inspection/test reports with the buyer and logging corrective action requests to the supplier.",
    ],
    buyerReceives: [
      "Direct test/inspection reports issued by the external specialist/laboratory plus an agency coordination summary.",
    ],
    excludes: [
      "In-house laboratory testing or issuing product compliance certificates—the agency does not own or operate an accredited laboratory and is not a certifying body.",
    ],
    specialistPerformer:
      "Independent accredited third-party inspection agencies or accredited testing laboratories (external specialists; agency coordinates appointment and scope).",
    additionalExpensesNote:
      "Third-party inspection day-rates, sample destruction costs, and laboratory testing fees are billed directly to the buyer or pre-approved at cost.",
  },
  {
    id: "production-monitoring",
    number: 9,
    tier: "extended",
    title: "Production Monitoring",
    summary:
      "Structured milestone follow-ups after the buyer places a direct order with the manufacturer, maintaining progress logs and specification change records.",
    includes: [
      "Tracking raw-material readiness, printing/tooling setup, mid-production milestones, and packing readiness dates.",
      "Requesting timestamped photo/video progress evidence against the agreed schedule.",
      "Documenting any approved specification changes or schedule slippages in a shared change log.",
    ],
    buyerReceives: [
      "Production Progress Report detailing milestone status, schedule variances, and flagged dispatch risks.",
    ],
    excludes: [
      "Supervising factory floor workers, assuming legal production liability, or guaranteeing on-time carrier transit.",
      "Manufacturer retains full contractual responsibility for production and delivery.",
    ],
    specialistPerformer: "Agency.",
    additionalExpensesNote:
      "Optional mid-production on-site check visits, if requested, are scoped and pre-approved separately.",
  },
  {
    id: "supplier-performance-tracking",
    number: 10,
    tier: "extended",
    title: "Supplier Performance Tracking",
    summary:
      "Post-order, evidence-based tracking of supplier schedule adherence, communication clarity, documentation accuracy, and issue resolution for repeat sourcing decisions.",
    includes: [
      "Recording actual vs. quoted lead times across sample and production cycles.",
      "Logging defect rates, packaging non-conformities, or commercial discrepancies observed during order close-out.",
      "Maintaining a factual buyer-specific scorecard to inform re-orders or backup-supplier qualification.",
    ],
    buyerReceives: [
      "Post-Order Supplier Performance Summary and updated risk/continuity recommendations.",
    ],
    excludes: [
      "Publishing public supplier ratings or acting as a dispute arbitrator/legal recovery agent.",
    ],
    specialistPerformer: "Agency.",
    additionalExpensesNote:
      "Included in ongoing retainer or close-out scope; no external pass-through expenses unless additional re-inspection is requested.",
  },
];
