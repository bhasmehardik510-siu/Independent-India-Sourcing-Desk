import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Clock,
  Compass,
  Factory,
  FileSpreadsheet,
  FileText,
  IndianRupee,
  MapPin,
  PackageCheck,
  Scale,
  Search,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getActiveIndustries, getPlannedIndustries } from "@/config/industries";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Indian Buyers — National Sourcing (INR)",
  description:
    "Domestic buyer-side sourcing across Indian manufacturing clusters in INR. Supplier discovery, manufacturer evaluation, quotation comparisons, factory visits, RFQ and sample coordination.",
};

const domesticCapabilities = [
  {
    index: "01",
    title: "Domestic supplier discovery",
    detail:
      "Structured research and direct outreach across relevant Indian industrial hubs to identify manufacturers and primary converters matching your product specification.",
    icon: Search,
  },
  {
    index: "02",
    title: "Manufacturer evaluation",
    detail:
      "Public registration checks (GSTIN / MCA listings), stated equipment and capacity screening, and clear separation of direct factories from pure trading resellers.",
    icon: UserCheck,
  },
  {
    index: "03",
    title: "Supplier comparisons",
    detail:
      "Side-by-side matrices comparing unit prices in INR, MOQs, tooling setup, GST treatment, lead times, documentation status, and verification limits.",
    icon: FileSpreadsheet,
  },
  {
    index: "04",
    title: "Factory visits and checks",
    detail:
      "Checklist-based on-site observation visits recording visible machinery, active lines, storage conditions, and explicit gaps—within agreed travel budgets.",
    icon: Factory,
  },
  {
    index: "05",
    title: "RFQ coordination",
    detail:
      "Standardized Request for Quotation packs and a single clarification log so every shortlisted Indian manufacturer prices identical specifications.",
    icon: FileText,
  },
  {
    index: "06",
    title: "Sample coordination",
    detail:
      "Version-controlled pre-production sample tracking, dispatch logs, and consolidated buyer corrective feedback prior to bulk PO placement.",
    icon: PackageCheck,
  },
  {
    index: "07",
    title: "Commercial follow-up",
    detail:
      "Post-PO milestone tracking covering raw-material readiness, tooling setup, print/production progress, dispatch readiness, and specification change logs.",
    icon: ClipboardCheck,
  },
];

const domesticConcerns = [
  {
    index: "01",
    concern: "Supplier reliability",
    response:
      "We verify public business identity records separately from facility observations and documentation reviews, flagging gaps clearly under Not Assessed before you commit advance funds.",
  },
  {
    index: "02",
    concern: "Inconsistent quotations",
    response:
      "Shortlisted vendors receive one standardized RFQ specification sheet so rates, GST exclusions, tooling/die fees, and master-carton packing charges are normalized side by side in INR.",
  },
  {
    index: "03",
    concern: "Distance from manufacturing centres",
    response:
      "Coordinating from Nagpur across Maharashtra, Gujarat, Delhi-NCR, Tamil Nadu, and neighbouring clusters reduces repeated travel during early screening; any inter-city visit expenses are pre-approved first.",
  },
  {
    index: "04",
    concern: "Minimum order quantities (MOQs)",
    response:
      "We screen realistic production-run thresholds and tooling amortisation upfront—separating factories suited for pilot or lower-MOQ batches from high-volume converters.",
  },
  {
    index: "05",
    concern: "Delayed production",
    response:
      "Post-order milestone check-ins track raw-board/material arrival, setup dates, and schedule variances with timestamped supplier evidence logs rather than verbal assurances.",
  },
  {
    index: "06",
    concern: "Difficulty comparing manufacturers",
    response:
      "Deliverables use structured comparison matrices that keep verification status, documentation status, and commercial risk observations visible next to unit pricing.",
  },
  {
    index: "07",
    concern: "Need for additional or backup suppliers",
    response:
      "We qualify secondary domestic manufacturers against your active specification so single-vendor dependency can be reduced before peak-season disruptions occur.",
  },
];

