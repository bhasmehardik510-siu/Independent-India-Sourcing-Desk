import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { faqItems, type FaqItem } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs — Fees, Verification, Scope & Legal Boundaries",
  description:
    "Direct answers to buyer questions covering Indian and international sourcing tracks, zero hidden supplier commissions, 7-status verification, sample handling, stop-work policies, and confidentiality.",
};

const categoryOrder: FaqItem["category"][] = [
  "Audience & Scope",
  "Commercial & Fees",
  "Verification & Quality",
  "Operations & Legal",
];

function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function FaqsPage() {
  const groupedFaqs = categoryOrder.map((category) => ({
    category,
    id: slugifyCategory(category),
    items: faqItems.filter((item) => item.category === category),
  }));

  return (
    <>
      {/* Hero */}
      <section
        aria-label="Frequently asked questions introduction"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow={`Buyer FAQs · ${faqItems.length} Direct Answers`}
            title="Frequently Asked Questions"
            description="Straight answers on how we work with domestic (INR) and international buyers, how fees and direct factory payments are structured, what verification covers, and where our legal boundaries sit."
          />

          {/* Quick Jump Nav */}
          <nav
            aria-label="Jump to FAQ category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {groupedFaqs.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-warm-white"
              >
                <span>{group.category}</span>
                <span className="font-mono text-[10px] text-muted-slate">
                  {group.items.length}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Grouped FAQ Accordions */}
      <section
        aria-label="Categorized questions and answers"
        className="border-b border-border bg-surface py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          {groupedFaqs.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-24">
              <div className="flex items-baseline justify-between gap-4 border-b border-border-strong pb-3">
                <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
                  {group.category}
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate">
                  {group.items.length} items
                </span>
              </div>

              <div className="mt-4 divide-y divide-border overflow-hidden rounded-sm border border-border-strong bg-surface">
                {group.items.map((faq) => (
                  <details key={faq.id} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-warm-white sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                      <span className="font-heading text-sm font-semibold text-navy sm:text-[15px]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-muted-slate transition-transform duration-150 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="border-t border-border bg-warm-white/60 px-5 py-4 text-sm leading-relaxed text-slate sm:px-6 sm:pb-5">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* Cross-links */}
          <div className="rounded-sm border border-border-strong bg-warm-white p-5 sm:p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              Related Documentation
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium sm:text-sm">
              <Link
                href="/supplier-verification"
                className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                7-Status Verification Framework
              </Link>
              <Link
                href="/services"
                className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                10-Service Catalogue
              </Link>
              <Link
                href="/legal/refund-and-stop-work-policy"
                className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                Refund &amp; Stop-Work Policy
              </Link>
              <Link
                href="/legal/confidentiality-and-conflict-policy"
                className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                Confidentiality &amp; Conflict Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        aria-label="Submit a question or sourcing brief"
        className="bg-navy py-14 text-warm-white sm:py-16"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Still Have a Question?
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white">
              Submit your sourcing brief for a scoped reply
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {siteConfig.responseCommitment}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
          >
            <span>Submit a Sourcing Brief</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
