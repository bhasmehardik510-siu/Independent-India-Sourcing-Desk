import { describe, it, expect } from "vitest";
import {
  knowledgeArticles,
  knowledgeCategories,
  getArticleBySlug,
  type KnowledgeArticle,
} from "@/data/knowledge-centre";

const EXPECTED_SLUGS = [
  "how-to-find-a-reliable-indian-manufacturer",
  "manufacturer-vs-trader-vs-merchant-exporter",
  "how-to-write-a-supplier-rfq",
  "how-to-compare-supplier-quotations",
  "what-to-check-before-visiting-a-factory",
  "understanding-supplier-verification",
  "moq-tooling-and-lead-times-explained",
  "sample-approval-and-golden-sample-management",
  "what-a-factory-audit-can-and-cannot-prove",
  "common-risks-when-sourcing-from-india",
  "understanding-incoterms",
  "how-independent-sourcing-agencies-charge",
] as const;

describe("Knowledge Centre Registry (src/data/knowledge-centre.ts)", () => {
  it("contains all 12 required procurement articles with unique slugs", () => {
    expect(knowledgeArticles).toHaveLength(12);

    const slugs = knowledgeArticles.map((article) => article.slug);
    expect(new Set(slugs).size).toBe(12);

    for (const expectedSlug of EXPECTED_SLUGS) {
      expect(slugs).toContain(expectedSlug);
    }
  });

  it("exports non-empty unique categories matching every article category", () => {
    expect(knowledgeCategories.length).toBeGreaterThan(0);
    expect(new Set(knowledgeCategories).size).toBe(knowledgeCategories.length);

    for (const article of knowledgeArticles) {
      expect(knowledgeCategories).toContain(article.category);
    }
  });

  it("enforces structured sections (>= 3), key takeaways, disclaimers, and credible public sources on every article", () => {
    for (const article of knowledgeArticles as KnowledgeArticle[]) {
      expect(article.title.trim().length).toBeGreaterThan(0);
      expect(article.readTime.trim().length).toBeGreaterThan(0);
      expect(article.summary.trim().length).toBeGreaterThan(20);

      expect(article.sections.length).toBeGreaterThanOrEqual(3);
      for (const section of article.sections) {
        expect(section.heading.trim().length).toBeGreaterThan(0);
        expect(section.paragraphs.length).toBeGreaterThanOrEqual(1);
        for (const paragraph of section.paragraphs) {
          expect(paragraph.trim().length).toBeGreaterThan(20);
        }
      }

      expect(article.keyTakeaways.length).toBeGreaterThanOrEqual(3);
      for (const takeaway of article.keyTakeaways) {
        expect(takeaway.trim().length).toBeGreaterThan(10);
      }

      expect(article.disclaimer.trim().length).toBeGreaterThan(20);
      expect(article.disclaimer.toLowerCase()).toMatch(
        /informational|not legal|not.*advice|counsel/
      );

      expect(article.sources.length).toBeGreaterThanOrEqual(1);
      for (const source of article.sources) {
        expect(source.label.trim().length).toBeGreaterThan(0);
        expect(source.publisher.trim().length).toBeGreaterThan(0);
        expect(source.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("resolves articles by slug via getArticleBySlug and returns undefined for missing slugs", () => {
    const incotermsArticle = getArticleBySlug("understanding-incoterms");
    expect(incotermsArticle).toBeDefined();
    expect(incotermsArticle?.slug).toBe("understanding-incoterms");
    expect(incotermsArticle?.title).toBe("Understanding Incoterms");
    expect(incotermsArticle?.sections.length).toBeGreaterThanOrEqual(3);

    expect(getArticleBySlug("non-existent-slug")).toBeUndefined();
    expect(getArticleBySlug("")).toBeUndefined();
  });
});
