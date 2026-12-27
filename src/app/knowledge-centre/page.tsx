import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { KnowledgeDirectory } from "@/components/knowledge/KnowledgeDirectory";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import {
  knowledgeArticles,
  knowledgeCategories,
} from "@/data/knowledge-centre";

export const metadata: Metadata = {
  title: "Knowledge Centre — India Procurement Reference Guides",
  description:
    "Twelve factual, non-promotional reference guides covering Indian supplier discovery, RFQ writing, quotation comparison, factory visits, verification statuses, Incoterms, and buyer-side agency fees.",
};

export default function KnowledgeCentrePage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Knowledge centre introduction"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow={`Knowledge Centre · ${knowledgeArticles.length} Reference Guides`}
            title="Procurement Knowledge Centre"
            description="Practical, source-backed guidance on identifying Indian manufacturers, structuring RFQs, evaluating quotations, understanding verification boundaries, and managing commercial risk."
          />

          <div
            role="note"
            aria-label="Informational scope notice"
            className="mt-8 flex max-w-3xl items-start gap-3 rounded-sm border border-border-strong border-l-4 border-l-navy bg-surface px-4 py-3.5 text-xs leading-relaxed text-muted-slate sm:px-5"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-navy"
              aria-hidden="true"
            />
            <p>
              All guides are published for general B2B procurement education.
              Statutory rules—including GST/HSN classifications, FSSAI licensing
              rules, BIS standards, and customs requirements—change over time
              and depend on your exact product and destination. Verify every
              legal, tax, and food-safety rule directly against the linked
              official government/standards portals or qualified professionals
              before relying on them.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Directory */}
      <section
        aria-label="Procurement reference guides"
        className="border-b border-border bg-surface py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <KnowledgeDirectory
            articles={knowledgeArticles}
            categories={knowledgeCategories}
          />
        </div>
      </section>

      {/* CTA */}
      <section
        aria-label="Submit a sourcing brief"
        className="bg-navy py-14 text-warm-white sm:py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Put Documentation Into Practice
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Have a specific manufacturing requirement in India?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {siteConfig.responseCommitment}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
            >
              <span>Submit a Sourcing Brief</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/sample-reports"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              Inspect Sample Reports
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
