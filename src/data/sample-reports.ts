import type { VerificationStatusLabel } from "@/data/verification";

export const SAMPLE_WATERMARK =
  "ILLUSTRATIVE SAMPLE — FICTIONAL SUPPLIER DATA — NOT AN ACTUAL COMMERCIAL QUOTATION";

export interface SupplierComparisonRow {
  supplierLabel: "Supplier A" | "Supplier B" | "Supplier C";
  product: string;
  specification: string;
  unitPrice: string;
  moq: string;
  monthlyProductionCapacity: string;
  leadTime: string;
  paymentTerms: string;
  documentationStatus: string;
  verificationStatus: VerificationStatusLabel;
  riskObservations: string;
}

export interface SampleReportSection {
  heading: string;
  summary?: string;
  entries?: Array<{
    label: string;
    value: string;
  }>;
  bullets?: string[];
  table?: {
    columns: string[];
    rows: string[][];
  };
}

export interface SampleReportDocument {
  id: string;
  docId: string;
  title: string;
  date: string;
  version: string;
  preparedBy: string;
  scope: string;
  evidence: string[];
  observations: string[];
  limitations: string[];
  disclaimer: string;
  watermark: string;
  comparisonRows?: SupplierComparisonRow[];
  sections: SampleReportSection[];
}

export const sampleComparisonRows: SupplierComparisonRow[] = [
  {
    supplierLabel: "Supplier A",
    product: "Custom Printed 3-Ply Corrugated E-Flute Mono Cartons",
    specification:
      "300 GSM Greyback Duplex laminated to 150 GSM Kraft E-Flute + 120 GSM Liner; 4-colour offset + aqueous matte varnish; 220 x 140 x 65 mm",
    unitPrice:
      "INR 11.40 / unit (Ex-Works MIDC Hingna, Nagpur; GST 18% & one-time die/plate tooling INR 14,500 extra)",
    moq: "3,000 units per SKU run",
    monthlyProductionCapacity:
      "~280,000 cartons / month (stated 2-shift converting estimate; unverified peak utilisation)",
    leadTime: "16–18 working days post-artwork sign-off and advance payment",
    paymentTerms: "40% advance with PO, 60% against pre-dispatch photo proof prior to Ex-Works pickup",
    documentationStatus:
      "GSTIN active (checked); factory asset list & ISO 9001 copy reviewed; food-contact ink migration declaration pending",
    verificationStatus: "Factory Visited",
    riskObservations:
      "Lowest MOQ and visible in-house offset + die-cutting press observed on visit, but unit cost is 16% above Supplier B and accredited lab Bursting Factor / ECT report is still outstanding.",
  },
  {
    supplierLabel: "Supplier B",
    product: "Custom Printed 3-Ply Corrugated E-Flute Mono Cartons",
    specification:
      "300 GSM Whiteback Duplex quoted (stated equivalent) + E-Flute Kraft; 4-colour offset + UV spot; master shipper outer carton excluded from unit rate",
    unitPrice:
      "INR 9.85 / unit (Ex-Works Vapi, Gujarat; excludes 18% GST, master shipping cartons, palletisation & INR 18,000 cylinder/die setup)",
    moq: "10,000 units per SKU run",
    monthlyProductionCapacity:
      "~650,000 cartons / month (self-declared; machinery list not yet corroborated)",
    leadTime: "24–28 working days (excludes artwork cylinder turnaround)",
    paymentTerms: "50% advance with PO, 50% prior to dispatch; no credit terms on initial order",
    documentationStatus:
      "GSTIN active (public portal checked); formal machinery schedule, quality log, and physical sample not yet submitted",
    verificationStatus: "Business Identity Checked",
    riskObservations:
      "Lowest headline unit rate, but excludes master shipper cartons, imposes highest MOQ (10,000 units), quotes longest lead time, and has not undergone physical site visit or sample evaluation.",
  },
  {
    supplierLabel: "Supplier C",
    product: "Custom Printed 3-Ply Corrugated E-Flute Mono Cartons",
    specification:
      "300 GSM FBB (Virgin Folding Box Board) + 150 GSM Semi-Virgin E-Flute; 4-colour offset + matte BOPP lamination; 220 x 140 x 65 mm",
    unitPrice:
      "INR 10.75 / unit (Ex-Works Chakan, Pune; die-cut tooling INR 12,000 waived/amortised only on POs >= 15,000 units; GST 18% extra)",
    moq: "5,000 units per SKU run",
    monthlyProductionCapacity:
      "~400,000 cartons / month (stated capacity; BOPP lamination noted as outsourced to nearby job-worker)",
    leadTime: "14–16 working days after golden sample sign-off",
    paymentTerms: "30% advance with PO, 70% against delivery readiness / transporter LR copy",
    documentationStatus:
      "GSTIN active; sample v1 structural & print mock-up evaluated; supplier quality manual & premises visit pending",
    verificationStatus: "Sample Evaluated",
    riskObservations:
      "Clean print registration and crisp crease-folding observed on Sample v1; however, lamination step is subcontracted (adding schedule dependency) and factory premises have not been visited.",
  },
];

