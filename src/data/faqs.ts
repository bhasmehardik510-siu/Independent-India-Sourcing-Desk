export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category:
    | "Audience & Scope"
    | "Commercial & Fees"
    | "Verification & Quality"
    | "Operations & Legal";
  featuredOnHome?: boolean;
}

export const faqItems: FaqItem[] = [
  {
    id: "indian-and-international-buyers",
    question: "Do you work with Indian buyers as well as international buyers?",
    answer:
      "Yes. Both buyer tracks are active. We support Indian businesses sourcing domestically in INR—including regional brands, D2C companies, and commercial buyers—and international buyers sourcing from Indian manufacturers across export-ready clusters. Enquiry workflows and quotation assumptions are kept distinct for each track.",
    category: "Audience & Scope",
    featuredOnHome: true,
  },
  {
    id: "not-manufacturer-or-reseller",
    question: "Are you a manufacturer, trader, or reseller?",
    answer:
      "No. We are an independent buyer-side sourcing and procurement representation agency based in Nagpur, Maharashtra. We do not manufacture goods, hold inventory, re-invoice products with hidden mark-ups, or act as a merchant exporter.",
    category: "Audience & Scope",
    featuredOnHome: true,
  },
  {
    id: "no-hidden-commissions",
    question: "Do you accept commissions or referral fees from suppliers?",
    answer:
      "No. The agency is paid by its appointed client for agreed professional services. We do not accept undisclosed supplier commissions, rebates, kickbacks, or referral payments. Representing one principal per transaction avoids conflicted shortlists.",
    category: "Commercial & Fees",
    featuredOnHome: true,
  },
  {
    id: "how-fees-are-quoted",
    question: "How do you price your services, and why are fixed prices not listed?",
    answer:
      "Each engagement is scoped and quoted according to the product, requirement, destination and verification work involved. A straightforward domestic corrugated-carton discovery engagement involves very different effort from multi-supplier qualification, sample coordination, and external lab coordination for an export food-ingredient buyer.",
    category: "Commercial & Fees",
    featuredOnHome: true,
  },
  {
    id: "who-pays-manufacturer",
    question: "Who signs the purchase order and pays the manufacturer?",
    answer:
      "The buyer signs the purchase agreement directly with the chosen manufacturer and pays the manufacturer directly for the goods. Agency service fees are billed separately to the buyer under a clear engagement scope. We do not collect product funds on behalf of factories.",
    category: "Commercial & Fees",
    featuredOnHome: true,
  },
  {
    id: "what-verified-means",
    question: "What does supplier verification actually cover—do you give a single 'Verified' badge?",
    answer:
      "Never. A single badge hides critical gaps. We use seven distinct statuses—Not Checked, Business Identity Checked, Factory Visited, Documents Reviewed, Manufacturing Capability Assessed, Sample Evaluated, and Independent Testing Completed—each accompanied by Date Checked, Evidence/Source, Scope, and Outstanding Information / Not Assessed. A GST check never proves factory capability.",
    category: "Verification & Quality",
    featuredOnHome: true,
  },
  {
    id: "factory-visit-limits",
    question: "What can a factory visit prove, and what are its limits?",
    answer:
      "A factory visit documents factual on-site observations on a specific date: physical premises, machinery presence, apparent production activity, housekeeping, and management interviews. It does not certify ongoing mass-production quality, structural safety, or statutory compliance—and we clearly state what could not be observed.",
    category: "Verification & Quality",
  },
  {
    id: "laboratory-testing-and-certifications",
    question: "Do you run your own testing laboratory or issue product certifications?",
    answer:
      "No. The agency does not own or operate an accredited laboratory and does not issue product, food-safety, or regulatory certifications. When technical inspection or chemical/microbiological/material testing is required, we coordinate external accredited third-party inspection agencies or NABL/ISO-17025 laboratories at pre-approved buyer cost.",
    category: "Verification & Quality",
  },
  {
    id: "sample-handling-and-couriers",
    question: "How are product samples, tooling fees, and courier costs handled?",
    answer:
      "We coordinate sample specifications, version numbering, dispatch tracking, and buyer feedback logs. Actual supplier sample fees, custom printing plates/dies, and domestic or international courier charges are borne by the buyer as pre-approved third-party expenses.",
    category: "Operations & Legal",
  },
  {
    id: "timelines-and-two-day-commitment",
    question: "How long does sourcing take, and what does the two-working-day promise mean?",
    answer:
      "We aim to acknowledge sourcing enquiries within two working days. That commitment covers initial acknowledgement and feasibility follow-up—not completed supplier discovery. Actual discovery, RFQ normalization, and sample timelines depend on product complexity, customization, and supplier responsiveness, and are estimated per scope.",
    category: "Operations & Legal",
  },
  {
    id: "if-no-suitable-supplier-found",
    question: "What happens if no suitable supplier is found during discovery?",
    answer:
      "If feasibility screening or structured discovery shows that no Indian manufacturer meets your technical specification, MOQ, or target commercial boundary, we report the documented market findings and outreach log honestly rather than forcing weak matches. Any unused downstream stage fees are handled under the Stop-Work policy.",
    category: "Commercial & Fees",
  },
  {
    id: "stop-work-and-refund-policy",
    question: "Do you offer unconditional full refunds if a project is paused or cancelled?",
    answer:
      "No. We do not promise unconditional full refunds once substantive work has begun. Under our provisional Refund & Stop-Work Policy, completed milestone work and pre-approved third-party expenses already incurred are non-refundable, while uncommenced stages or unearned retainers are reconciled transparently in writing. (Provisional copy—subject to legal review.)",
    category: "Commercial & Fees",
  },
  {
    id: "confidentiality-and-drawings",
    question: "How do you protect our product drawings, specifications, and pricing?",
    answer:
      "We do not operate a public file dropzone on the website. Initial enquiries capture structured text descriptions only; sensitive CAD files, formulations, or artwork are shared only after brief acknowledgement through controlled channels and, where agreed, under mutual confidentiality/NDA terms before supplier distribution.",
    category: "Operations & Legal",
  },
  {
    id: "not-importer-exporter-customs-broker",
    question: "Do you handle customs clearance, freight forwarding, or act as Exporter/Importer of Record?",
    answer:
      "No. We are a buyer-side sourcing and procurement agency—not an Importer of Record, Exporter of Record, customs broker, or freight forwarder. For international buyers, we normalize supplier quotation terms (such as EXW, FOB, or CIF) so you can compare offers clearly, while actual shipping and customs clearance are handled by licensed logistics and customs specialists.",
    category: "Operations & Legal",
  },
  {
    id: "early-stage-founder-disclosure",
    question: "Why do you openly state that the agency is founder-led and early-stage?",
    answer:
      "B2B procurement depends on trust, and trust breaks down when agencies invent branch offices, inflated supplier counts, or fictional case studies. Our desk operates from Nagpur, Maharashtra, led by a second-year university founder building disciplined, documentation-first sourcing workflows and engaging external accredited specialists whenever technical inspection or testing is required.",
    category: "Audience & Scope",
  },
  {
    id: "categories-outside-active-focus",
    question: "Can we submit a brief for a product outside Printing & Packaging or Food & Agriculture?",
    answer:
      "Yes, as an exploratory enquiry. Printing & Packaging and Food & Agriculture are our two co-active launch categories; seven additional industrial sectors are marked as planned future coverage. Exploratory out-of-category briefs go through strict feasibility screening first, and we will decline rather than overpromise where we lack qualified verification capability.",
    category: "Audience & Scope",
  },
];
