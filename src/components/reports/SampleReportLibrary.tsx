"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Info,
  ShieldAlert,
} from "lucide-react";
import { DataTableWrapper } from "@/components/ui/DataTableWrapper";
import { siteConfig } from "@/config/site";
import { sampleReportsLibrary } from "@/data/sample-reports";

export function SampleReportLibrary() {
  const [selectedId, setSelectedId] = useState<string>(
    sampleReportsLibrary[0].id
  );

  const activeReport =
    sampleReportsLibrary.find((report) => report.id === selectedId) ??
    sampleReportsLibrary[0];

  const preparedByDisplay = `${siteConfig.brandName} — ${siteConfig.location}`;

  return (
    <div className="space-y-6">
      {/* Download & Library Bar */}
      <div className="flex flex-col gap-4 rounded-sm border border-border-strong bg-surface p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
            Export Comparison Specimen
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate sm:text-[13px]">
            Download the watermarked Supplier Comparison Matrix as a PDF or CSV
            file to inspect exact columns, assumptions, and risk notes.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <a
            href="/api/reports/comparison-pdf"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2 text-sm font-medium text-warm-white transition-colors hover:bg-slate"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Download Sample PDF</span>
            <Download
              className="h-3.5 w-3.5 shrink-0 opacity-80"
              aria-hidden="true"
            />
          </a>
          <a
            href="/api/reports/comparison-csv"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-border-strong bg-warm-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface"
          >
            <FileSpreadsheet
              className="h-4 w-4 shrink-0 text-teal"
              aria-hidden="true"
            />
            <span>Download Sample CSV</span>
            <Download
              className="h-3.5 w-3.5 shrink-0 text-muted-slate"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Document Selector + Procurement Document Sheet */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 xl:col-span-3">
          <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
            Select Report ({sampleReportsLibrary.length} Specimens)
          </p>
          <div
            role="tablist"
            aria-label="Sample procurement report documents"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
          >
            {sampleReportsLibrary.map((report, index) => {
              const isSelected = report.id === activeReport.id;
              return (
                <button
                  key={report.id}
                  id={`tab-${report.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${report.id}`}
                  onClick={() => setSelectedId(report.id)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-sm border px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-navy border-l-4 border-l-teal bg-navy text-warm-white"
                      : "border-border-strong bg-surface text-navy hover:bg-warm-white"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                      isSelected ? "text-teal-200" : "text-muted-slate"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")} · {report.docId}
                  </span>
                  <span className="mt-1 font-heading text-sm font-semibold leading-snug">
                    {report.title}
                  </span>
                  <span
                    className={`mt-1 font-mono text-[10px] ${
                      isSelected ? "text-slate-300" : "text-muted-slate"
                    }`}
                  >
                    {report.version}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active B2B Document Sheet */}
        <article
          id={`panel-${activeReport.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeReport.id}`}
          className="min-w-0 overflow-hidden rounded-sm border border-border-strong bg-surface lg:col-span-8 xl:col-span-9"
        >
          {/* Embedded Document Watermark Strip */}
          <div className="border-b border-[#E5C98B] bg-[#FEF9EE] px-5 py-2.5 sm:px-6">
            <p className="flex items-start gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#78350F] sm:items-center sm:text-[11px]">
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0"
                aria-hidden="true"
              />
              <span>{activeReport.watermark}</span>
            </p>
          </div>

          {/* Document Header Sheet */}
          <div className="border-b border-border-strong bg-warm-white px-5 py-6 sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                  Procurement Deliverable Specimen
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-navy sm:text-[1.75rem]">
                  {activeReport.title}
                </h2>
              </div>
              <span className="shrink-0 rounded-sm border border-border-strong bg-surface px-3 py-1.5 font-mono text-[11px] font-semibold text-navy">
                {activeReport.docId}
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 text-xs sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted-slate">
                  Doc ID
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-navy">
                  {activeReport.docId}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted-slate">
                  Date
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-navy">
                  {activeReport.date}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted-slate">
                  Version
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-navy">
                  {activeReport.version}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted-slate">
                  Prepared By
                </dt>
                <dd className="mt-1 text-xs font-medium leading-snug text-navy">
                  {preparedByDisplay}
                </dd>
              </div>
            </dl>
          </div>

          {/* Document Body */}
          <div className="space-y-8 px-5 py-6 sm:px-8 sm:py-8">
            {/* Assessment Scope */}
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                Assessment Scope
              </h3>
              <p className="mt-2 rounded-sm border border-border bg-warm-white px-4 py-3 text-sm leading-relaxed text-navy">
                {activeReport.scope}
              </p>
            </div>

            {/* Full Supplier Comparison Matrix (when comparisonRows present) */}
            {activeReport.comparisonRows &&
              activeReport.comparisonRows.length > 0 && (
                <div>
                  <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                    Normalized Supplier Comparison Matrix
                  </h3>
                  <DataTableWrapper caption="Side-by-side comparison — fictional supplier data for format illustration only">
                    <table className="w-full min-w-[1160px] border-collapse text-left text-xs leading-relaxed">
                      <thead>
                        <tr className="border-b border-border-strong bg-warm-white font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                          <th
                            scope="col"
                            className="px-3.5 py-3 font-semibold whitespace-nowrap"
                          >
                            Supplier
                          </th>
                          <th
                            scope="col"
                            className="min-w-[190px] px-3.5 py-3 font-semibold"
                          >
                            Product / Spec
                          </th>
                          <th
                            scope="col"
                            className="min-w-[170px] px-3.5 py-3 font-semibold"
                          >
                            Unit Price
                          </th>
                          <th
                            scope="col"
                            className="min-w-[95px] px-3.5 py-3 font-semibold"
                          >
                            MOQ
                          </th>
                          <th
                            scope="col"
                            className="min-w-[140px] px-3.5 py-3 font-semibold"
                          >
                            Capacity
                          </th>
                          <th
                            scope="col"
                            className="min-w-[125px] px-3.5 py-3 font-semibold"
                          >
                            Lead Time
                          </th>
                          <th
                            scope="col"
                            className="min-w-[140px] px-3.5 py-3 font-semibold"
                          >
                            Payment Terms
                          </th>
                          <th
                            scope="col"
                            className="min-w-[175px] px-3.5 py-3 font-semibold"
                          >
                            Documentation Status
                          </th>
                          <th
                            scope="col"
                            className="min-w-[145px] px-3.5 py-3 font-semibold"
                          >
                            Verification Status
                          </th>
                          <th
                            scope="col"
                            className="min-w-[200px] px-3.5 py-3 font-semibold"
                          >
                            Risk Observations
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-surface text-slate">
                        {activeReport.comparisonRows.map((row) => (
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
                            <td className="px-3.5 py-4">
                              {row.documentationStatus}
                            </td>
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
                </div>
              )}

            {/* Structured Report Sections */}
            {activeReport.sections.map((section) => (
              <section key={section.heading} aria-label={section.heading}>
                <h3 className="font-heading text-base font-semibold text-navy sm:text-lg">
                  {section.heading}
                </h3>
                {section.summary && (
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {section.summary}
                  </p>
                )}

                {section.entries && section.entries.length > 0 && (
                  <dl className="mt-3 divide-y divide-border overflow-hidden rounded-sm border border-border bg-warm-white text-xs sm:text-[13px]">
                    {section.entries.map((entry) => (
                      <div
                        key={entry.label}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
                      >
                        <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted-slate">
                          {entry.label}
                        </dt>
                        <dd className="font-medium leading-relaxed text-navy">
                          {entry.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-teal"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-3">
                    <DataTableWrapper caption={section.heading}>
                      <table className="w-full min-w-[680px] border-collapse text-left text-xs leading-relaxed">
                        <thead>
                          <tr className="border-b border-border-strong bg-warm-white font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                            {section.table.columns.map((col) => (
                              <th
                                key={col}
                                scope="col"
                                className="px-3.5 py-3 font-semibold"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border bg-surface text-slate">
                          {section.table.rows.map((cells, rowIdx) => (
                            <tr key={`${section.heading}-${rowIdx}`} className="align-top">
                              {cells.map((cell, cellIdx) =>
                                cellIdx === 0 ? (
                                  <th
                                    key={`${rowIdx}-${cellIdx}`}
                                    scope="row"
                                    className="px-3.5 py-3 font-medium text-navy"
                                  >
                                    {cell}
                                  </th>
                                ) : (
                                  <td
                                    key={`${rowIdx}-${cellIdx}`}
                                    className="px-3.5 py-3"
                                  >
                                    {cell}
                                  </td>
                                )
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </DataTableWrapper>
                  </div>
                )}
              </section>
            ))}

            {/* Evidence, Observations, Limitations Grid */}
            <div className="grid grid-cols-1 gap-4 border-t border-border pt-6 xl:grid-cols-3">
              <div className="rounded-sm border border-border bg-warm-white p-4">
                <h3 className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-navy">
                  <FileText
                    className="h-3.5 w-3.5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>Evidence</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate">
                  {activeReport.evidence.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 bg-teal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-border bg-warm-white p-4">
                <h3 className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-navy">
                  <Eye
                    className="h-3.5 w-3.5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>Observations</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate">
                  {activeReport.observations.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 bg-navy"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#E5C98B] bg-[#FEF9EE]/70 p-4">
                <h3 className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#92400E]">
                  <ShieldAlert
                    className="h-3.5 w-3.5 shrink-0 text-[#92400E]"
                    aria-hidden="true"
                  />
                  <span>Limitations</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-navy">
                  {activeReport.limitations.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 bg-[#92400E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Document Disclaimer Footer */}
          <footer className="border-t border-border-strong bg-warm-white px-5 py-4 sm:px-8">
            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-slate">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-muted-slate"
                aria-hidden="true"
              />
              <span>
                <strong className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-navy">
                  Disclaimer:{" "}
                </strong>
                {activeReport.disclaimer}
              </span>
            </p>
            <p className="mt-2 pl-6 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
              Watermark: {activeReport.watermark}
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