export const sampleReportsLibrary: SampleReportDocument[] = [
  {
    id: "supplier-comparison-report",
    docId: "ISD-SMP-SCR-001",
    title: "Supplier Comparison Report",
    date: "18 Oct 2026 (Illustrative)",
    version: "v1.2 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Normalised side-by-side commercial and verification comparison across three fictional Indian Printing & Packaging converters quoted for Custom Printed 3-Ply Corrugated E-Flute Mono Cartons (300 GSM Duplex + Kraft).",
    evidence: [
      "Standardised RFQ responses collected against uniform board GSM, flute profile, and carton dimensions (illustrative).",
      "Public GSTIN status checks recorded separately per entity with exact check dates.",
      "On-site observation notes for Supplier A and physical Sample v1 inspection log for Supplier C.",
    ],
    observations: [
      "Headline unit prices are not directly comparable without adjusting for Supplier B's excluded master shipper cartons and higher INR 18,000 setup fee.",
      "Supplier A offers the lowest entry MOQ (3,000 units) with confirmed in-house converting, suited for initial market runs.",
      "Supplier C's virgin FBB + BOPP finish requires confirmation of job-worker turnaround before committing tight launch dates.",
    ],
    limitations: [
      "All supplier entities, rates, and figures in this specimen are strictly fictional and for format demonstration only.",
      "Accredited NABL / ISO-17025 Bursting Factor, Edge Crush Test (ECT), and ink-migration tests have not been conducted on any of the three illustrative candidates.",
      "Freight, transit insurance, and export customs brokerage (if applicable) are excluded from Ex-Works manufacturer rates.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional supplier data demonstrating report structure. The agency is not a manufacturer, testing laboratory, or commercial guarantor; the buyer retains sole responsibility for final supplier selection, direct contracting, and payment.",
    watermark: SAMPLE_WATERMARK,
    comparisonRows: sampleComparisonRows,
    sections: [
      {
        heading: "1. Engagement & Requirement Baseline",
        entries: [
          { label: "Buyer Track", value: "National Buyer (INR Ex-Works Comparison Specimen)" },
          {
            label: "Target SKU",
            value: "Custom Printed 3-Ply Corrugated E-Flute Mono Cartons (220 x 140 x 65 mm)",
          },
          {
            label: "Board Specification",
            value: "300 GSM Duplex / FBB top sheet + 150 GSM Kraft E-Flute + 120 GSM Liner",
          },
          {
            label: "Verification Rule Applied",
            value: "7 distinct statuses; zero combined 'Verified' badges",
          },
        ],
      },
      {
        heading: "2. Normalised Total Landed Cost Impact (Illustrative 5,000-Unit Trial)",
        table: {
          columns: [
            "Supplier Label",
            "Quoted Ex-Works Rate",
            "One-Time Tooling / Setup",
            "Normalised Ex-Works Subtotal (5,000 units)",
            "Excluded Items Flagged",
          ],
          rows: [
            [
              "Supplier A",
              "INR 11.40 / unit",
              "INR 14,500",
              "INR 71,500 + 18% GST",
              "Domestic freight, transit insurance",
            ],
            [
              "Supplier B",
              "INR 9.85 / unit (MOQ 10k)",
              "INR 18,000",
              "N/A at 5,000 units (INR 116,500 at 10k MOQ)",
              "Master shipper cartons, palletisation, GST, freight",
            ],
            [
              "Supplier C",
              "INR 10.75 / unit",
              "INR 12,000",
              "INR 65,750 + 18% GST",
              "Outsourced BOPP transit risk, GST, freight",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "supplier-qualification-report",
    docId: "ISD-SMP-SQR-002",
    title: "Supplier Qualification Report",
    date: "14 Oct 2026 (Illustrative)",
    version: "v1.0 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Pre-RFQ operational and documentary qualification profile of Fictional Converter 'Supplier A' (MIDC Hingna Industrial Area, Nagpur) for 3-Ply Corrugated Mono-Carton manufacturing.",
    evidence: [
      "Public GST taxpayer portal lookup confirming active regular registration under HSN 4819 (illustrative).",
      "Supplier-submitted machinery asset list and ISO 9001:2015 certificate copy (cross-checked against stated scope).",
      "Direct structured qualification interview covering shift pattern, raw paperboard sourcing, and tooling custody.",
    ],
    observations: [
      "Entity operates as a primary paperboard converter rather than a pure trading intermediary.",
      "Stated machinery covers 4-colour sheetfed offset printing, automatic die-cutting, and single-facer E-flute lamination.",
      "Supplier agreed in writing to maintain buyer-paid die-cut plates under dedicated customer asset tagging.",
    ],
    limitations: [
      "Financial creditworthiness, audited balance sheets, and litigation history were not assessed.",
      "Document review of ISO 9001 certificate confirms stated certificate scope only and does not prove lot-by-lot conformance.",
      "Food-contact ink compliance requires independent accredited lab migration testing prior to direct food contact.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional entity data. Qualification status reflects specific documents and statements reviewed on the stated date and does not constitute a legal warranty or quality guarantee.",
    watermark: SAMPLE_WATERMARK,
    sections: [
      {
        heading: "1. Verification Label Matrix (Mandatory 5-Field Format)",
        table: {
          columns: [
            "Dimension",
            "Verification Status",
            "Date Checked",
            "Evidence / Source",
            "Outstanding / Not Assessed",
          ],
          rows: [
            [
              "Legal & Tax Identity",
              "Business Identity Checked",
              "11 Oct 2026",
              "Public GSTIN portal record & PAN entity name match",
              "Director KYC / credit underwriting not assessed",
            ],
            [
              "Documentary Pack",
              "Documents Reviewed",
              "12 Oct 2026",
              "Machinery schedule, ISO 9001 copy, sample invoice format",
              "Raw mill test certificates (MTC) for 300 GSM board pending",
            ],
            [
              "Operational Capacity",
              "Manufacturing Capability Assessed",
              "14 Oct 2026",
              "Stated shift output + press bed size vs. 220x140x65 mm layout",
              "Peak-season backlog allocation unverified",
            ],
          ],
        },
      },
      {
        heading: "2. Commercial & Operational Risk Notes",
        bullets: [
          "Raw Material Price Validity: Paperboard mill prices fluctuate monthly; supplier limits quote validity to 15 calendar days.",
          "Minimum Run Economics: Below 3,000 units, machine make-ready wastage raises per-unit cost sharply.",
          "Recommendation: Proceed to physical Sample v1 evaluation and confirm BF/ECT board targets before PO release.",
        ],
      },
    ],
  },
  {
    id: "quotation-comparison-matrix",
    docId: "ISD-SMP-QCM-003",
    title: "Quotation Comparison Matrix",
    date: "19 Oct 2026 (Illustrative)",
    version: "v1.1 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Line-item commercial normalisation of quotes from Supplier A, Supplier B, and Supplier C across Domestic INR (Ex-Works) and Export Reference (FOB Nhava Sheva) assumptions.",
    evidence: [
      "Primary supplier quotation sheets dated 15–17 Oct 2026 (illustrative).",
      "Written supplier clarification responses confirming cylinder/die charges, GST treatment, and packing exclusions.",
    ],
    observations: [
      "Supplier B initially omitted master corrugated shipping cartons (5-ply outer boxes), which add approximately INR 0.65–0.85 per mono-carton once normalised.",
      "Export FOB Nhava Sheva quotes require separate inland haulage and export pallet fumigation estimates when factories are inland (Nagpur / Pune).",
      "Tooling ownership terms differ: Supplier C amortises die charges only above 15,000 units, whereas Supplier A bills a transparent one-time die fee.",
    ],
    limitations: [
      "Illustrative INR and USD conversion estimates are non-binding reference figures; final foreign exchange and freight rates must be quoted by licensed freight forwarders.",
      "Customs duties, IGST export refund mechanics, and destination port clearance remain outside agency scope.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional commercial figures. Not an offer for sale or binding supplier quotation.",
    watermark: SAMPLE_WATERMARK,
    sections: [
      {
        heading: "1. Commercial Terms Normalisation Matrix",
        table: {
          columns: [
            "Commercial Parameter",
            "Supplier A (Nagpur)",
            "Supplier B (Vapi)",
            "Supplier C (Pune)",
          ],
          rows: [
            ["Base Unit Price (Ex-Works)", "INR 11.40", "INR 9.85", "INR 10.75"],
            ["MOQ Tier", "3,000 units", "10,000 units", "5,000 units"],
            ["Die / Plate Tooling", "INR 14,500 one-time", "INR 18,000 one-time", "INR 12,000 (<15k units)"],
            ["Master Shipper Cartons", "Included (5-ply bundled)", "Excluded (+~INR 0.75/unit)", "Included (kraft wrapped)"],
            ["Export FOB Uplift Estimate", "Quote on request via CHA", "FOB Mundra/Nhava +INR 1.15/unit est.", "Ex-Works only"],
            ["Quote Validity", "15 calendar days", "10 calendar days", "20 calendar days"],
          ],
        },
      },
      {
        heading: "2. Hidden Cost & Exclusion Checklist",
        bullets: [
          "Verify whether Pantone spot inks or metallic foil stamping carry additional make-ready surcharges.",
          "Confirm exact quantity tolerance clause (+/- 5% industry standard for corrugated mono-cartons).",
          "Require formal proforma invoice breakdown separating taxable goods value from one-time tooling.",
        ],
      },
    ],
  },
  {
    id: "sample-approval-register",
    docId: "ISD-SMP-SAR-004",
    title: "Sample Approval Register",
    date: "22 Oct 2026 (Illustrative)",
    version: "v2.0 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Version-controlled tracking register for physical pre-production mono-carton samples submitted by Supplier C (Sample v1 and Sample v2) prior to bulk order sign-off.",
    evidence: [
      "Physical sample batch labels (SMP-C-V1 and SMP-C-V2) inspected at agency desk and dispatched via courier to buyer.",
      "Digital calliper & GSM scale desk measurements logged against buyer dieline tolerances.",
      "Written buyer evaluation remarks consolidated into corrective revision instructions.",
    ],
    observations: [
      "Sample v1 matched outer carton dimensions (220 x 140 x 65 mm within +/- 0.5 mm) but exhibited slight cracking along the top tuck-flap crease under dry fold.",
      "Supplier C adjusted creasing rule depth and grain direction on Sample v2; visual crease cracking resolved.",
      "Both samples remain unassessed for wet-rub resistance and accredited lab Bursting Factor.",
    ],
    limitations: [
      "Desk dimensional and visual evaluation does not substitute for accredited NABL / ISO-17025 physical or chemical laboratory testing.",
      "Approval of a hand-cut or short-run prototype sample does not guarantee identical high-speed automated gluing performance during commercial runs.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional sample tracking log. Final golden-sample approval rests strictly with the buyer.",
    watermark: SAMPLE_WATERMARK,
    sections: [
      {
        heading: "1. Sample Revision & Disposition Log",
        table: {
          columns: [
            "Sample Version",
            "Supplier",
            "Courier / Dispatch Ref",
            "Checked Attributes",
            "Disposition",
          ],
          rows: [
            [
              "SMP-C-V1 (Unprinted Structural)",
              "Supplier C",
              "DTDC #ILLUS-40821 (16 Oct)",
              "Dimensions, board weight, tuck-flap fit",
              "Rejected — Crease cracking on top flap",
            ],
            [
              "SMP-C-V2 (Printed Digital Mock-up)",
              "Supplier C",
              "DTDC #ILLUS-41195 (21 Oct)",
              "Grain orientation, crease fold, colour proof",
              "Conditionally Accepted — Pending buyer golden-sample sign-off",
            ],
          ],
        },
      },
      {
        heading: "2. Pre-Approved Third-Party Expense Note",
        entries: [
          {
            label: "Sample & Courier Cost Handling",
            value:
              "Supplier prototype fee (INR 2,500) and express courier charges (INR 680) pre-approved and borne directly by Buyer.",
          },
          {
            label: "Outstanding Requirement",
            value:
              "Written Buyer Golden Sample countersignature required before Stage 8 Commercial Hand-off.",
          },
        ],
      },
    ],
  },
  {
    id: "factory-visit-observation-report",
    docId: "ISD-SMP-FVOR-005",
    title: "Factory Visit Observation Report",
    date: "14 Oct 2026 (Illustrative)",
    version: "v1.0 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Announced half-day on-site facility observation visit at Fictional Converter 'Supplier A' (Unit II, MIDC Hingna, Nagpur) conducted to verify physical operations, press equipment, and storage conditions.",
    evidence: [
      "Physical site walk-through conducted with Plant Supervisor between 10:30 IST and 13:45 IST (illustrative).",
      "Observed nameplates on 1x Heidelberg Speedmaster 4-colour offset press, 1x automatic die-cutter, and 1x folder-gluer line.",
      "Interview notes with Dispatch & QC Coordinator regarding incoming duplex board inspection.",
    ],
    observations: [
      "Premises match the address listed on the supplier's GST registration certificate; active converting work was visible on two shifts.",
      "Raw paperboard reels and sheet stacks were stored on wooden pallets clear of floor moisture; roof showed no visible leakage.",
      "Basic GSM scale and digital micrometre were observed on the floor QC table, though calibration stickers were past their stated annual renewal date.",
    ],
    limitations: [
      "This observation visit records only what was physically visible during an announced 3-hour window on 14 Oct 2026.",
      "It is NOT a statutory fire, electrical, labour-welfare, or environmental audit, and does NOT certify continuous product quality.",
      "Night-shift supervision, undisclosed overflow subcontracting, and chemical ink safety were not assessed.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional observation report. A factory visit does not certify product quality or replace independent accredited inspection.",
    watermark: SAMPLE_WATERMARK,
    sections: [
      {
        heading: "1. On-Site Observation Checklist Summary",
        table: {
          columns: ["Observation Area", "Observed Fact on Site", "Supplier Claim (Unverified)", "Gap / Follow-Up"],
          rows: [
            [
              "Premises & Signage",
              "Permanent industrial shed (~14,000 sq ft) matching GST address",
              "Operates 2nd warehouse 4 km away",
              "2nd warehouse not visited",
            ],
            [
              "Printing & Converting Line",
              "4-colour offset press & automatic die-cutter running live jobs",
              "Monthly capacity 280,000 cartons",
              "Full-month shift logs not audited",
            ],
            [
              "Floor QC Instruments",
              "GSM scale & micrometre present",
              "Bursting tester sent for service",
              "Calibration expired; no live BF test seen",
            ],
          ],
        },
      },
      {
        heading: "2. Explicit Verification Label",
        entries: [
          { label: "Status", value: "Factory Visited" },
          { label: "Date Checked", value: "14 Oct 2026 (Illustrative)" },
          {
            label: "Outstanding Information",
            value: "Instrument recalibration proof and accredited lab BF/ECT test report.",
          },
        ],
      },
    ],
  },
  {
    id: "production-progress-report",
    docId: "ISD-SMP-PPR-006",
    title: "Production Progress Report",
    date: "04 Nov 2026 (Illustrative)",
    version: "v1.3 (Illustrative Sample)",
    preparedBy: "Independent India Sourcing Desk — Nagpur",
    scope:
      "Post-PO milestone tracking for Buyer Purchase Order #PO-ILLUS-2026-09 (5,000 Custom 3-Ply E-Flute Mono Cartons) placed directly between Buyer and Fictional Manufacturer 'Supplier A'.",
    evidence: [
      "Supplier-submitted timestamped photos of incoming 300 GSM Duplex sheet stacks and mounted printing plates (illustrative).",
      "Written schedule confirmation email from Production Planner dated 03 Nov 2026.",
      "Specification Change Log recording buyer-approved barcode repositioning on side panel.",
    ],
    observations: [
      "Milestone 1 (Raw Board Procurement) and Milestone 2 (Plate & Die Tooling Setup) completed on schedule.",
      "Offset print run completed for 5,200 gross sheets; cartons are currently queued for E-flute lamination and die-cutting.",
      "2-day schedule buffer flagged due to Diwali regional transporter cut-off; revised dispatch readiness estimated at 09 Nov 2026.",
    ],
    limitations: [
      "Progress updates rely on scheduled desk follow-ups and supplier-submitted photo/video evidence unless an optional mid-production site visit is scoped.",
      "The agency does not supervise factory workers, assume legal production liability, or guarantee carrier transit timelines.",
      "Final lot acceptance depends on buyer-approved pre-shipment AQL inspection (if appointed) and buyer receipt verification.",
    ],
    disclaimer:
      "ILLUSTRATIVE SAMPLE ONLY — Fictional post-order tracking log. Manufacturer retains full contractual responsibility for manufacturing quality and timely dispatch.",
    watermark: SAMPLE_WATERMARK,
    sections: [
      {
        heading: "1. Production Milestone Tracker",
        table: {
          columns: ["Milestone", "Target Date", "Actual / Est. Date", "Status", "Evidence Logged"],
          rows: [
            ["1. Raw Board & Kraft Arrival", "26 Oct 2026", "26 Oct 2026", "Completed", "Mill batch challan photo"],
            ["2. Offset Plates & Die-Cut Tooling", "29 Oct 2026", "29 Oct 2026", "Completed", "Plate proof image + sign-off"],
            ["3. Offset Printing & Varnish", "01 Nov 2026", "02 Nov 2026", "Completed (+1d)", "Press sheet timestamped photo"],
            ["4. Flute Lamination & Pasting", "05 Nov 2026", "06 Nov 2026 (Est.)", "In Progress", "Scheduled follow-up 06 Nov"],
            ["5. Final Packing & Pre-Shipment Check", "07 Nov 2026", "09 Nov 2026 (Est.)", "Pending (+2d)", "Awaiting buyer AQL booking confirmation"],
          ],
        },
      },
      {
        heading: "2. Specification Change Log",
        bullets: [
          "CR-01 (28 Oct 2026): Buyer requested 4 mm shift of EAN-13 barcode away from bottom crease fold; acknowledged in writing by Supplier A at zero additional plate cost.",
        ],
      },
    ],
  },
];
