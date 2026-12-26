import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { SampleReportLibrary } from "@/components/reports/SampleReportLibrary";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SAMPLE_WATERMARK, sampleReportsLibrary } from "@/data/sample-reports";

export const metadata: Metadata = {
  title: "Sample Reports — 6 Illustrative Procurement Deliverables",
  description:
    "Explore six watermarked illustrative B2B procurement deliverables including Supplier Comparison Report, Qualification Report, Quotation Matrix, Sample Approval Register, Factory Visit Report, and Production Progress Report.",
};

export default function SampleReportsPage() {
  return (
    <>
      {/* Hero & Watermark Banner */}
      <section
        aria-label="Sample procurement reports introduction"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow={`Sample Document Library · ${sampleReportsLibrary.length} Deliverables`}
            title="Sample Procurement Reports"
            description="Inspect how evidence, assumptions, verification statuses, documentation gaps, and commercial risks are recorded across our buyer deliverables—before any fee or purchase order is agreed."
          />

          <div
            role="note"
            aria-label="Illustrative sample watermark warning"
            className="mt-8 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] px-4 py-3.5 sm:px-5"
          >
            <p className="flex items-start gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#78350F] sm:items-center sm:text-xs">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
                aria-hidden="true"
              />
              <span>{SAMPLE_WATERMARK}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Report Library */}
      <section
        aria-label="Interactive sample report library"
        className="border-b border-border bg-warm-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SampleReportLibrary />
        </div>
      </section>

      {/* Footer Note & CTA */}
      <section
        aria-label="Request scoped sample format discussion"
        className="bg-navy py-14 text-warm-white sm:py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Format Demonstration Only
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Need these deliverables prepared for your actual product brief?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              All supplier names, rates, and dates above are fictional. Real
              engagements carry dated evidence, explicit scope limits, and
              private supplier records.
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
              href="/supplier-verification"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              How We Check Suppliers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
