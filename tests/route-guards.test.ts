import { createElement } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockNotFound } = vi.hoisted(() => ({
  mockNotFound: vi.fn(() => {
    const error = new Error("NEXT_HTTP_ERROR_FALLBACK;404");
    throw error;
  }),
}));

vi.mock("next/navigation", () => ({
  notFound: mockNotFound,
}));

import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import FaqsPage, { metadata as faqsMetadata } from "@/app/faqs/page";
import KnowledgeArticlePage, {
  dynamicParams as articleDynamicParams,
  generateMetadata as generateArticleMetadata,
  generateStaticParams as generateArticleStaticParams,
} from "@/app/knowledge-centre/[slug]/page";
import KnowledgeCentrePage, {
  metadata as knowledgeCentreMetadata,
} from "@/app/knowledge-centre/page";
import ConfidentialityPolicyPage, {
  metadata as confidentialityMetadata,
} from "@/app/legal/confidentiality-and-conflict-policy/page";
import PrivacyPolicyPage, {
  metadata as privacyMetadata,
} from "@/app/legal/privacy-policy/page";
import RefundPolicyPage, {
  metadata as refundMetadata,
} from "@/app/legal/refund-and-stop-work-policy/page";
import TermsPage, {
  metadata as termsMetadata,
} from "@/app/legal/terms-and-conditions/page";
import MarketEntryPage from "@/app/market-entry/page";
import { getActiveIndustries, getPlannedIndustries } from "@/config/industries";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/faqs";
import {
  getArticleBySlug,
  knowledgeArticles,
  knowledgeCategories,
} from "@/data/knowledge-centre";

beforeEach(() => {
  mockNotFound.mockClear();
});

afterEach(() => {
  cleanup();
});

