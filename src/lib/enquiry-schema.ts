import { z } from "zod";
import { getActiveIndustries } from "@/config/industries";

export const EXPLORATORY_CATEGORY_OPTION =
  "Other / Exploratory Requirement (Subject to Feasibility Screening)" as const;

const activeIndustryNames = getActiveIndustries().map((industry) => industry.name);
const categoryOptions = [...activeIndustryNames, EXPLORATORY_CATEGORY_OPTION];

export const PRODUCT_CATEGORY_OPTIONS: readonly [string, ...string[]] = [
  categoryOptions[0],
  ...categoryOptions.slice(1),
];

export const DELIVERY_TERM_OPTIONS = [
  "EXW (Ex Works)",
  "FOB (Free On Board)",
  "CIF (Cost, Insurance & Freight)",
  "CFR (Cost & Freight)",
  "FCA (Free Carrier)",
  "Not yet decided / Need guidance",
] as const;

export const ASSISTANCE_TYPE_OPTIONS = [
  "Supplier Discovery & Screening",
  "Supplier Qualification & Assessment",
  "RFQ & Quotation Comparison",
  "Sample Coordination",
  "Factory Visit / Independent Inspection Coordination",
  "End-to-End Sourcing Support",
] as const;

const requiredText = (label: string, min = 2, max = 200) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, { error: `${label} must be at least ${min} characters.` })
    .max(max, { error: `${label} must be at most ${max} characters.` });

const sharedEnquiryFields = {
  fullName: requiredText("Full name", 2, 120),
  companyName: requiredText("Company name", 2, 160),
  productCategory: z.enum(PRODUCT_CATEGORY_OPTIONS, {
    error: "Please select a valid product category.",
  }),
  assistanceType: z.enum(ASSISTANCE_TYPE_OPTIONS, {
    error: "Please select the type of assistance required.",
  }),
  additionalNotes: z
    .string()
    .trim()
    .max(3000, { error: "Additional notes must be at most 3000 characters." })
    .optional(),
  consent: z.literal(true, {
    error:
      "Please confirm that you understand the agency acts as an independent buyer-side sourcing desk.",
  }),
  companyWebsite: z.string().optional(),
  formLoadedAt: z.number().finite().optional(),
};

export const nationalEnquirySchema = z.object({
  track: z.literal("national"),
  ...sharedEnquiryFields,
  workEmail: z
    .string({ error: "Work email is required." })
    .trim()
    .email({ error: "Please enter a valid work email address." })
    .max(160, { error: "Work email is too long." }),
  phone: requiredText("Phone number", 7, 30),
  cityState: requiredText("City & State", 2, 120),
  specifications: requiredText("Product specifications", 5, 4000),
  estimatedQuantity: requiredText("Estimated order quantity", 1, 200),
  deliveryLocation: requiredText("Delivery location", 2, 200),
  timeline: requiredText("Target timeline", 2, 200),
});

export const internationalEnquirySchema = z.object({
  track: z.literal("international"),
  ...sharedEnquiryFields,
  businessEmail: z
    .string({ error: "Business email is required." })
    .trim()
    .email({ error: "Please enter a valid business email address." })
    .max(160, { error: "Business email is too long." }),
  country: requiredText("Country", 2, 120),
  phoneOptional: z
    .string()
    .trim()
    .max(30, { error: "Phone number must be at most 30 characters." })
    .optional(),
  technicalSpecs: requiredText("Technical specifications", 5, 4000),
  requiredQuantity: requiredText("Required quantity", 1, 200),
  destinationCountry: requiredText("Destination country", 2, 120),
  deliveryTerms: z
    .union([z.enum(DELIVERY_TERM_OPTIONS), z.literal("")])
    .optional(),
  targetTimeline: requiredText("Target timeline", 2, 200),
});

export const enquiryPayloadSchema = z.discriminatedUnion("track", [
  nationalEnquirySchema,
  internationalEnquirySchema,
]);

export type NationalEnquiryPayload = z.infer<typeof nationalEnquirySchema>;
export type InternationalEnquiryPayload = z.infer<typeof internationalEnquirySchema>;
export type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>;
