import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProvisionalBanner } from "@/components/ui/ProvisionalBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Stop-Work Policy (Provisional)",
  description:
    "Provisional refund and stop-work policy detailing agreed scopes, milestone work accounting, pre-approved expenses, unsuccessful-search reporting, and why unconditional full refunds are not offered.",
};

export default function RefundAndStopWorkPolicyPage() {
  return (
    <>
      <section className="border-b border-border bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate"
          >
            <Link
              href="/"
              className="transition-colors hover:text-teal-hover hover:underline underline-offset-4"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="text-navy" aria-current="page">
              Refund &amp; Stop-Work Policy
            </span>
          </nav>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
            Policy Document · Provisional Draft
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Refund &amp; Stop-Work Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">
            How engagement milestones, incurred expenses, paused searches, and
            cases where no suitable supplier is identified are reconciled
            transparently.
          </p>

          <ProvisionalBanner
            className="mt-6"
            detail="Provisional policy framework pending professional legal review. Exact fee schedules, refund calculation formulas, tax treatment (GST/invoicing), and cancellation notice periods are governed strictly by each signed client service agreement."
          />

          <dl className="mt-6 grid grid-cols-1 gap-4 rounded-sm border border-border-strong bg-surface p-4 text-xs sm:grid-cols-3 sm:p-5">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-slate">
                Operating Desk
              </dt>
              <dd className="mt-1 font-medium text-navy">
                {siteConfig.brandName}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-slate">
                Location
              </dt>
              <dd className="mt-1 font-medium text-navy">
                {siteConfig.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-slate">
                Entity Status
              </dt>
              <dd className="mt-1 text-slate">{siteConfig.legalName}</dd>
            </div>
          </dl>
        </div>
      </section>

      <article className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <section aria-label="Scope agreed before start">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              1. Scope &amp; Search Period Agreed Before Start
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              {siteConfig.pricingStatement} Before any fee-bearing work begins,
              the product specification, included service modules, deliverables,
              estimated search period, milestone fee splits, and approval gates
              are agreed in writing.
            </p>
          </section>

          <section aria-label="No unconditional full refund">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              2. Work Completed &amp; No Unconditional Full Refunds
            </h2>
            <p className="mt-3 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] px-4 py-3.5 text-sm leading-relaxed text-navy">
              <strong>No Unconditional Full Refund Policy:</strong> Once
              substantive research, outreach, verification, or coordination work
              has commenced, there is{" "}
              <strong>no unconditional full refund regardless of work done</strong>
              . Fees reflect professional time and documented procurement work
              performed—not a guaranteed commercial purchase outcome.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              If an engagement pauses or terminates early, completed stages and
              substantive work performed up to the stop-work date are accounted
              for against documented deliverables, outreach logs, and written
              status records.
            </p>
          </section>

          <section aria-label="Pre-approved non-recoverable expenses">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              3. Pre-Approved Non-Recoverable Expenses
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Third-party pass-through costs are approved in advance by the
              buyer and documented with supporting receipts or invoices. Once
              incurred or committed, non-recoverable third-party expenses are
              not refundable by {siteConfig.brandName}, including:
            </p>
            <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
              <li>
                Supplier sample charges, prototypes, custom dies, printing
                plates, or tooling setup costs.
              </li>
              <li>
                Domestic or international courier, customs, and sample-handling
                charges.
              </li>
              <li>
                Independent accredited third-party laboratory testing (e.g.,
                NABL / ISO-17025) or external inspection agency fees.
              </li>
              <li>
                Pre-approved factory visit travel, accommodation, and local
                transit costs.
              </li>
            </ul>
          </section>

          <section aria-label="If no suitable supplier is found">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              4. Outcome if No Suitable Supplier Is Found
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Sourcing cannot force Indian manufacturers to accept unrealistic
              target pricing, unviable MOQs, or unsupported technical
              specifications. If structured discovery concludes that{" "}
              <strong>no suitable supplier</strong> meets the agreed brief:
            </p>
            <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
              <li>
                We deliver a clear written status report summarizing search
                criteria, manufacturers approached, documented rejection or
                mismatch reasons, and practical options (such as MOQ, material,
                or volume adjustments).
              </li>
              <li>
                We do not manufacture weak matches merely to close a shortlist.
              </li>
              <li>
                Any <strong>unearned fees</strong> covering uncommenced
                downstream stages are reconciled and refunded or credited
                strictly in accordance with the signed service agreement.
              </li>
            </ul>
          </section>

          <section aria-label="Stop-work conditions">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              5. Stop-Work Conditions &amp; Reconciliation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Either party may issue a written <strong>stop-work</strong> notice
              subject to the signed service agreement. Common stop-work triggers
              include:
            </p>
            <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
              <li>
                Buyer request to pause, cancel, or redirect sourcing priorities.
              </li>
              <li>
                Material changes to product specification, destination market,
                or budget after discovery has begun.
              </li>
              <li>
                Prolonged non-response preventing progression past an agreed
                approval gate.
              </li>
              <li>
                Discovery of compliance, safety, misrepresentation, sanctions,
                or conflict-of-interest issues that prevent responsible
                continuation.
              </li>
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Upon stop-work, work ceases, a final status log and expense
              reconciliation are issued in writing, and any eligible{" "}
              <strong>unearned fees</strong> are settled strictly per the signed
              agreement. To discuss scope questions before engaging, reach us
              via{" "}
              <Link
                href="/contact"
                className="font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                /contact
              </Link>
              .
            </p>
          </section>
        </div>
      </article>

      <section className="bg-warm-white py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
            <Link
              href="/legal/privacy-policy"
              className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-and-conditions"
              className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/legal/confidentiality-and-conflict-policy"
              className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
            >
              Confidentiality &amp; Conflict Policy
            </Link>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
