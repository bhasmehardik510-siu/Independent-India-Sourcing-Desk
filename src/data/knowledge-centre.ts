export interface KnowledgeSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface KnowledgeSource {
  label: string;
  publisher: string;
  url: string;
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: KnowledgeSection[];
  keyTakeaways: string[];
  disclaimer: string;
  sources: KnowledgeSource[];
}

export const knowledgeCategories: string[] = [
  "Supplier Discovery & Identification",
  "RFQ & Commercial Evaluation",
  "Verification, Audits & Quality",
  "Trade Terms, Risk & Agency Models",
];

const STANDARD_INFORMATIONAL_DISCLAIMER =
  "Informational guide only: this article outlines general B2B procurement concepts and does not constitute legal, tax, GST, customs, food-safety, or regulatory compliance counsel. Statutory rules, GST/HSN rates, FSSAI licensing rules, BIS mandates, and standards editions change over time—verify every legal, tax, and food rule directly against the linked official government/standards sources or with qualified professionals before relying on them in a transaction.";

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    slug: "how-to-find-a-reliable-indian-manufacturer",
    title: "How to Find a Reliable Indian Manufacturer",
    category: "Supplier Discovery & Identification",
    readTime: "6 min read",
    summary:
      "A practical workflow for identifying genuine production units across Indian manufacturing clusters, separating factories from directory resellers, and qualifying capabilities before sharing proprietary specifications.",
    sections: [
      {
        heading: "Start With Manufacturing Clusters, Not Broad Directories",
        paragraphs: [
          "Indian manufacturing is heavily concentrated in specialised industrial clusters and state industrial development estates—such as MIDC zones in Maharashtra, GIDC estates in Gujarat, SIDCO parks in Tamil Nadu, and RIICO areas in Rajasthan. Clustering exists because raw-material mills, tooling workshops, surface-finishing jobbers, and skilled operators sit within the same industrial belt.",
          "Online B2B directories are useful as an initial phonebook, but paid directory placements often favour trading houses and marketing intermediaries over mid-sized factories that rely on repeat industrial accounts. Searching by process capability and industrial cluster—and cross-checking trade association member rolls or export promotion council rosters—produces cleaner starting longlists.",
        ],
      },
      {
        heading: "Separate Production Capability From Catalogue Breadth",
        paragraphs: [
          "A recurring early-stage signal is whether a supplier's claimed product list matches a coherent set of production machinery. A unit claiming to manufacture corrugated boxes, injection-moulded jars, aluminium cans, and woven sacks under one roof is rarely producing all four lines in-house.",
          "When screening candidates, ask process-specific questions rather than generic availability questions. For example, ask which machines handle the core forming or converting step, what maximum sheet/cavity size or batch reactor volume they run, and which finishing steps are performed on-site versus subcontracted locally.",
        ],
        bullets: [
          "Confirm whether the GSTIN taxpayer profile lists manufacturing/factory premises under Principal or Additional Places of Business.",
          "Cross-check company incorporation and registered office records via public Ministry of Corporate Affairs (MCA) master data where the supplier is a company or LLP.",
          "Review Udyam (MSME) classification details if shared, noting that enterprise registration alone does not confirm machine capacity or quality systems.",
        ],
      },
      {
        heading: "Test Technical Discipline Through a Structured Early Enquiry",
        paragraphs: [
          "Reliability shows up early in how a supplier responds to technical clarity. Factories accustomed to repeat B2B supply ask clarifying questions about material grades, tolerances, annual volume cadence, and packaging requirements before quoting.",
          "Suppliers that immediately promise every specification at an unusually low price without confirming substrate availability, die-line constraints, or test standards often adjust specifications downward later or pass the order to an undisclosed subcontractor.",
        ],
      },
    ],
    keyTakeaways: [
      "Target cluster-aligned industrial estates and process-specific associations rather than relying solely on paid directory rankings.",
      "Match a supplier's claimed product range against the actual machinery required to manufacture it.",
      "Treat technical clarifying questions during quoting as a positive indicator of manufacturing discipline.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "GST Common Portal — Search Taxpayer",
        publisher: "Goods and Services Tax Network (GSTN)",
        url: "https://www.gst.gov.in/",
      },
      {
        label: "MCA Master Data & Company Registry Services",
        publisher: "Ministry of Corporate Affairs, Government of India",
        url: "https://www.mca.gov.in/",
      },
      {
        label: "Udyam Registration Portal (MSME)",
        publisher: "Ministry of Micro, Small and Medium Enterprises",
        url: "https://udyamregistration.gov.in/",
      },
    ],
  },
  {
    slug: "manufacturer-vs-trader-vs-merchant-exporter",
    title: "Manufacturer vs Trader vs Merchant Exporter",
    category: "Supplier Discovery & Identification",
    readTime: "6 min read",
    summary:
      "How direct factories, domestic traders, and merchant exporters differ in Indian B2B supply chains—and how buyers can identify which counterparty they are actually dealing with.",
    sections: [
      {
        heading: "Three Distinct Counterparty Roles in Indian Commerce",
        paragraphs: [
          "In domestic Indian procurement and export trade, buyers regularly encounter three entity types that can look identical on a website or quotation letterhead: a direct manufacturer, a domestic trader or stockist, and a merchant exporter.",
          "A direct manufacturer owns or leases production machinery and converts raw materials into finished goods on its own premises. A domestic trader buys finished stock from one or more factories and resells it without manufacturing transformation. A merchant exporter holds an Importer-Exporter Code (IEC) and specialises in export documentation, consolidation, and overseas buyer servicing while sourcing goods from third-party factories.",
        ],
      },
      {
        heading: "Document Clues That Distinguish the Entity Type",
        paragraphs: [
          "No single public document proves manufacturing status on its own, so buyers should read multiple records together. An IEC issued by the Directorate General of Foreign Trade (DGFT) permits cross-border trade, but both manufacturer exporters and merchant exporters hold IECs.",
          "On a public GST taxpayer lookup, inspect the declared nature of business activities, HSN/SAC codes, and whether an industrial-zone factory address appears as the Principal Place of Business or an Additional Place of Business. Commercial office addresses in city-centre trade markets paired with broad multi-category HSN codes typically point toward trading or merchant exporting.",
        ],
        bullets: [
          "Direct Manufacturer: Industrial estate premises, process-specific machinery list, raw-material procurement lead times, and direct factory inspection access.",
          "Domestic Trader / Stockist: Ready-stock availability across multiple brands or unrelated categories, commercial office or godown address, limited ability to modify tooling or formulation.",
          "Merchant Exporter: Strong export paperwork familiarity and multi-SKU consolidation capability, but dependent on upstream factories for production scheduling and quality control.",
        ],
      },
      {
        heading: "When Each Model Works—and Where Undisclosed Intermediaries Create Risk",
        paragraphs: [
          "Working with a disclosed merchant exporter or authorised distributor can be practical when a buyer needs small consolidated quantities across several unrelated product lines that individual factories will not export directly.",
          "Problems arise when an intermediary presents itself as the factory. If quality defects appear mid-run or a buyer needs rapid tooling changes, undisclosed layers slow down root-cause resolution and leave the buyer uncertain where the goods were actually produced.",
        ],
      },
    ],
    keyTakeaways: [
      "Holding an IEC or active GSTIN does not establish that a seller owns or operates manufacturing equipment.",
      "Disclosed merchant exporters can add value for multi-SKU consolidation, whereas undisclosed intermediaries obscure production accountability.",
      "Cross-check industrial premises addresses, HSN codes, and direct plant access before assuming you are contracting with a factory.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "Directorate General of Foreign Trade (DGFT) — IEC & Trade Policy Resources",
        publisher: "Ministry of Commerce and Industry, Government of India",
        url: "https://www.dgft.gov.in/",
      },
      {
        label: "GST Common Portal — Taxpayer Registration & HSN Lookup",
        publisher: "Goods and Services Tax Network (GSTN)",
        url: "https://www.gst.gov.in/",
      },
    ],
  },
  {
    slug: "how-to-write-a-supplier-rfq",
    title: "How to Write a Supplier RFQ",
    category: "RFQ & Commercial Evaluation",
    readTime: "7 min read",
    summary:
      "How to structure a technical Request for Quotation (RFQ) so Indian suppliers quote accurately, comparable commercial terms are captured, and proprietary designs remain protected.",
    sections: [
      {
        heading: "Why Informal Enquiries Produce Unusable Quotations",
        paragraphs: [
          "Sending a one-line message or a reference photo without tolerances, material specifications, or order-quantity bands forces each factory to guess missing parameters. One supplier quotes commercial-grade virgin material while another quotes recycled regrind or thinner wall thickness—making the lowest price look attractive only on paper.",
          "A disciplined RFQ eliminates guesswork upfront so every quotation prices the same physical item under the same commercial assumptions.",
        ],
      },
      {
        heading: "Core Technical and Commercial Fields Every RFQ Needs",
        paragraphs: [
          "Divide your RFQ into a technical specification block and a commercial baseline block. Even if exact manufacturing tolerances require supplier feedback, state your functional constraints and acceptable test standards clearly.",
          "Keep domestic INR enquiries and export USD enquiries separated in their commercial assumptions. Domestic buyers need Ex-Works or delivered pricing with HSN code and applicable GST rate stated separately; international buyers need clear Incoterms basis (such as EXW or FOB named Indian port), export-carton specifications, and currency validity.",
        ],
        bullets: [
          "Product & Material Spec: Dimensions with tolerances, substrate/grade (e.g., alloy grade, paper GSM/BF, polymer resin), colour/finish, and artwork or print colours.",
          "Quantity & Cadence: Trial/initial order quantity, projected annual or quarterly demand, and whether price breaks at higher tiers are requested.",
          "Packaging & Labelling: Unit pack, master carton ply/strength, palletisation requirement (heat-treated/ISPM-15 if export), and barcode/marking specs.",
          "Quality & Testing Scope: Required third-party lab tests, food-contact or regulatory standards, and pre-shipment inspection expectation.",
          "Commercial Baseline: Pricing basis, currency, quote validity window, tooling/die cost line item, and requested payment milestones.",
        ],
      },
      {
        heading: "Stage Sensitive Intellectual Property Behind Qualification",
        paragraphs: [
          "Do not broadcast full native CAD files, proprietary formulations, or unreleased retail packaging artwork to unscreened longlists during initial market discovery.",
          "Start with an anonymised specification summary (dimensions, material class, approximate weight, and target volume) to confirm process capability and rough feasibility. Release detailed drawings and artwork only to shortlisted suppliers after identity screening and, where appropriate, executed confidentiality or NDA terms.",
        ],
      },
    ],
    keyTakeaways: [
      "Standardise material grades, tolerances, packaging, and pricing basis in the RFQ before comparing any supplier numbers.",
      "Separate domestic INR/GST pricing assumptions from export USD/Incoterm assumptions.",
      "Gate proprietary CAD files and formulations behind initial supplier screening and mutual confidentiality.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "ISO 9001 Quality Management Principles (Requirements & Supplier Control)",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/iso-9001-quality-management.html",
      },
      {
        label: "Bureau of Indian Standards (BIS) — Indian Standards Catalogue",
        publisher: "Bureau of Indian Standards",
        url: "https://www.bis.gov.in/",
      },
    ],
  },
  {
    slug: "how-to-compare-supplier-quotations",
    title: "How to Compare Supplier Quotations",
    category: "RFQ & Commercial Evaluation",
    readTime: "6 min read",
    summary:
      "A line-by-line normalisation method for comparing Indian supplier quotes accurately across unit price, GST or Incoterms, tooling fees, payment terms, and hidden spec variances.",
    sections: [
      {
        heading: "Never Compare Raw Headline Unit Prices",
        paragraphs: [
          "Two quotes for the same product rarely arrive in the same format. Supplier A may quote Ex-Works excluding GST and excluding export master cartons, while Supplier B quotes FOB Nhava Sheva including palletisation and amortises custom die charges into the unit rate.",
          "Before ranking suppliers, transfer every quote into a single normalisation matrix that breaks out each cost component on a common denominator—either landed INR at your domestic warehouse or FOB named Indian port in USD.",
        ],
      },
      {
        heading: "Check Specification and Tax/Duty Assumptions Line by Line",
        paragraphs: [
          "Confirm that every supplier quoted the exact same substrate, weight, finish, and packing count. If one quote is significantly lower than peer factories in the same cluster, verify whether the supplier substituted a lower-grade raw material, reduced ply/wall thickness, or omitted a secondary curing or inspection step.",
          "For domestic INR purchases, verify that all suppliers apply the same HSN classification and GST rate separately rather than burying tax inside a lump-sum figure. For export orders, verify whether port-handling, THC, documentation, and fumigated pallet costs are included or billed separately.",
        ],
        bullets: [
          "Unit Ex-Works / Base Price vs. Packing & Palletisation Cost",
          "One-Time Tooling, Mould, Die, or Printing Cylinder Charges (and ownership terms)",
          "GST Rate / HSN Code (Domestic INR) or Origin Port Charges / Incoterm Scope (Export)",
          "Sample Fee, Courier Allocation, and Third-Party Testing Responsibility",
          "Payment Milestones (advance %, balance against inspection or BL) and Quote Validity",
        ],
      },
      {
        heading: "Weigh Commercial Risk Alongside Cost",
        paragraphs: [
          "Payment terms and lead times carry real working-capital and stockout cost. A supplier demanding a high upfront advance without pre-shipment inspection rights exposes the buyer to greater commercial risk than a slightly higher-priced factory willing to link balance payment to documented inspection release.",
          "Always document exclusions and 'Not Stated' fields explicitly in your comparison table so decision-makers see exactly what still needs written confirmation before issuing a Purchase Order.",
        ],
      },
    ],
    keyTakeaways: [
      "Normalise every quotation onto an identical commercial baseline before ranking unit prices.",
      "Investigate outlier low quotes for material-grade substitutions or omitted packaging and testing costs.",
      "Compare tooling charges, payment milestones, and quote validity alongside unit pricing.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "Incoterms Rules Overview",
        publisher: "International Chamber of Commerce (ICC)",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/",
      },
      {
        label: "Central Board of Indirect Taxes and Customs (CBIC) — GST & Customs Portal",
        publisher: "Ministry of Finance, Government of India",
        url: "https://www.cbic.gov.in/",
      },
    ],
  },
  {
    slug: "what-to-check-before-visiting-a-factory",
    title: "What to Check Before Visiting a Factory",
    category: "Verification, Audits & Quality",
    readTime: "5 min read",
    summary:
      "The desk checks, technical pre-qualification questions, and visit preparation steps that keep on-site factory visits focused, productive, and commercially meaningful.",
    sections: [
      {
        heading: "Complete Desk Identity Screening Before Travelling",
        paragraphs: [
          "Industrial zones in India are often spread across distant corridors outside major cities. Conducting basic desk verification before booking travel prevents wasted trips to trading offices or unready sites.",
          "Verify the exact street/plot address you are invited to visit against the supplier's GST taxpayer record (Principal or Additional Place of Business) and, where applicable, MCA registered details or sector licences such as FSSAI for food-related items.",
        ],
      },
      {
        heading: "Collect Machine Lists and Subcontracting Disclosures in Advance",
        paragraphs: [
          "Request the factory's machinery list, approximate monthly capacity, and quality-control instrumentation list before arriving. Ask directly which manufacturing steps take place inside that specific building and which steps—such as anodising, heat treatment, sterilisation, or specialised printing—are sent out to job-workers.",
          "Having these declarations in writing ahead of the visit allows you to verify on-site whether the equipment actually exists on the floor, is powered and maintained, and matches the stated throughput.",
        ],
        bullets: [
          "Confirm the exact site address, nearest industrial landmark, and host contact attending the visit.",
          "Bring physical reference samples, printed technical drawings, and tolerance sheets to discuss directly with production personnel.",
          "Clarify beforehand whether floor photography and nameplate inspection are permitted under site confidentiality rules.",
        ],
      },
      {
        heading: "Prepare a Structured Observation Checklist",
        paragraphs: [
          "Unstructured factory tours easily turn into showroom walkthroughs. Prepare a checklist covering raw-material receiving and storage, in-process inspection stations, calibration records, finished-goods segregation, worker safety basics, and housekeeping.",
          "Record both what was directly observed and any areas or records that were inaccessible or unavailable during the visit so follow-up gaps remain transparent.",
        ],
      },
    ],
    keyTakeaways: [
      "Cross-check the visit plot address against GST and public corporate registries before travelling.",
      "Obtain the supplier's machinery list and outsourcing disclosures beforehand so the visit tests declared facts.",
      "Use a structured observation checklist and note any restricted or unobserved areas explicitly.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "GST Common Portal — Taxpayer Verification",
        publisher: "Goods and Services Tax Network (GSTN)",
        url: "https://www.gst.gov.in/",
      },
      {
        label: "MCA Master Data Services",
        publisher: "Ministry of Corporate Affairs, Government of India",
        url: "https://www.mca.gov.in/",
      },
    ],
  },
  {
    slug: "understanding-supplier-verification",
    title: "Understanding Supplier Verification",
    category: "Verification, Audits & Quality",
    readTime: "7 min read",
    summary:
      "Why reliable procurement separates identity checks, physical site visits, document reviews, capability assessment, sample evaluation, and accredited lab testing instead of collapsing them into a single 'Verified' badge.",
    sections: [
      {
        heading: "Why a Single 'Verified' Badge Creates False Confidence",
        paragraphs: [
          "Many online marketplaces display a generic 'Verified' tick next to a supplier profile. To a buyer, that badge often implies the supplier owns a compliant factory and can reliably ship spec-compliant goods. In practice, the tick may mean nothing more than an automated bank-account penny-drop or GST number syntax check.",
          "Collapsing distinct checks into one label hides critical blind spots. Legal existence is completely different from manufacturing capability, and a clean factory floor visit is completely different from laboratory food-contact or chemical safety compliance.",
        ],
      },
      {
        heading: "Separating Verification Into Clear, Granular Dimensions",
        paragraphs: [
          "Disciplined buyer-side procurement tracks verification across independent dimensions—each stating the exact check performed, date checked, evidence source, assessment scope, and what remains unassessed:",
        ],
        bullets: [
          "Business Identity Checked: Public registry confirmation (GSTIN status, MCA master data, IEC/FSSAI public lookup where relevant) and direct contact reachability.",
          "Factory Visited: Timestamped on-site observation of premises, machinery presence, apparent active lines, and storage conditions.",
          "Documents Reviewed: Inspection of supplier-submitted ISO certificates, asset schedules, or historical test reports for completeness and registry consistency.",
          "Manufacturing Capability Assessed: Evaluation of equipment specs, shift throughput, tooling handling, and in-house vs. outsourced processes against the target SKU.",
          "Sample Evaluated: Physical check of submitted prototypes against buyer visual, dimensional, and packaging criteria.",
          "Independent Testing Completed: Testing or inspection executed directly by an accredited third-party inspection firm or NABL/ISO-17025 laboratory.",
        ],
      },
      {
        heading: "Understanding Public Indian Registries and Their Boundaries",
        paragraphs: [
          "India provides valuable public lookup portals—including the GST portal, MCA company master data, FSSAI's FoSCoS licence check for food businesses, and BIS certification verification. These tools help buyers confirm whether registrations are active and whether declared business scopes align.",
          "However, public registries record administrative filings, not real-time shop-floor quality. Always pair desk registry checks with physical verification and independent testing proportionate to the commercial and safety risk of the product.",
        ],
      },
    ],
    keyTakeaways: [
      "Never treat a GST or corporate registry check as proof of factory ownership or production quality.",
      "Require every verification note to record Date Checked, Evidence Source, Exact Scope, and Outstanding / Not Assessed items.",
      "Use independent NABL/ISO-17025 laboratories or accredited inspectors whenever technical or safety compliance matters.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "GST Common Portal",
        publisher: "Goods and Services Tax Network (GSTN)",
        url: "https://www.gst.gov.in/",
      },
      {
        label: "FSSAI FoSCoS — Food Safety Compliance System",
        publisher: "Food Safety and Standards Authority of India",
        url: "https://foscos.fssai.gov.in/",
      },
      {
        label: "Bureau of Indian Standards (BIS) — Know Your Standards & Licence Verification",
        publisher: "Bureau of Indian Standards",
        url: "https://www.bis.gov.in/",
      },
    ],
  },
  {
    slug: "moq-tooling-and-lead-times-explained",
    title: "MOQ, Tooling and Lead Times Explained",
    category: "RFQ & Commercial Evaluation",
    readTime: "7 min read",
    summary:
      "The operational economics behind Minimum Order Quantities, custom moulds and printing cylinders, tooling ownership clauses, and realistic production lead-time planning in India.",
    sections: [
      {
        heading: "What Drives Minimum Order Quantities (MOQs)",
        paragraphs: [
          "Factories rarely set MOQs arbitrarily. In converting, packaging, plastics, textiles, and metal fabrication, minimum run sizes reflect real physical constraints: raw-material mill minimums (e.g., master paper reels, custom-dyed fabric lots, or alloy billet orders), machine setup wastage during colour or size changeovers, and minimum batch volumes for mixers or extruders.",
          "Understanding which driver sets the MOQ helps buyers negotiate constructively. If the constraint is custom-dyed material, standardising onto a mill-stock colour may lower the trial MOQ significantly without hurting unit economics.",
        ],
      },
      {
        heading: "Tooling, Dies, and Printing Cylinders: Pricing and Ownership",
        paragraphs: [
          "Custom shapes, embossed components, and printed packaging usually require dedicated tooling—such as injection moulds, steel-rule cutting dies, flexo plates, or rotogravure cylinders. Suppliers either quote these as a separate one-time line item or amortise them over an agreed volume commitment.",
          "Always clarify tooling ownership, exclusivity, maintenance responsibility, and storage duration in writing before paying. A buyer paying full cost for a custom mould or cylinder should explicitly document that the tooling belongs to the buyer, may not be used for third-party orders, and will be maintained or returned upon written request.",
        ],
        bullets: [
          "Separate one-time tooling development lead time from recurring production lead time.",
          "Verify cavity count or cylinder circumference assumptions—cheaper tooling with fewer cavities can raise unit run cost later.",
          "Confirm who covers routine wear-and-tear maintenance versus major refurbishment after high cycle counts.",
        ],
      },
      {
        heading: "Breaking Down Realistic Lead Times",
        paragraphs: [
          "Lead-time misunderstandings often stem from suppliers quoting only machine running time rather than total order cycle time. A realistic schedule accounts for advance-payment clearance, raw-material sourcing, tooling fabrication, pre-production sample transit and sign-off, active production slot allocation, post-process curing or QC hold, and inland/port logistics.",
          "In India, buyers should also factor in seasonal bottlenecks—such as monsoon humidity effects on drying/transit, agricultural harvest cycles for agro-commodities, and major regional festival periods when factory labour availability tightens.",
        ],
      },
    ],
    keyTakeaways: [
      "Ask what physical constraint (raw-material mill minimum vs. machine setup waste) drives a quoted MOQ before trying to negotiate it down.",
      "Document custom tooling ownership, exclusivity, and maintenance terms in writing prior to release of tooling funds.",
      "Plan schedules around end-to-end cycle time—including sample sign-off, curing, and seasonal capacity peaks—rather than machine hours alone.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "ISO 9001 Quality Management — Production & Design Control Concepts",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/iso-9001-quality-management.html",
      },
      {
        label: "Indian Ports Association — Port & Maritime Logistics Reference",
        publisher: "Indian Ports Association",
        url: "https://www.ipa.nic.in/",
      },
    ],
  },
  {
    slug: "sample-approval-and-golden-sample-management",
    title: "Sample Approval and Golden-Sample Management",
    category: "Verification, Audits & Quality",
    readTime: "6 min read",
    summary:
      "How to run version-controlled sampling, log design revisions cleanly, and maintain signed duplicate golden samples as the objective benchmark for bulk production.",
    sections: [
      {
        heading: "Distinguish Stock, Pre-Production, and Golden Samples",
        paragraphs: [
          "Not all samples prove the same thing. A stock or library sample shows what a factory produced for an earlier customer using existing tooling; it demonstrates general workmanship, not suitability for your exact specification.",
          "A pre-production (PP) sample is built specifically to your agreed dimensions, substrate, and artwork using production-intent processes. Only after the PP sample passes all dimensional, visual, and functional checks should it be designated and signed as the approved 'golden sample'.",
        ],
      },
      {
        heading: "Control Versions and Change Requests Formally",
        paragraphs: [
          "Sampling frequently spans two or three iterations—adjusting a crease line, surface finish, logo placement, or closure torque. Managing revisions through scattered chat messages leads to factories producing bulk lots from an outdated v1 drawing while the buyer expects v3.",
          "Maintain a simple Sample Approval Register recording the version ID (v1, v2, Golden Sample), dispatch date, measured checks, pass/fail remarks, and numbered Change Requests (CR-01, CR-02) confirmed in writing by both buyer and factory.",
        ],
        bullets: [
          "Label every physical sample with supplier code, date, version number, and material lot note.",
          "Photograph defects and measurement readings against calipers or scales rather than relying on subjective descriptions.",
          "Confirm in writing whether approved revisions affect unit cost, tooling cost, or bulk lead time.",
        ],
      },
      {
        heading: "Seal Duplicate Golden Samples Before Bulk Run Starts",
        paragraphs: [
          "Once final sign-off is granted, prepare at least two identical golden samples signed and dated by the supplier and buyer representative. One sealed unit remains with the buyer (or buyer's inspection representative), and one sealed unit sits at the factory's production QC station.",
          "During pre-shipment inspection, the inspector compares randomly pulled bulk cartons directly against the sealed golden sample—eliminating subjective disputes over shade, texture, or finish.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat stock samples as workmanship references only; require a production-intent pre-production sample before bulk commitment.",
      "Log every sample iteration and change request with formal version numbers and written factory acknowledgement.",
      "Keep signed duplicate golden samples—one at the factory QC desk and one with the buyer—as the physical bulk-inspection baseline.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "ISO 9001 Quality Management (Control of Production & Nonconforming Outputs)",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/iso-9001-quality-management.html",
      },
      {
        label: "ISO Standards Catalogue — ISO 2859 Series (Sampling Procedures for Inspection by Attributes)",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/standards.html",
      },
    ],
  },
  {
    slug: "what-a-factory-audit-can-and-cannot-prove",
    title: "What a Factory Audit Can and Cannot Prove",
    category: "Verification, Audits & Quality",
    readTime: "6 min read",
    summary:
      "Understanding the factual boundaries of on-site factory visits and capability audits—so buyers know what an audit establishes on visit day and what still requires ongoing control.",
    sections: [
      {
        heading: "What an On-Site Factory Visit Reliably Establishes",
        paragraphs: [
          "A structured on-site visit provides high-value physical evidence that desk checks cannot replicate. On the specific visit date, an observer can verify that the manufacturing address exists, inspect installed machinery and production lines, check whether raw materials and finished goods are stored cleanly and segregated, and interview production supervisors directly.",
          "It also reveals operational habits—whether measuring instruments appear calibrated and used on the floor, how reject bins are segregated, and whether work-in-progress lots carry traceable batch cards.",
        ],
      },
      {
        heading: "What a Single Visit or Audit Cannot Guarantee",
        paragraphs: [
          "Even a thorough scheduled audit is a point-in-time snapshot, not a continuous warranty. Factories naturally present their cleanest floor conditions during announced visits. A visit cannot prove that the factory follows the exact same housekeeping or QC checkpoints on unannounced night shifts or during peak seasonal pressure.",
          "Similarly, visual site observations cannot certify chemical composition, microbiological purity, food-contact migration safety, structural load ratings, or statutory labour and environmental compliance unless tested or audited by properly accredited specialists under defined standards.",
        ],
        bullets: [
          "Does not prove absence of undisclosed subcontracting on future peak-season orders.",
          "Does not substitute for NABL / ISO-17025 laboratory testing of physical, chemical, or food-safety parameters.",
          "Does not confirm corporate financial solvency or future raw-material price stability.",
        ],
      },
      {
        heading: "Distinguish Buyer Observation Visits From Accredited Certification Audits",
        paragraphs: [
          "A buyer-side sourcing agency visit is a factual commercial and technical observation exercise—not a formal ISO certification audit or regulatory inspection. Keeping that boundary clear protects buyers from mistaking visit notes for legal compliance.",
          "Where formal quality-system certification, social compliance, or regulatory testing is required, engage accredited third-party certification bodies or NABL-accredited laboratories and verify their issued certificates directly.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat a factory audit as a dated snapshot of physical premises, machinery, and visible process discipline—not a blanket guarantee.",
      "Do not rely on visual floor checks to validate chemical, structural, or food-contact compliance; use accredited laboratory testing.",
      "Require explicit reporting of any areas, records, or active lines that could not be observed during the visit.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
        publisher: "Quality Council of India / NABL",
        url: "https://nabl-india.org/",
      },
      {
        label: "ISO 19011 — Guidelines for Auditing Management Systems (verify latest edition on iso.org)",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/standard/70017.html",
      },
    ],
  },
  {
    slug: "common-risks-when-sourcing-from-india",
    title: "Common Risks When Sourcing from India",
    category: "Trade Terms, Risk & Agency Models",
    readTime: "7 min read",
    summary:
      "Recurring operational and commercial pitfalls in domestic and export Indian procurement—from undisclosed subcontracting and packaging failures to specification drift—and how structured controls reduce them.",
    sections: [
      {
        heading: "Undisclosed Subcontracting and Specification Drift",
        paragraphs: [
          "When a factory accepts an order beyond its comfortable capacity or hits a machine breakdown, there is a temptation to farm out part of the job to a neighbouring workshop without informing the buyer. Without clear PO restrictions and in-process checks, the buyer may receive mixed-origin lots with uneven quality.",
          "A related risk is gradual specification drift between the approved sample and bulk production—such as substituting slightly lower-GSM board, skipping a protective varnish coat, or relaxing dimensional checks to speed up output.",
        ],
      },
      {
        heading: "Packaging and Transit Moisture Vulnerability",
        paragraphs: [
          "Inadequate transit packaging is one of the most preventable causes of damaged deliveries in Indian sourcing. Domestic long-haul trucking and monsoon humidity can crush weak cartons or introduce moisture damage before goods even reach an export port.",
          "For ocean freight, buyers must specify export-grade carton ply, bursting strength, inner poly-liners or desiccant protection where appropriate, and heat-treated ISPM-15 compliant wooden pallets rather than assuming domestic packing standards will survive container transit.",
        ],
        bullets: [
          "Specify exact carton strength, palletisation, and moisture-barrier expectations in the RFQ and Purchase Order.",
          "Build an explicit pre-shipment inspection gate against the signed golden sample before releasing balance payments.",
          "Account for regional festival calendars and monsoon logistics disruptions in delivery schedules.",
        ],
      },
      {
        heading: "Informal Agreements and Unchecked Payment Milestones",
        paragraphs: [
          "Relying on WhatsApp confirmations or brief proforma invoices without detailed specification schedules, tolerance bands, and inspection-linked payment terms leaves buyers with weak commercial recourse if a shipment arrives off-spec.",
          "Keeping contracts direct between buyer and manufacturer, anchoring technical attachments to the PO, and tying final payment release to documented pre-shipment inspection significantly reduces dispute exposure.",
        ],
      },
    ],
    keyTakeaways: [
      "Prohibit undisclosed subcontracting in writing and monitor bulk runs against a signed golden sample.",
      "Specify transit and moisture-resistant packaging explicitly—especially for monsoon season and ocean freight.",
      "Tie balance payments to documented pre-shipment inspection rather than unconditional advance release.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "DGFT — Foreign Trade Policy & Export Documentation Guidance",
        publisher: "Directorate General of Foreign Trade, Government of India",
        url: "https://www.dgft.gov.in/",
      },
      {
        label: "Bureau of Indian Standards (BIS) — Packaging & Material Standards",
        publisher: "Bureau of Indian Standards",
        url: "https://www.bis.gov.in/",
      },
    ],
  },
  {
    slug: "understanding-incoterms",
    title: "Understanding Incoterms",
    category: "Trade Terms, Risk & Agency Models",
    readTime: "7 min read",
    summary:
      "A clear buyer guide to ICC Incoterms 2020: separating cost transfer from risk transfer, choosing between multimodal and sea-freight rules, and avoiding common Indian export misconceptions.",
    sections: [
      {
        heading: "Cost Transfer vs. Risk Transfer: The Core Distinction",
        paragraphs: [
          "Incoterms (International Commercial Terms), published by the International Chamber of Commerce (ICC) with the current edition being Incoterms 2020, are standardised three-letter trade rules defining which party arranges carriage, handles export/import customs clearance, and bears the risk of loss or damage at each point in transit.",
          "The most common misconception among buyers is assuming that because the seller pays freight to the destination port (as in CFR or CIF), the seller also bears transit risk until arrival. Under CFR and CIF, risk actually passes from seller to buyer once the goods are placed on board the vessel at the Indian port of loading—even though the seller pays main ocean freight.",
        ],
      },
      {
        heading: "The 11 Incoterms 2020 Rules Grouped by Transport Mode",
        paragraphs: [
          "ICC divides the 11 rules into two groups: seven rules for any mode or modes of transport (including multimodal container shipments), and four rules strictly for sea and inland waterway transport where cargo is loaded onto a vessel rather than handed to a container terminal beforehand.",
        ],
        bullets: [
          "Any Mode of Transport: EXW (Ex Works), FCA (Free Carrier), CPT (Carriage Paid To), CIP (Carriage and Insurance Paid To), DAP (Delivered at Place), DPU (Delivered at Place Unloaded), and DDP (Delivered Duty Paid).",
          "Sea & Inland Waterway Only: FAS (Free Alongside Ship), FOB (Free On Board), CFR (Cost and Freight), and CIF (Cost, Insurance and Freight).",
          "Containerised Export Note: ICC guidance notes that for containerised goods handed over at an inland terminal or ICD before vessel loading, FCA often reflects the true operational handover point better than FOB.",
        ],
      },
      {
        heading: "Practical Traps in Indian Export and Domestic Trade",
        paragraphs: [
          "Under EXW, the foreign buyer is technically responsible for export customs clearance in India—which overseas buyers rarely have local registration to execute directly, making FCA (named premises or terminal) or FOB far more practical when the Indian seller handles export clearance.",
          "Conversely, demanding DDP from an Indian manufacturer unfamiliar with the destination country's import VAT/GST and importer-of-record rules frequently leads to customs holds or unexpected surcharges. Remember also what Incoterms never cover: transfer of ownership/title, payment terms, product liability, or governing law. For purely domestic Indian trade inside India, buyers typically use domestic commercial terms (Ex-Works factory, FOR, or Door-Delivery with GST) rather than export Incoterms.",
        ],
      },
    ],
    keyTakeaways: [
      "Always separate the point where freight cost transfers from the point where transit risk transfers (especially under CFR/CIF).",
      "Prefer FCA or FOB over EXW for international purchases from India so the seller handles Indian export customs clearance.",
      "Incoterms govern delivery, risk, and customs allocation—not ownership transfer, payment milestones, or domestic GST rules.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "Incoterms 2020 — Official ICC Rules & Overview",
        publisher: "International Chamber of Commerce (ICC)",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
      {
        label: "DGFT — Export Procedures & Trade Facilitation Resources",
        publisher: "Directorate General of Foreign Trade, Government of India",
        url: "https://www.dgft.gov.in/",
      },
    ],
  },
  {
    slug: "how-independent-sourcing-agencies-charge",
    title: "How Independent Sourcing Agencies Charge",
    category: "Trade Terms, Risk & Agency Models",
    readTime: "6 min read",
    summary:
      "How transparent buyer-side fee models work, why undisclosed supplier commissions create conflicts of interest, and how direct factory payments and pass-through expenses are structured.",
    sections: [
      {
        heading: "Common Fee Structures for Buyer-Side Procurement Support",
        paragraphs: [
          "Independent sourcing agencies—those acting solely as the buyer's procurement representative rather than taking title as a reseller—typically price engagements through one of three structures: scoped stage-based fixed fees, monthly retainers for ongoing multi-SKU support, or transparent order-management percentages where the buyer sees the original factory invoice.",
          "Fixed prices are rarely meaningful on a public menu because effort varies sharply by requirement. Screening domestic corrugated carton suppliers for one SKU requires vastly different work than qualifying food-grade export factories, coordinating multi-round prototypes, and managing accredited lab testing.",
        ],
      },
      {
        heading: "The Conflict-of-Interest Risk of Supplier Commissions",
        paragraphs: [
          "Some intermediaries advertise 'zero buyer fees' while collecting undisclosed commissions or rebates from factories, or by marking up the manufacturer's ex-factory quotation behind a trading invoice. When an agent is paid by the factory—or earns more when the product price rises—their incentive shifts toward steering buyers to high-commission suppliers rather than the best technical fit.",
          "A clean buyer-side agency represents only the buyer on a transaction, refuses undisclosed supplier commissions or kickbacks, and bills its advisory fees transparently to the client under an agreed scope.",
        ],
        bullets: [
          "Buyer-Side Fee Clarity: Advisory fees are agreed upfront in writing per project stage or milestone.",
          "Direct Factory Contracting: The buyer signs the Purchase Order directly with the chosen manufacturer and pays the manufacturer directly for goods.",
          "Pass-Through Expenses at Actuals: Sample fees, custom dies/tooling, couriers, accredited lab tests, and pre-approved travel are borne by the buyer with documented receipts rather than hidden inside product mark-ups.",
        ],
      },
      {
        heading: "What to Confirm Before Engaging Any Sourcing Partner",
        paragraphs: [
          "Before signing an engagement letter, ask four plain questions: Do you accept any commission or referral fee from shortlisted factories? Will I receive original supplier quotes and contract directly with the manufacturer? What happens to unused downstream fees if no qualified supplier passes screening? And how are third-party testing or inspection costs approved?",
          "Clear written answers to those four questions establish commercial alignment before discovery begins.",
        ],
      },
    ],
    keyTakeaways: [
      "Understand who pays the intermediary—'free' sourcing agents typically recover fees through supplier commissions or hidden invoice mark-ups.",
      "Keep factory Purchase Orders and product payments direct between buyer and manufacturer to preserve price and contractual transparency.",
      "Pre-approve third-party expenses (samples, couriers, lab tests, travel) separately from professional advisory fees.",
    ],
    disclaimer: STANDARD_INFORMATIONAL_DISCLAIMER,
    sources: [
      {
        label: "ISO 20400 — Sustainable Procurement Guidance (Fair Operating Practices & Governance)",
        publisher: "International Organization for Standardization (ISO)",
        url: "https://www.iso.org/standard/63026.html",
      },
      {
        label: "Ministry of Corporate Affairs — Corporate Governance & Transparency Resources",
        publisher: "Ministry of Corporate Affairs, Government of India",
        url: "https://www.mca.gov.in/",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return knowledgeArticles.find((article) => article.slug === slug);
}
