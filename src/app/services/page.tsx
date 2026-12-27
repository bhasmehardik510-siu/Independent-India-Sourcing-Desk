import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardCheck,
  Receipt,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { servicesCatalogue } from "@/config/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services Catalogue — 10 Modular Sourcing Services",
  description:
    "Complete 10-service buyer-side sourcing catalogue detailing inclusions, deliverables, exclusions, specialist performers, and third-party expense notes without fabricated fixed pricing.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Services catalogue introduction"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow={`Services Catalogue · ${servicesCatalogue.length} Modules`}
            title="Modular Buyer-Side Sourcing Services"
            description="We lead with focused supplier search, identity checks, and normalized quote comparison—while downstream qualification, sampling, factory visits, and external inspection coordination are scoped separately when required."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6 lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                Uniform Engagement Scoping Statement
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                {siteConfig.pricingStatement}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-slate">
                We do not publish generic fixed fee tables. Fees are quoted in
                writing once your product brief, category scope, verification
                depth, and destination requirements are confirmed.
              </p>
            </div>

            <div
              role="note"
              aria-label="Laboratory and certification boundary disclosure"
              className="rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] p-5 sm:p-6 lg:col-span-5"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#92400E]">
                <AlertTriangle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Testing &amp; Certification Disclosure</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-navy sm:text-[13px]">
                The agency does <strong>not</strong> own or operate an
                accredited laboratory and is not a product certifying body.
                Chemical, microbiological, structural, or regulatory testing is
                performed by independent accredited third-party laboratories
                (e.g., NABL / ISO-17025) at pre-approved buyer cost.
              </p>
            </div>
          </div>

          {/* Quick Jump Index */}
          <nav
            aria-label="Jump to service module"
            className="mt-8 rounded-sm border border-border bg-surface p-4 sm:p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              Jump to Service Module
            </p>
            <ol className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2 lg:grid-cols-5">
              {servicesCatalogue.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="inline-flex items-baseline gap-2 text-navy transition-colors hover:text-teal-hover hover:underline underline-offset-4"
                  >
                    <span className="font-mono text-[11px] text-teal">
                      {String(service.number).padStart(2, "0")}
                    </span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Complete 10-Service Catalogue */}
      <section
        aria-label="Complete list of 10 sourcing services"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {servicesCatalogue.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 overflow-hidden rounded-sm border border-border-strong bg-surface"
            >
              {/* Service Header */}
              <div className="flex flex-col gap-3 border-b border-border bg-warm-white px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
                <div className="max-w-3xl">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                    Service {String(service.number).padStart(2, "0")} /{" "}
                    {servicesCatalogue.length}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold text-navy sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {service.summary}
                  </p>
                </div>
                <span className="inline-flex shrink-0 self-start rounded-sm border border-border-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-slate">
                  {service.tier === "core"
                    ? "Core Launch Service"
                    : "Extended · Scoped When Required"}
                </span>
              </div>

              {/* 3 Primary Detail Columns */}
              <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                <div className="p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-navy">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>What It Includes</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {service.includes.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-teal"
                          aria-hidden="true"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-navy">
                    <ClipboardCheck
                      className="h-3.5 w-3.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>What the Buyer Receives</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-navy sm:text-[13px]">
                    {service.buyerReceives.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-navy"
                          aria-hidden="true"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-warm-white/60 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#92400E]">
                    <Ban
                      className="h-3.5 w-3.5 shrink-0 text-[#92400E]"
                      aria-hidden="true"
                    />
                    <span>What It Does Not Include</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {service.excludes.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#92400E]"
                          aria-hidden="true"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specialist & Expenses Footer Row */}
              <div className="grid grid-cols-1 divide-y divide-border border-t border-border bg-warm-white md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="px-5 py-4 sm:px-6">
                  <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                    <Users
                      className="h-3.5 w-3.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>Who Performs Specialist Work</span>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy sm:text-[13px]">
                    {service.specialistPerformer}
                  </p>
                </div>

                <div className="px-5 py-4 sm:px-6">
                  <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                    <Receipt
                      className="h-3.5 w-3.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>Additional Expenses Note</span>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {service.additionalExpensesNote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Commercial Independence Note */}
      <section
        aria-label="Fee basis and independence"
        className="border-b border-border bg-warm-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-sm border border-border-strong bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                Commercial Basis
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-navy">
                {siteConfig.noHiddenCommissionStatement}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-slate">
                {siteConfig.pricingStatement} Completed milestone work and
                pre-approved third-party actuals incurred are non-refundable;
                see our{" "}
                <Link
                  href="/legal/refund-and-stop-work-policy"
                  className="font-medium text-teal-hover underline-offset-2 hover:text-navy hover:underline"
                >
                  Refund &amp; Stop-Work Policy
                </Link>
                .
              </p>
            </div>
            <Link
              href="/sample-reports"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-border-strong bg-warm-white px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-surface"
            >
              <span>See Sample Deliverables</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-label="Request a scoped quote" className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Scope Your Requirement
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Tell us which service modules fit your sourcing stage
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
              href="/how-we-work"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              View 10-Stage Process
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
