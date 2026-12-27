export type IndustryStatus = "active" | "planned";

export interface IndustryCategory {
  id: string;
  name: string;
  status: IndustryStatus;
  summary: string;
  image?: {
    src: string;
    alt: string;
  };
  scope: string[];
  typicalProducts: string[];
  verificationConsiderations: string[];
  notes?: string;
}

export const industryCategories: IndustryCategory[] = [
  {
    id: "printing-packaging",
    name: "Printing & Packaging",
    status: "active",
    image: {
      src: "/images/printing-packaging.jpg",
      alt: "Precision offset printing rollers next to a pallet of stacked die-cut corrugated cartons inside an Indian packaging plant",
    },
    summary:
      "Co-active initial focus category covering commercial paperboard, corrugated, flexible, and label converting manufacturers across Indian industrial clusters.",
    scope: [
      "Identify domestic converters and print-packaging manufacturers matching board grade, print process, and run-volume requirements.",
      "Normalize commercial quotations across unit cost, cylinder/die tooling, GSM/flute specifications, and wastage tolerances.",
      "Coordinate physical pre-production samples, print proofs, and structural mockups prior to bulk commitment.",
    ],
    typicalProducts: [
      "Corrugated shipping cartons (3-ply, 5-ply, 7-ply) and die-cut mailer boxes",
      "Folding mono-cartons (FBB, duplex, kraft) and rigid presentation boxes",
      "Flexible laminated pouches, roll stock, and barrier films",
      "Pressure-sensitive product labels, tags, and adhesive stickers",
      "Kraft paper bags, protective inserts, and paperboard sleeves",
    ],
    verificationConsiderations: [
      "Confirm whether the entity operates actual printing/converting presses or subcontracts finishing to job-workers.",
      "Check board GSM, Bursting Factor (BF), Edge Crush Test (ECT), and ink/coating specifications against buyer tolerances.",
      "For food-contact packaging, request supplier substrate declarations and arrange external accredited laboratory migration testing where required.",
      "Verify cylinder, plate, or die-cut tooling ownership terms in writing before issuing purchase orders.",
    ],
  },
  {
    id: "food-agriculture",
    name: "Food & Agriculture",
    status: "active",
    image: {
      src: "/images/food-agriculture.jpg",
      alt: "Stainless steel commodity inspection trays holding turmeric, cumin, rice, and pulses beside food-grade kraft bulk sacks",
    },
    summary:
      "Co-active initial focus category covering bulk agricultural commodities, dehydrated/milled ingredients, and dry packaged food processors subject to strict regulatory boundaries.",
    scope: [
      "Identify Indian processors, millers, and direct agricultural packers suited to buyer grade, moisture, and packaging specs.",
      "Screen business registration and publicly verifiable FSSAI license records without acting as a Food Business Operator (FBO).",
      "Coordinate pre-shipment samples and external accredited laboratory testing (NABL / ISO 17025) when chemical or microbiological checks are required.",
    ],
    typicalProducts: [
      "Whole and ground spices, spice blends, and dehydrated vegetable flakes/powders",
      "Pulses, grains, millets, flours, and specialty rice varieties",
      "Oilseeds, edible seeds, and dry agricultural raw ingredients",
      "Bulk dry snacks, ready-to-cook mixes, and private-label dry food packs",
      "Food-grade agricultural inputs for domestic FMCG or export buyers",
    ],
    verificationConsiderations: [
      "Verify processor vs. pure aggregator/trader status and confirm storage/grading facility conditions during visits.",
      "Cross-check FSSAI registration/license identifiers on public portals; note that regulatory compliance and destination food import clearance remain the buyer's and licensed specialists' responsibility.",
      "Testing for pesticide residues, aflatoxins, heavy metals, moisture, or microbiology must be conducted by independent accredited laboratories—the agency does not operate a lab or certify food safety.",
      "Confirm harvest-season availability, lot traceability, and fumigation/phytosanitary responsibility (handled by licensed external agencies).",
    ],
    notes:
      "The agency is not a Food Business Operator (FBO), exporter of record, phytosanitary authority, or testing laboratory.",
  },
  {
    id: "textiles-apparel",
    name: "Textiles & Apparel",
    status: "planned",
    summary:
      "Planned future category for woven/knitted fabrics, workwear, home textiles, and cut-and-sew garment manufacturing.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "Cotton and blended greige/dyed fabrics",
      "Hospitality linens and home textiles",
      "Uniforms and basic cut-and-sew apparel",
    ],
    verificationConsiderations: [
      "Requires dedicated mill, dye-house, and social-compliance assessment protocols prior to activation.",
    ],
  },
  {
    id: "furniture-hospitality",
    name: "Furniture & Hospitality",
    status: "planned",
    summary:
      "Planned future category for contract wood, metal, and upholstered furniture and hospitality fixtures.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "Solid wood and engineered board contract furniture",
      "Metal-frame commercial seating and tables",
      "Hotel room casegoods and utility fixtures",
    ],
    verificationConsiderations: [
      "Requires kiln-seasoning, joinery durability, and finish-testing partner workflows prior to activation.",
    ],
  },
  {
    id: "industrial-components",
    name: "Industrial Components",
    status: "planned",
    summary:
      "Planned future category for machined metal parts, fasteners, castings, forgings, and rubber/polymer industrial hardware.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "CNC-turned and milled components",
      "Sand/investment castings and sheet-metal brackets",
      "Industrial gaskets, seals, and moulded elastomers",
    ],
    verificationConsiderations: [
      "Requires dimensional metrology, metallurgical lab partnerships, and PPAP/drawing review capability prior to activation.",
    ],
  },
  {
    id: "machinery-engineering",
    name: "Machinery & Engineering",
    status: "planned",
    summary:
      "Planned future category for light industrial equipment, packaging machinery, and process fabrication units.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "Semi-automatic packaging and filling machines",
      "Food processing and milling equipment",
      "Custom fabricated stainless-steel vessels and conveyors",
    ],
    verificationConsiderations: [
      "Requires specialist mechanical/electrical FAT (Factory Acceptance Test) engineering support prior to activation.",
    ],
  },
  {
    id: "electrical-components",
    name: "Electrical Components",
    status: "planned",
    summary:
      "Planned future category for enclosures, wiring harnesses, switchgear sub-assemblies, and electrical hardware.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "Sheet-metal electrical enclosures and junction boxes",
      "Custom cable harnesses and terminal assemblies",
      "Low-voltage mounting hardware and insulators",
    ],
    verificationConsiderations: [
      "Requires accredited safety/BIS/CE compliance laboratory partnerships prior to activation.",
    ],
  },
  {
    id: "consumer-goods",
    name: "Consumer Goods",
    status: "planned",
    summary:
      "Planned future category for household utility goods, personal care packaging/contract items, and lifestyle durables.",
    scope: [
      "Planned expansion; not currently offered as an active focus sector.",
    ],
    typicalProducts: [
      "Moulded housewares and storage items",
      "Stainless-steel kitchenware and utility goods",
      "Natural home and lifestyle merchandise",
    ],
    verificationConsiderations: [
      "Requires product-safety and destination retail compliance workflows prior to activation.",
    ],
  },
  {
    id: "contract-manufacturing",
    name: "Contract Manufacturing",
    status: "planned",
    summary:
      "Planned future category for multi-process custom OEM/ODM manufacturing engagements across specialized Indian clusters.",
    scope: [
      "Planned expansion; exploratory non-core enquiries may still be screened for feasibility on a case-by-case basis.",
    ],
    typicalProducts: [
      "Custom private-label assemblies",
      "Multi-material OEM sub-assemblies",
      "Tooling-backed repeat production runs",
    ],
    verificationConsiderations: [
      "Requires IP/NDA framework alignment and specialist technical audit support prior to activation.",
    ],
  },
];

export function getActiveIndustries(): IndustryCategory[] {
  return industryCategories.filter((category) => category.status === "active");
}

export function getPlannedIndustries(): IndustryCategory[] {
  return industryCategories.filter((category) => category.status === "planned");
}