describe("Route guards and dynamic params", () => {
  it("calls notFound() on /market-entry when track02Enabled is false", () => {
    expect(siteConfig.features.track02Enabled).toBe(false);
    expect(() => MarketEntryPage()).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    expect(mockNotFound).toHaveBeenCalledTimes(1);
  });

  it("calls notFound() on /knowledge-centre/[slug] for an unknown slug", async () => {
    await expect(
      KnowledgeArticlePage({
        params: Promise.resolve({ slug: "unknown-slug" }),
      })
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    expect(mockNotFound).toHaveBeenCalledTimes(1);
  });

  it("generates static params for all 12 knowledge centre articles with dynamicParams disabled", () => {
    expect(articleDynamicParams).toBe(false);
    const params = generateArticleStaticParams();
    expect(params).toHaveLength(12);
    expect(params).toEqual(
      knowledgeArticles.map((article) => ({ slug: article.slug }))
    );
  });

  it("returns route-specific metadata for valid and missing knowledge slugs", async () => {
    const validMeta = await generateArticleMetadata({
      params: Promise.resolve({ slug: "understanding-incoterms" }),
    });
    expect(validMeta.title).toContain("Understanding Incoterms");
    expect(validMeta.description).toBe(
      getArticleBySlug("understanding-incoterms")?.summary
    );

    const missingMeta = await generateArticleMetadata({
      params: Promise.resolve({ slug: "unknown-slug" }),
    });
    expect(missingMeta.title).toMatch(/not found/i);
    expect(missingMeta.robots).toEqual({ index: false, follow: false });
  });
});

describe("Static route SEO metadata exports", () => {
  it("exports non-empty titles and descriptions across all new pages", () => {
    const metadataList = [
      knowledgeCentreMetadata,
      aboutMetadata,
      faqsMetadata,
      privacyMetadata,
      termsMetadata,
      refundMetadata,
      confidentialityMetadata,
    ];

    for (const meta of metadataList) {
      expect(typeof meta.title).toBe("string");
      expect((meta.title as string).length).toBeGreaterThan(8);
      expect(typeof meta.description).toBe("string");
      expect((meta.description as string).length).toBeGreaterThan(40);
    }
  });
});

describe("/knowledge-centre index page", () => {
  it("lists all 12 guides and filters cleanly by category", () => {
    render(createElement(KnowledgeCentrePage));

    expect(
      screen.getByRole("heading", { level: 1, name: /Knowledge Centre/i })
    ).toBeInTheDocument();

    for (const article of knowledgeArticles) {
      const link = screen.getByRole("link", {
        name: new RegExp(article.title),
      });
      expect(link).toHaveAttribute(
        "href",
        `/knowledge-centre/${article.slug}`
      );
    }

    const filterGroup = screen.getByRole("group", {
      name: /Filter guides by category/i,
    });
    const firstCategory = knowledgeCategories[0];
    const firstCategoryArticles = knowledgeArticles.filter(
      (a) => a.category === firstCategory
    );

    fireEvent.click(
      within(filterGroup).getByRole("button", {
        name: new RegExp(firstCategory),
      })
    );

    for (const article of firstCategoryArticles) {
      expect(
        screen.getByRole("link", { name: new RegExp(article.title) })
      ).toBeInTheDocument();
    }

    const otherArticle = knowledgeArticles.find(
      (a) => a.category !== firstCategory
    );
    expect(otherArticle).toBeDefined();
    expect(
      screen.queryByRole("link", { name: new RegExp(otherArticle!.title) })
    ).not.toBeInTheDocument();

    fireEvent.click(
      within(filterGroup).getByRole("button", { name: /All Guides/i })
    );
    expect(
      screen.getByRole("link", { name: new RegExp(otherArticle!.title) })
    ).toBeInTheDocument();
  });
});

describe("/knowledge-centre/understanding-incoterms article page", () => {
  it("renders editorial article structure, takeaways, disclaimer, safe external sources, and CTA", async () => {
    const article = getArticleBySlug("understanding-incoterms")!;
    const element = await KnowledgeArticlePage({
      params: Promise.resolve({ slug: "understanding-incoterms" }),
    });
    render(element);

    expect(mockNotFound).not.toHaveBeenCalled();

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(
      within(breadcrumb).getByRole("link", { name: "Knowledge Centre" })
    ).toHaveAttribute("href", "/knowledge-centre");

    expect(
      screen.getByRole("heading", { level: 1, name: article.title })
    ).toBeInTheDocument();
    expect(screen.getAllByText(article.category).length).toBeGreaterThanOrEqual(
      1
    );
    expect(screen.getAllByText(article.readTime).length).toBeGreaterThanOrEqual(
      1
    );
    expect(screen.getByText(article.summary)).toBeInTheDocument();

    for (const section of article.sections) {
      expect(
        screen.getByRole("heading", { level: 2, name: section.heading })
      ).toBeInTheDocument();
    }

    for (const takeaway of article.keyTakeaways) {
      expect(screen.getByText(takeaway)).toBeInTheDocument();
    }

    expect(screen.getByText(article.disclaimer)).toBeInTheDocument();

    for (const source of article.sources) {
      const link = screen.getByRole("link", { name: new RegExp(source.label) });
      expect(link).toHaveAttribute("href", source.url);
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
      expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
    }

    expect(
      screen.getByRole("link", { name: /Submit a Sourcing Brief/i })
    ).toHaveAttribute("href", "/contact");
  });
});

describe("/about page", () => {
  it("discloses Nagpur base, buyer-side model, active/planned industries, and factual student founder status without making it the headline", () => {
    render(createElement(AboutPage));

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).not.toMatch(/student|university|college/i);

    expect(screen.getAllByText(/Nagpur, Maharashtra/i).length).toBeGreaterThan(
      0
    );
    expect(
      screen.getByText(siteConfig.noHiddenCommissionStatement)
    ).toBeInTheDocument();
    expect(screen.getByText(siteConfig.agencyRoleBoundary)).toBeInTheDocument();

    const founderSection = screen.getByRole("region", {
      name: /Founder & Operating Structure/i,
    });
    expect(founderSection.textContent).toMatch(
      /second-year university student/i
    );
    expect(founderSection.textContent).toMatch(/early-stage/i);

    for (const industry of getActiveIndustries()) {
      expect(screen.getByText(industry.name)).toBeInTheDocument();
    }
    for (const industry of getPlannedIndustries()) {
      expect(screen.getByText(industry.name)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", { name: /Where We Are Today/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /When Not to Hire Us/i })
    ).toBeInTheDocument();
  });
});

describe("/faqs page", () => {
  it("renders all FAQ items grouped by their real categories with details/summary controls and contact CTA", () => {
    const { container } = render(createElement(FaqsPage));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Frequently Asked Questions/i,
      })
    ).toBeInTheDocument();

    const expectedCategories = [
      "Audience & Scope",
      "Commercial & Fees",
      "Verification & Quality",
      "Operations & Legal",
    ];
    for (const category of expectedCategories) {
      expect(
        screen.getByRole("heading", { level: 2, name: category })
      ).toBeInTheDocument();
    }

    const detailsElements = container.querySelectorAll("details");
    expect(detailsElements).toHaveLength(faqItems.length);

    for (const item of faqItems) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("link", { name: /Submit a Sourcing Brief/i })
    ).toHaveAttribute("href", "/contact");
  });
});