const trackFacts = [
  {
    label: "Commercial Track",
    value: "Journey A — Domestic India (INR)",
  },
  {
    label: "Currency Framing",
    value: "INR unit quotes, tooling breakdowns & agency fees",
  },
  {
    label: "Contracting Party",
    value: "Direct PO & GST invoice between Buyer and Manufacturer",
  },
  {
    label: "Commission Policy",
    value: "Buyer-paid service fee; zero undisclosed rebates",
  },
];

export default function IndianBuyersPage() {
  const activeIndustries = getActiveIndustries();
  const plannedIndustries = getPlannedIndustries();

  return (
    <>
      {/* Hero */}
      <section
        aria-label="Indian buyers national sourcing overview"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
                <span className="h-px w-5 bg-teal" aria-hidden="true" />
                <span>Journey A · National Sourcing (INR)</span>
              </p>

              <h1 className="font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
                Structured Domestic Sourcing Across Indian Manufacturing Hubs
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                Buyer-side procurement representation for Indian brands, SMEs,
                and commercial buyers seeking direct, evaluated domestic
                manufacturers—scoped and compared transparently in INR.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact?type=national"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
                >
                  <span>Submit Your Requirement</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/sample-reports"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-warm-white"
                >
                  Review Sample Reports
                </Link>
              </div>
            </div>

            <aside
              aria-label="National sourcing track summary"
              className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  National Track Profile
                </p>
                <span className="inline-flex items-center gap-1 rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                  <IndianRupee className="h-3 w-3" aria-hidden="true" />
                  <span>INR</span>
                </span>
              </div>

              <dl className="divide-y divide-border text-sm">
                {trackFacts.map((fact) => (
                  <div key={fact.label} className="py-3.5 last:pb-0">
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-slate">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-medium leading-snug text-navy">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <div className="mt-10 border-t border-border pt-6">
            <ul className="grid grid-cols-1 gap-4 text-xs text-slate sm:grid-cols-3">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  Operated from{" "}
                  <strong className="font-semibold text-navy">
                    Nagpur, Maharashtra
                  </strong>{" "}
                  covering domestic industrial clusters
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    No resale or mark-up:
                  </strong>{" "}
                  buyer purchases directly from manufacturer
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>{siteConfig.responseCommitment}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        aria-label="Domestic sourcing capabilities"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Scope of Support"
              title="What We Handle for Indian Buyers"
              description="Seven practical domestic sourcing workstreams tailored for businesses commissioning custom packaging, bulk food/agricultural inputs, or qualifying backup manufacturers in India."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>See all 10 modular services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
            {domesticCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.index}
                  className="flex flex-col bg-warm-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-muted-slate">
                      {item.index}
                    </span>
                    <Icon
                      className="h-4 w-4 text-teal"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-4 font-heading text-base font-semibold text-navy">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {item.detail}
                  </p>
                </article>
              );
            })}
            <article className="flex flex-col justify-between bg-navy p-5 text-warm-white sm:p-6">
              <div>
                <Compass
                  className="h-5 w-5 text-teal-200"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-heading text-base font-semibold text-warm-white">
                  Modular, not all-or-nothing
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  Engage only for quote comparison and screening, or scope
                  through sample approval, factory visits, and post-PO tracking.
                </p>
              </div>
              <Link
                href="/how-we-work"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-teal-200 underline-offset-4 hover:text-white hover:underline"
              >
                <span>View 10-stage workflow</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Domestic Buyer Concerns */}
      <section
        aria-label="Domestic buyer concerns addressed"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Practical Friction Points"
            title="Domestic Buyer Concerns We Address"
            description="Sourcing within India still carries real operational risk—distance to clusters, mismatched specs, variable quote formats, and single-vendor bottlenecks."
          />

          <div className="mt-10 overflow-hidden rounded-sm border border-border-strong bg-surface">
            <div className="hidden grid-cols-12 border-b border-border-strong bg-warm-white px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate md:grid">
              <div className="col-span-4">Common Concern</div>
              <div className="col-span-8">How the Desk Addresses It</div>
            </div>
            <ol className="divide-y divide-border">
              {domesticConcerns.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-1 gap-2 px-5 py-4 sm:px-6 sm:py-5 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="flex items-start gap-3 md:col-span-4">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-teal">
                      {item.index}
                    </span>
                    <h3 className="font-heading text-sm font-semibold text-navy sm:text-[15px]">
                      {item.concern}
                    </h3>
                  </div>
                  <p className="pl-7 text-xs leading-relaxed text-slate sm:text-sm md:col-span-8 md:pl-0">
                    {item.response}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Co-Active Focus Categories */}
      <section
        aria-label="Co-active focus categories"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Initial Focus Sectors"
              title="Co-Active Categories for Domestic Sourcing"
              description="We concentrate on two co-active categories first so screening checklists and qualification notes reflect real product requirements."
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate">
              {activeIndustries.length} Active · {plannedIndustries.length}{" "}
              Planned Inactive
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {activeIndustries.map((category) => (
              <article
                key={category.id}
                className="flex flex-col rounded-sm border border-border-strong bg-warm-white p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                  <h3 className="font-heading text-lg font-semibold text-navy">
                    {category.name}
                  </h3>
                  <span className="shrink-0 rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                    Co-Active
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate">
                  {category.summary}
                </p>

                <div className="mt-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                    Typical Products
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-navy">
                    {category.typicalProducts.map((product) => (
                      <li key={product} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-teal"
                          aria-hidden="true"
                        />
                        <span>{product}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {category.notes && (
                  <p className="mt-5 border-t border-border pt-3 text-xs leading-relaxed text-muted-slate">
                    {category.notes}
                  </p>
                )}
              </article>
            ))}
          </div>

          <p className="mt-5 rounded-sm border border-border bg-warm-white px-4 py-3 text-xs leading-relaxed text-muted-slate">
            <strong className="font-medium text-navy">
              Other product categories:
            </strong>{" "}
            {plannedIndustries.map((item) => item.name).join(", ")} remain
            planned future sectors and are not actively claimed today. Non-core
            domestic enquiries may be screened solely for initial feasibility on
            a case-by-case basis.
          </p>
        </div>
      </section>

      {/* Commercial Framing (INR) */}
      <section
        aria-label="Commercial model and INR fee framing"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-sm border border-border-strong bg-surface p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                INR Commercial Framing
              </p>
              <h2 className="mt-2 font-heading text-xl font-semibold text-navy sm:text-2xl">
                Transparent Domestic Scoping — No Hidden Commissions
              </h2>

              <blockquote className="mt-5 border-l-2 border-l-teal pl-4 text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                {siteConfig.noHiddenCommissionStatement}
              </blockquote>

              <p className="mt-5 text-sm leading-relaxed text-slate">
                {siteConfig.pricingStatement}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-muted-slate">
                For Indian buyers, professional service fees are scoped and
                quoted in INR before substantive work starts. Product purchase
                payments, GST invoices, tooling ownership, and freight remain a
                direct commercial transaction between you and your chosen
                manufacturer. Any third-party sample fees, courier charges,
                inter-city travel, or NABL / ISO-17025 lab testing fees are
                approved in writing first.
              </p>
            </div>

            <aside className="flex flex-col justify-between gap-6 rounded-sm border border-border-strong bg-surface p-6 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                  <Scale className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>Verification &amp; Payment Discipline</span>
                </p>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate sm:text-[13px]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      GST checks confirm active registration only—never factory
                      ownership or product quality.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      The agency never holds, escrows, or passes through INR
                      product purchase funds.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      You approve every supplier shortlist, sample, and final
                      purchase order.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-2 border-t border-border pt-4 text-xs font-medium">
                <Link
                  href="/supplier-verification"
                  className="inline-flex items-center gap-1.5 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>Read how we check suppliers</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-1.5 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>Inspect the 10-stage workflow &amp; payment flow</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-label="Submit domestic requirement" className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Start Journey A · National Sourcing
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Share your domestic requirement in INR terms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Submit product specs, target MOQ, delivery city, and timeline
              using our text-only National Sourcing Brief.{" "}
              {siteConfig.responseCommitment}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact?type=national"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
            >
              <span>Submit Your Requirement</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/international-buyers"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              International Buyers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
