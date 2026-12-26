import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CircleDashed,
  ClipboardCheck,
  FileSearch,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VerificationLabelCard } from "@/components/ui/VerificationLabelCard";
import {
  nonConflationRules,
  verificationSpecimen,
  verificationStatuses,
} from "@/data/verification";

export const metadata: Metadata = {
  title: "How We Check Suppliers — 7-Status Verification Framework",
  description:
    "Seven distinct supplier verification statuses, explicit non-conflation rules, and the mandatory 5-field verification label format. Zero blanket 'Verified' badges.",
};

const mandatoryFields = [
  {
    index: "01",
    name: "Exact Status",
    detail:
      "Named using only one of the seven defined verification labels—never collapsed into a blanket badge.",
  },
  {
    index: "02",
    name: "Date Checked",
    detail:
      "Records the exact calendar date the registry lookup, visit, document review, or sample check took place.",
  },
  {
    index: "03",
    name: "Evidence / Source",
    detail:
      "Identifies what was reviewed (e.g., public GSTIN portal record, observation checklist, or external lab report).",
  },
  {
    index: "04",
    name: "Assessment Scope",
    detail:
      "Defines precisely which facility, product specification, document, or sample batch the check covered.",
  },
  {
    index: "05",
    name: "Outstanding Information / Not Assessed",
    detail:
      "Explicitly flags unverified claims, pending laboratory tests, financial exclusions, or unvisited premises.",
  },
];

export default function SupplierVerificationPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="How we check suppliers overview"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Verification Framework · 7 Distinct Statuses"
            title="How We Check Suppliers"
            description="Every verification check answers one specific question—and leaves everything else unverified until checked separately. We never combine registry lookups, factory visits, or sample reviews into a single 'Verified' badge."
          />

          <div
            role="note"
            aria-label="Non-conflation rules"
            className="mt-10 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] p-5 sm:p-6"
          >
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#92400E]">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Five Non-Conflation Rules</span>
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-navy sm:text-[13px] md:grid-cols-2">
              {nonConflationRules.map((rule, index) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#92400E]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 Distinct Verification Statuses */}
      <section
        aria-label="Seven distinct verification statuses"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Status Definitions"
            title="The Seven Distinct Verification Statuses"
            description="Every buyer deliverable assigns statuses independently per verification dimension—making both confirmed facts and unassessed risks immediately visible."
          />

          <ol className="mt-10 space-y-5">
            {verificationStatuses.map((status, idx) => {
              const isNotChecked = status.id === "not-checked";
              return (
                <li
                  key={status.id}
                  id={status.id}
                  className="scroll-mt-24 overflow-hidden rounded-sm border border-border-strong bg-surface"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-warm-white px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-muted-slate">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-heading text-base font-semibold text-navy sm:text-lg">
                        {status.label}
                      </h2>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${
                        isNotChecked
                          ? "border-border-strong bg-slate-100 text-slate"
                          : "border-teal/40 bg-teal/5 text-teal-hover"
                      }`}
                    >
                      {isNotChecked ? (
                        <CircleDashed
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ClipboardCheck
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{status.label}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                        <ShieldCheck
                          className="h-3.5 w-3.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>What It Checks</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                        {status.whatItChecks}
                      </p>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                        <FileSearch
                          className="h-3.5 w-3.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>Typical Evidence</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-navy sm:text-[13px]">
                        {status.typicalEvidence}
                      </p>
                    </div>

                    <div className="border-l-2 border-l-amber-700 bg-[#FEF9EE]/70 p-5 sm:p-6 lg:border-l-0">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#92400E]">
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0 text-[#92400E]"
                          aria-hidden="true"
                        />
                        <span>What It Does Not Prove</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-navy sm:text-[13px]">
                        {status.whatItDoesNotProve}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Mandatory 5-Field Verification Label Specimen */}
      <section
        aria-label="Mandatory 5-field verification label specimen"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Mandatory Format"
                title="Five Required Fields on Every Verification Record"
                description="Whenever a status appears in a Supplier Qualification Report, Factory Visit Observation Report, or Comparison Matrix, it must carry all five fields below."
              />

              <ol className="mt-8 divide-y divide-border overflow-hidden rounded-sm border border-border-strong bg-surface">
                {mandatoryFields.map((field) => (
                  <li key={field.index} className="px-4 py-3.5 sm:px-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-teal">
                        {field.index}
                      </span>
                      <div>
                        <p className="font-heading text-sm font-semibold text-navy">
                          {field.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate">
                          {field.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-slate">
                Illustrative Verification Label Specimen
              </p>
              <VerificationLabelCard {...verificationSpecimen} />
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & External Accredited Testing */}
      <section
        aria-label="Supplier privacy and accredited testing boundary"
        className="border-b border-border bg-surface py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <article className="rounded-sm border border-border-strong bg-warm-white p-6">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
              <Lock className="h-4 w-4 text-teal" aria-hidden="true" />
              <span>Private Supplier Records</span>
            </p>
            <h2 className="mt-3 font-heading text-lg font-semibold text-navy">
              No Public Supplier Directory or Ratings
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
              Supplier profiles, observation notes, and commercial quotations
              remain private to the engaging buyer unless a clear commercial
              reason and explicit permission exist to share identifiable
              records.
            </p>
          </article>

          <article className="rounded-sm border border-border-strong bg-warm-white p-6">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
              <ShieldAlert
                className="h-4 w-4 text-[#92400E]"
                aria-hidden="true"
              />
              <span>External Laboratory Boundary</span>
            </p>
            <h2 className="mt-3 font-heading text-lg font-semibold text-navy">
              Accredited Testing Performed Externally
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
              The agency does not own or operate an accredited laboratory.
              Status 07 (Independent Testing Completed) is assigned strictly
              when an appointed external accredited inspection agency or NABL /
              ISO-17025 laboratory issues its official report.
            </p>
          </article>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-label="Inspect sample reports" className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              See It Applied in Practice
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Inspect how these labels appear on real report layouts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Browse all 6 watermarked sample procurement documents—including
              side-by-side comparison matrices and downloadable PDF/CSV
              specimens.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/sample-reports"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
            >
              <span>View Sample Reports</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              Submit a Sourcing Brief
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