describe("Legal & policy pages", () => {
  it.each([
    { name: "Privacy Policy", Component: PrivacyPolicyPage },
    { name: "Terms & Conditions", Component: TermsPage },
    { name: "Refund & Stop-Work Policy", Component: RefundPolicyPage },
    {
      name: "Confidentiality & Conflict Policy",
      Component: ConfidentialityPolicyPage,
    },
  ])("$name renders ProvisionalBanner and uses siteConfig details", ({ Component }) => {
    render(createElement(Component));

    const banner = screen.getByRole("note", {
      name: "Provisional legal review notice",
    });
    expect(
      within(banner).getByText(siteConfig.provisionalLegalNotice)
    ).toBeInTheDocument();

    expect(
      screen.getAllByText(new RegExp(siteConfig.brandName)).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(new RegExp(siteConfig.location)).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByRole("link", { name: /contact|Submit a Sourcing Brief/i })
        .length
    ).toBeGreaterThanOrEqual(1);
  });

  it("Privacy Policy states purpose limitation, no marketing disclosure, restricted access, and NDA drawing protection", () => {
    const { container } = render(createElement(PrivacyPolicyPage));
    expect(container.textContent).toMatch(/purpose limitation/i);
    expect(container.textContent).toMatch(/third-party marketers/i);
    expect(container.textContent).toMatch(/restricted access/i);
    expect(container.textContent).toMatch(/NDA/i);
  });

  it("Terms & Conditions states non-agency prior to signing, non-roles, and no universal exemption from Indian regulatory compliance", () => {
    const { container } = render(createElement(TermsPage));
    expect(container.textContent).toMatch(/does not create an agency relationship/i);
    expect(container.textContent).toMatch(/importer of record/i);
    expect(container.textContent).toMatch(/customs broker/i);
    expect(container.textContent).toMatch(/food business operator/i);
    expect(container.textContent).toMatch(/accredited.*laboratory/i);
    expect(container.textContent).toMatch(
      /does not create a universal exemption from Indian regulatory compliance/i
    );
  });

  it("Refund & Stop-Work Policy rejects unconditional full refunds and details milestones, expenses, and no-supplier outcomes", () => {
    const { container } = render(createElement(RefundPolicyPage));
    expect(container.textContent).toMatch(/no unconditional full refund/i);
    expect(container.textContent).toMatch(/pre-approved/i);
    expect(container.textContent).toMatch(/no suitable supplier/i);
    expect(container.textContent).toMatch(/stop-work/i);
    expect(container.textContent).toMatch(/unearned fees/i);
  });

  it("Confidentiality & Conflict Policy states need-to-know sharing, One-Principal-Per-Transaction, no public uploads, and verbatim no-hidden-commission statement", () => {
    const { container } = render(createElement(ConfidentialityPolicyPage));
    expect(container.textContent).toMatch(/need-to-know/i);
    expect(container.textContent).toMatch(/no unrestricted public file upload/i);
    expect(container.textContent).toMatch(/One-Principal-Per-Transaction/i);
    expect(
      screen.getByText(siteConfig.noHiddenCommissionStatement)
    ).toBeInTheDocument();
  });
});
