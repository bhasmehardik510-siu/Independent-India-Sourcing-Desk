import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Download,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { DataTableWrapper } from "@/components/ui/DataTableWrapper";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
  sampleReportsLibrary,
} from "@/data/sample-reports";

export function SampleComparisonPreview() {
  return (
    <section
      id="sample-comparison"
      aria-label="Sample supplier comparison report preview"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Sample Deliverable"
            title="How We Structure Supplier Comparisons"
            description="Quotations are normalized onto an apples-to-apples matrix so excluded cartons, tooling setup fees, payment advances, documentation gaps, and verification limits stay visible before any purchase order is placed."
          />
          <Link
            href="/sample-reports"
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
          >
            <span>Explore all {sampleReportsLibrary.length} sample reports</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="note"
          aria-label="Illustrative sample disclaimer"
          className="mt-8 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] px-4 py-3 sm:px-5"
        >
          <p className="flex items-start gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#78350F] sm:items-center sm:text-xs">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
              aria-hidden="true"
            />
            <span>{SAMPLE_WATERMARK}</span>
          </p>
        </div>

        <MotionReveal delayMs={60} className="mt-5">
          <DataTableWrapper caption="Normalized supplier comparison specimen — Custom Printed 3-Ply Corrugated E-Flute Mono Cartons">
            <table className="w-full min-w-[1160px] border-collapse text-left text-xs leading-relaxed">
              <thead>
                <tr className="border-b border-border-strong bg-warm-white font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                  <th scope="col" className="px-3.5 py-3 font-semibold whitespace-nowrap">
                    Supplier
                  </th>
                  <th scope="col" className="min-w-[190px] px-3.5 py-3 font-semibold">
                    Product / Spec
                  </th>
                  <th scope="col" className="min-w-[170px] px-3.5 py-3 font-semibold">
                    Unit Price
                  </th>
                  <th scope="col" className="min-w-[95px] px-3.5 py-3 font-semibold">
                    MOQ
                  </th>
                  <th scope="col" className="min-w-[140px] px-3.5 py-3 font-semibold">
                    Capacity
                  </th>
                  <th scope="col" className="min-w-[125px] px-3.5 py-3 font-semibold">
                    Lead Time
                  </th>
                  <th scope="col" className="min-w-[140px] px-3.5 py-3 font-semibold">
                    Payment Terms
                  </th>
                  <th scope="col" className="min-w-[165px] px-3.5 py-3 font-semibold">
                    Documentation Status
                  </th>
                  <th scope="col" className="min-w-[140px] px-3.5 py-3 font-semibold">
                    Verification Status
                  </th>
                  <th scope="col" className="min-w-[190px] px-3.5 py-3 font-semibold">
                    Risk Observations
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface text-slate">
                {sampleComparisonRows.map((row) => (
                  <tr key={row.supplierLabel} className="align-top">
                    <th
                      scope="row"
                      className="px-3.5 py-4 font-heading text-sm font-semibold whitespace-nowrap text-navy"
                    >
                      {row.supplierLabel}
                    </th>
                    <td className="px-3.5 py-4">
                      <span className="block font-medium text-navy">
                        {row.product}
                      </span>
                      <span className="mt-1 block text-[11px] text-muted-slate">
                        {row.specification}
                      </span>
                    </td>
                    <td className="px-3.5 py-4 font-mono text-[11px] text-navy">
                      {row.unitPrice}
                    </td>
                    <td className="px-3.5 py-4 font-mono text-[11px] text-navy">
                      {row.moq}
                    </td>
                    <td className="px-3.5 py-4">
                      {row.monthlyProductionCapacity}
                    </td>
                    <td className="px-3.5 py-4">{row.leadTime}</td>
                    <td className="px-3.5 py-4">{row.paymentTerms}</td>
                    <td className="px-3.5 py-4">{row.documentationStatus}</td>
                    <td className="px-3.5 py-4">
                      <span className="inline-block rounded-sm border border-teal/40 bg-teal/5 px-2 py-1 font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.04em] text-teal-hover">
                        {row.verificationStatus}
                      </span>
                    </td>
                    <td className="px-3.5 py-4 text-navy">
                      {row.riskObservations}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTableWrapper>
        </MotionReveal>

        <div className="mt-6 flex flex-col gap-3 rounded-sm border border-border bg-warm-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
          <p className="text-xs leading-relaxed text-muted-slate sm:max-w-md">
            Download the watermarked comparison specimen directly in PDF or CSV
            format to review column structure and risk-note conventions.
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href="/api/reports/comparison-pdf"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2 text-sm font-medium text-warm-white transition-colors hover:bg-slate"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download Sample PDF</span>
              <Download className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </a>
            <a
              href="/api/reports/comparison-csv"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-warm-white"
            >
              <FileSpreadsheet className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span>Download Sample CSV</span>
              <Download className="h-3.5 w-3.5 shrink-0 text-muted-slate" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
