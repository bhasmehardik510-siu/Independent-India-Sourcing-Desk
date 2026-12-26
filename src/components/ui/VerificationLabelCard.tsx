import { AlertCircle, CircleDashed, ClipboardCheck, Info } from "lucide-react";
import type { VerificationStatusLabel } from "@/data/verification";

export interface VerificationLabelCardProps {
  supplierLabel: string;
  status: VerificationStatusLabel | string;
  dateChecked: string;
  evidenceSource: string;
  assessmentScope: string;
  outstandingInformation: string;
  illustrativeNote?: string;
  className?: string;
}

export function VerificationLabelCard({
  supplierLabel,
  status,
  dateChecked,
  evidenceSource,
  assessmentScope,
  outstandingInformation,
  illustrativeNote,
  className,
}: VerificationLabelCardProps) {
  const isNotChecked = status.trim().toLowerCase() === "not checked";

  return (
    <article
      className={[
        "overflow-hidden rounded-sm border border-border-strong bg-surface",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border bg-warm-white px-5 py-4">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-slate">
            Verification Record
          </p>
          <h3 className="mt-1 font-heading text-base font-semibold text-navy">
            {supplierLabel}
          </h3>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${
            isNotChecked
              ? "border-border-strong bg-slate-100 text-slate"
              : "border-teal/40 bg-teal/5 text-teal-hover"
          }`}
        >
          {isNotChecked ? (
            <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{status}</span>
        </span>
      </div>

      <dl className="divide-y divide-border text-sm">
        <div className="grid grid-cols-1 gap-1.5 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
          <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-slate sm:pt-0.5">
            Status
          </dt>
          <dd className="text-navy">
            <span className="font-mono text-xs font-medium">{status}</span>
            <span className="mt-0.5 block text-xs text-muted-slate">
              Reported as a single assessment dimension — never combined into a
              blanket verification badge.
            </span>
          </dd>
        </div>

        <div className="grid grid-cols-1 gap-1.5 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
          <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-slate sm:pt-0.5">
            Date Checked
          </dt>
          <dd className="font-mono text-xs text-navy sm:pt-0.5">
            {dateChecked}
          </dd>
        </div>

        <div className="grid grid-cols-1 gap-1.5 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
          <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-slate sm:pt-0.5">
            Evidence / Source
          </dt>
          <dd className="leading-relaxed text-slate">{evidenceSource}</dd>
        </div>

        <div className="grid grid-cols-1 gap-1.5 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
          <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-slate sm:pt-0.5">
            Assessment Scope
          </dt>
          <dd className="leading-relaxed text-slate">{assessmentScope}</dd>
        </div>

        <div className="grid grid-cols-1 gap-1.5 border-l-2 border-l-amber-700 bg-[#FEF9EE] px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
          <dt className="flex items-start gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#92400E] sm:pt-0.5">
            <AlertCircle
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>Not Assessed / Outstanding</span>
          </dt>
          <dd className="leading-relaxed text-navy">
            {outstandingInformation}
          </dd>
        </div>
      </dl>

      {illustrativeNote && (
        <div className="flex items-start gap-2 border-t border-border bg-warm-white px-5 py-3 text-xs leading-relaxed text-muted-slate">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-slate"
            aria-hidden="true"
          />
          <p>{illustrativeNote}</p>
        </div>
      )}
    </article>
  );
}
