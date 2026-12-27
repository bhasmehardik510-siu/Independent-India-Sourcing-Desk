import { describe, it, expect, vi, afterEach } from "vitest";
import { siteConfig } from "@/config/site";
import {
  industryCategories,
  getActiveIndustries,
  getPlannedIndustries,
} from "@/config/industries";
import { servicesCatalogue } from "@/config/services";
import { faqItems } from "@/data/faqs";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("Central Site Configuration (src/config/site.ts)", () => {
  it("provides honest, non-fabricated identity and operational defaults", () => {
    expect(siteConfig.brandName).toBe("Independent India Sourcing Desk");
    expect(siteConfig.legalName).toBe(
      "Sole proprietorship operating from Nagpur, Maharashtra (registration details to be published once finalized)"
    );
    expect(siteConfig.registrationNotice).toBe(
      "Operating as a sole proprietorship; trade and tax identifiers will be added here once issued"
    );
    expect(siteConfig.contactEmailDisplay).toBe(
      "Enquiries handled via the Sourcing Brief form"
    );
    expect(siteConfig.phoneDisplay).toBe("Shared upon brief acknowledgement");
    expect(siteConfig.location).toBe("Nagpur, Maharashtra, India");
  });

  it("keeps Track 02 disabled and enforces required commercial and legal statements", () => {
    expect(siteConfig.features.track02Enabled).toBe(false);
    expect(siteConfig.responseCommitment).toBe(
      "We aim to acknowledge sourcing enquiries within two working days."
    );
    expect(siteConfig.pricingStatement).toBe(
      "Each engagement is scoped and quoted according to the product, requirement, destination and verification work involved."
    );
    expect(siteConfig.noHiddenCommissionStatement).toBe(
      "The agency is paid by its appointed client for agreed professional services. We do not accept undisclosed supplier commissions, rebates or referral payments."
    );
    expect(siteConfig.provisionalLegalNotice).toBe(
      "Provisional Website Copy — Subject to professional legal review prior to commercial execution."
    );
  });

  it("defines the 10 primary navigation destinations and structured footer links", () => {
    expect(siteConfig.navLinks.length).toBeGreaterThanOrEqual(10);
    const navHrefs = siteConfig.navLinks.map((link) => link.href);
    expect(navHrefs).toEqual(
      expect.arrayContaining([
        "/indian-buyers",
        "/international-buyers",
        "/services",
        "/how-we-work",
        "/supplier-verification",
        "/sample-reports",
        "/knowledge-centre",
        "/about",
        "/faqs",
        "/contact",
      ])
    );

    const allFooterHrefs = siteConfig.footerLinks.flatMap((group) =>
      group.links.map((link) => link.href)
    );
    expect(allFooterHrefs).toEqual(
      expect.arrayContaining([
        "/legal/privacy-policy",
        "/legal/terms-and-conditions",
        "/legal/refund-and-stop-work-policy",
        "/legal/confidentiality-and-conflict-policy",
      ])
    );
  });

  it("reads optional NEXT_PUBLIC_* environment overrides cleanly", async () => {
    vi.stubEnv("NEXT_PUBLIC_BRAND_NAME", "Deccan Sourcing Desk");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_NAME", "Deccan Procurement LLP");
    vi.stubEnv("NEXT_PUBLIC_REGISTRATION_INFO", "LLPIN: TEST-0001");
    vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "desk@example.org");
    vi.stubEnv("NEXT_PUBLIC_CONTACT_PHONE", "+91-712-0000000");
    vi.resetModules();

    const { siteConfig: overridden } = await import("@/config/site");
    expect(overridden.brandName).toBe("Deccan Sourcing Desk");
    expect(overridden.legalName).toBe("Deccan Procurement LLP");
    expect(overridden.registrationNotice).toBe("LLPIN: TEST-0001");
    expect(overridden.contactEmailDisplay).toBe("desk@example.org");
    expect(overridden.phoneDisplay).toBe("+91-712-0000000");
  });
});

