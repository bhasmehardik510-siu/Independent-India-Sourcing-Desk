export interface NavLink {
  label: string;
  href: string;
  description?: string;
  group: "primary" | "resources";
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface SiteConfig {
  brandName: string;
  legalName: string;
  registrationNotice: string;
  contactEmailDisplay: string;
  phoneDisplay: string;
  location: string;
  features: {
    track02Enabled: boolean;
  };
  responseCommitment: string;
  pricingStatement: string;
  noHiddenCommissionStatement: string;
  provisionalLegalNotice: string;
  agencyRoleBoundary: string;
  navLinks: NavLink[];
  footerLinks: FooterLinkGroup[];
}

function readPublicEnv(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export const siteConfig: SiteConfig = {
  brandName: readPublicEnv(
    process.env.NEXT_PUBLIC_BRAND_NAME,
    "Independent India Sourcing Desk"
  ),
  legalName: readPublicEnv(
    process.env.NEXT_PUBLIC_LEGAL_NAME,
    "Sole proprietorship operating from Nagpur, Maharashtra (registration details to be published once finalized)"
  ),
  registrationNotice: readPublicEnv(
    process.env.NEXT_PUBLIC_REGISTRATION_INFO,
    "Operating as a sole proprietorship; trade and tax identifiers will be added here once issued"
  ),
  contactEmailDisplay: readPublicEnv(
    process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    "Enquiries handled via the Sourcing Brief form"
  ),
  phoneDisplay: readPublicEnv(
    process.env.NEXT_PUBLIC_CONTACT_PHONE,
    "Shared upon brief acknowledgement"
  ),
  location: "Nagpur, Maharashtra, India",
  features: {
    track02Enabled: false,
  },
  responseCommitment:
    "We aim to acknowledge sourcing enquiries within two working days.",
  pricingStatement:
    "Each engagement is scoped and quoted according to the product, requirement, destination and verification work involved.",
  noHiddenCommissionStatement:
    "The agency is paid by its appointed client for agreed professional services. We do not accept undisclosed supplier commissions, rebates or referral payments.",
  provisionalLegalNotice:
    "Provisional Website Copy — Subject to professional legal review prior to commercial execution.",
  agencyRoleBoundary:
    "Buyer-side sourcing and procurement representation agency. We are not a manufacturer, reseller, importer of record, exporter, customs broker, food business operator, accredited testing laboratory, or product certifier.",
  navLinks: [
    {
      label: "Indian Buyers",
      href: "/indian-buyers",
      description: "National sourcing & INR procurement support",
      group: "primary",
    },
    {
      label: "International Buyers",
      href: "/international-buyers",
      description: "Cross-border sourcing from Indian manufacturers",
      group: "primary",
    },
    {
      label: "Services",
      href: "/services",
      description: "10 modular buyer-side procurement services",
      group: "primary",
    },
    {
      label: "How We Work",
      href: "/how-we-work",
      description: "10-stage workflow and 4-party responsibility matrix",
      group: "primary",
    },
    {
      label: "Supplier Verification",
      href: "/supplier-verification",
      description: "7-status verification framework and non-conflation rules",
      group: "primary",
    },
    {
      label: "Sample Reports",
      href: "/sample-reports",
      description: "6 illustrative deliverables plus PDF/CSV downloads",
      group: "resources",
    },
    {
      label: "Knowledge Centre",
      href: "/knowledge-centre",
      description: "12 factual India procurement reference guides",
      group: "resources",
    },
    {
      label: "About",
      href: "/about",
      description: "Nagpur desk background and early-stage disclosure",
      group: "resources",
    },
    {
      label: "FAQs",
      href: "/faqs",
      description: "Direct answers on fees, verification, and limits",
      group: "resources",
    },
    {
      label: "Submit Sourcing Brief",
      href: "/contact",
      description: "Separated National (INR) and International brief forms",
      group: "primary",
    },
  ],
  footerLinks: [
    {
      title: "Buyer Pathways",
      links: [
        { label: "For Indian Buyers (INR)", href: "/indian-buyers" },
        { label: "For International Buyers", href: "/international-buyers" },
        { label: "Submit a Sourcing Brief", href: "/contact" },
      ],
    },
    {
      title: "Operations & Evidence",
      links: [
        { label: "Services Catalogue", href: "/services" },
        { label: "10-Stage Process", href: "/how-we-work" },
        { label: "Supplier Verification", href: "/supplier-verification" },
        { label: "Sample Reports", href: "/sample-reports" },
      ],
    },
    {
      title: "Desk & Reference",
      links: [
        { label: "Knowledge Centre", href: "/knowledge-centre" },
        { label: "About Us", href: "/about" },
        { label: "Buyer FAQs", href: "/faqs" },
      ],
    },
    {
      title: "Policies & Disclosures",
      links: [
        { label: "Privacy Policy", href: "/legal/privacy-policy" },
        { label: "Terms & Conditions", href: "/legal/terms-and-conditions" },
        {
          label: "Refund & Stop-Work Policy",
          href: "/legal/refund-and-stop-work-policy",
        },
        {
          label: "Confidentiality & Conflict Policy",
          href: "/legal/confidentiality-and-conflict-policy",
        },
      ],
    },
  ],
};