describe("Industry Categories Registry (src/config/industries.ts)", () => {
  it("activates only Printing & Packaging and Food & Agriculture initially", () => {
    const active = getActiveIndustries();
    expect(active.map((i) => i.id)).toEqual([
      "printing-packaging",
      "food-agriculture",
    ]);
    for (const item of active) {
      expect(item.status).toBe("active");
      expect(item.scope.length).toBeGreaterThan(0);
      expect(item.typicalProducts.length).toBeGreaterThan(0);
      expect(item.verificationConsiderations.length).toBeGreaterThan(0);
    }
  });

  it("marks all 7 future expansion categories strictly as planned", () => {
    const planned = getPlannedIndustries();
    expect(planned.length).toBeGreaterThanOrEqual(7);
    expect(planned.map((i) => i.id)).toEqual(
      expect.arrayContaining([
        "textiles-apparel",
        "furniture-hospitality",
        "industrial-components",
        "machinery-engineering",
        "electrical-components",
        "consumer-goods",
        "contract-manufacturing",
      ])
    );
    for (const item of planned) {
      expect(item.status).toBe("planned");
    }
    expect(industryCategories.length).toBe(
      getActiveIndustries().length + planned.length
    );
  });
});

describe("Services Catalogue (src/config/services.ts)", () => {
  it("defines all 10 required services with complete scope boundaries", () => {
    expect(servicesCatalogue).toHaveLength(10);

    const titles = servicesCatalogue.map((s) => s.title);
    expect(titles).toEqual([
      "Supplier Discovery",
      "Supplier Screening",
      "Supplier Qualification",
      "RFQ Coordination",
      "Quotation Comparison",
      "Sample Coordination",
      "Factory Visit Coordination",
      "Independent Inspection Coordination",
      "Production Monitoring",
      "Supplier Performance Tracking",
    ]);

    for (const service of servicesCatalogue) {
      expect(service.id.trim().length).toBeGreaterThan(0);
      expect(service.summary.trim().length).toBeGreaterThan(0);
      expect(service.includes.length).toBeGreaterThan(0);
      expect(service.buyerReceives.length).toBeGreaterThan(0);
      expect(service.excludes.length).toBeGreaterThan(0);
      expect(service.specialistPerformer.trim().length).toBeGreaterThan(0);
      expect(service.additionalExpensesNote.trim().length).toBeGreaterThan(0);
    }

    const inspectionService = servicesCatalogue.find(
      (s) => s.title === "Independent Inspection Coordination"
    );
    expect(inspectionService).toBeDefined();
    expect(
      `${inspectionService!.summary} ${inspectionService!.excludes.join(" ")} ${inspectionService!.specialistPerformer}`
    ).toMatch(/does not own or operate.*laboratory/i);
  });
});

describe("Buyer FAQs Registry (src/data/faqs.ts)", () => {
  it("provides at least 16 honest, non-fabricated buyer FAQs covering core policies", () => {
    expect(faqItems.length).toBeGreaterThanOrEqual(16);

    const ids = new Set<string>();
    for (const faq of faqItems) {
      expect(faq.id.trim().length).toBeGreaterThan(0);
      expect(ids.has(faq.id)).toBe(false);
      ids.add(faq.id);
      expect(faq.question.trim().length).toBeGreaterThan(0);
      expect(faq.answer.trim().length).toBeGreaterThan(0);
      expect(faq.category.trim().length).toBeGreaterThan(0);
    }

    const combinedText = faqItems
      .map((f) => `${f.question} ${f.answer}`)
      .join(" ")
      .toLowerCase();

    expect(combinedText).toContain("indian");
    expect(combinedText).toContain("international");
    expect(combinedText).toContain("commission");
    expect(combinedText).toContain("factory visit");
    expect(combinedText).toContain("sample");
    expect(combinedText).toContain("laboratory");
    expect(combinedText).toContain("confidential");
  });
});
