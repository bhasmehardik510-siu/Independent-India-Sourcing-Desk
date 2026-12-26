import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Scale,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getActiveIndustries,
  getPlannedIndustries,
} from "@/config/industries";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About — Nagpur Operating Base & Independent Model",
  description:
    "Why our buyer-side India sourcing desk exists, how we avoid supplier commissions, our Nagpur operating base, honest early-stage founder disclosure, active sector focus, and operating boundaries.",
};

const operatingPrinciples = [
  {
    index: "01",
    title: "Evidence before labels",
    detail:
      "We record exactly what was checked, when it was checked, the source used, the scope assessed, and what remains unassessed—instead of applying a blanket 'verified' badge.",
    icon: ShieldCheck,
  },
  {
    index: "02",
    title: "One principal per transaction",
    detail:
      "We act strictly on the buyer side for a given engagement, paid by the appointed client for agreed services, with zero undisclosed supplier commissions or rebates.",
    icon: Scale,
  },
  {
    index: "03",
    title: "Direct factory contracting",
    detail:
      "Buyers contract with and pay the chosen manufacturer directly. We do not hide factory invoices, hold product funds, or insert trading mark-ups.",
    icon: ClipboardCheck,
  },
  {
    index: "04",
    title: "Plain limits on capability",
    detail:
      "When specialized inspection, food-safety, chemical, or structural testing is required, we coordinate external accredited third parties rather than claiming in-house authority we do not hold.",
    icon: UserCheck,
  },
];

const whenNotToHire = [
  "You need standard off-the-shelf or retail products readily available through ordinary wholesale channels.",
  "You already work with reliable Indian manufacturers delivering consistent quality, pricing, and lead times.",
  "You are looking for free, unscreened supplier phone lists or raw directory exports rather than scoped evaluation.",
  "You expect guaranteed rock-bottom pricing, guaranteed factory acceptance of very small runs, or guaranteed commercial orders.",
  "You need a merchant exporter, importer of record, customs broker, food business operator, or accredited laboratory—we do not act in those roles.",
];

export default function AboutPage() {
  const activeIndustries = getActiveIndustries();
  const plannedIndustries = getPlannedIndustries();

  return (
    <>
      {/* Hero */}
      <section
        aria-label="About the sourcing desk"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeader
                as="h1"
                eyebrow={`About · ${siteConfig.location}`}
                title="An Independent, Buyer-Side Sourcing Desk Built on Documentation"
                description="We exist to help Indian and international buyers navigate Indian manufacturing clusters with structured discovery, normalized quotation comparisons, and honest verification records—without trading mark-ups or hidden supplier commissions."
              />
            </div>

            <aside
              aria-label="Desk snapshot"
              className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6 lg:col-span-5"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                Desk Snapshot
              </p>
              <dl className="mt-4 space-y-3.5 text-xs sm:text-[13px]">
                <div className="border-b border-border pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                    Operating Base
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-medium text-navy">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.location}</span>
                  </dd>
                </div>
                <div className="border-b border-border pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                    Commercial Role
                  </dt>
                  <dd className="mt-1 leading-relaxed text-navy">
                    {siteConfig.agencyRoleBoundary}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                    Entity Status
                  </dt>
                  <dd className="mt-1 leading-relaxed text-slate">
                    {siteConfig.legalName}. {siteConfig.registrationNotice}.
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Why We Exist & Independent Business Model */}
      <section
        aria-label="Why the agency exists and business model"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionHeader
                eyebrow="Why This Desk Exists"
                title="Closing Information Gaps Without Hidden Incentives"
              />
              <p className="text-sm leading-relaxed text-slate sm:text-[15px]">
                Distant buyers—whether domestic brands purchasing across Indian
                states or overseas businesses sourcing from India—face a
                familiar problem. Online directories blend direct factories with
                trading intermediaries, generic &ldquo;verified&rdquo; ticks
                conceal what was actually checked, and supplier quotations
                rarely share identical material, tax, or Incoterm assumptions.
              </p>
              <p className="text-sm leading-relaxed text-slate sm:text-[15px]">
                {siteConfig.brandName} was built to handle the unglamorous
                legwork that makes sourcing decisions defensible: separating
                manufacturers from traders, writing structured RFQs, normalizing
                quotes line by line, logging sample revisions, and recording
                factual observations alongside clear outstanding gaps.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-sm border border-border-strong bg-warm-white p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                  Fee &amp; Conflict-of-Interest Statement
                </p>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                  {siteConfig.noHiddenCommissionStatement}
                </p>
              </div>
              <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  Engagement Scoping Basis
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {siteConfig.pricingStatement}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
                  <Link
                    href="/services"
                    className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                  >
                    Explore 10 service modules
                  </Link>
                  <Link
                    href="/legal/confidentiality-and-conflict-policy"
                    className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                  >
                    Read conflict-of-interest policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section
        aria-label="Operating principles"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Operate"
            title="Four Commitments Behind Every Deliverable"
            description="Every brief, supplier check, and comparison sheet follows consistent documentation and independence rules."
          />

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
            {operatingPrinciples.map((principle) => {
              const Icon = principle.icon;
              return (
                <div key={principle.index} className="bg-surface p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-teal-hover">
                      {principle.index}
                    </span>
                    <Icon
                      className="h-4 w-4 text-navy"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-semibold text-navy">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {principle.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder & Operating Structure (Honest disclosure, non-headline) */}
      <section
        id="founder-structure"
        aria-label="Founder & Operating Structure"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Plain Disclosure"
                title="Founder & Operating Structure"
                description="Commercial credibility starts with accurate representation—never inflated team sizes, fictional branch offices, or invented track records."
              />
            </div>

            <div className="space-y-4 rounded-sm border border-border-strong bg-warm-white p-6 sm:p-7 lg:col-span-7">
              <p className="text-sm leading-relaxed text-navy sm:text-[15px]">
                {siteConfig.brandName} is a founder-led, early-stage sourcing
                business operating out of Nagpur, Maharashtra, India. The
                founder is a second-year university student building this
                procurement desk with a disciplined, documentation-first
                approach—focusing on structured research, transparent supplier
                screening, clear communication, and direct client
                accountability.
              </p>
              <p className="text-sm leading-relaxed text-slate sm:text-[15px]">
                We do not claim decades of corporate employment, a large
                headcount, regional branch offices, or an inventory of past
                client case studies that do not exist. Where an engagement
                requires specialized engineering audits, accredited product
                testing, phytosanitary checks, customs clearance, or legal
                compliance review, we state that boundary upfront and coordinate
                independent accredited laboratories or licensed external
                professionals at pre-approved buyer cost.
              </p>
              <p className="border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-muted-slate">
                Base: {siteConfig.location} · Track 01 (Buyer-Side Sourcing)
                Active · {siteConfig.responseCommitment}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Are Today */}
      <section
        id="where-we-are-today"
        aria-label="Where we are today"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Current Scope & Focus"
            title="Where We Are Today"
            description="We are deliberately concentrating our initial workflow depth on two co-active categories before activating broader industrial coverage."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Active categories */}
            <div className="space-y-4 lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                Co-Active Launch Categories ({activeIndustries.length})
              </p>
              {activeIndustries.map((industry) => (
                <div
                  key={industry.id}
                  className="rounded-sm border border-border-strong border-l-4 border-l-teal bg-surface p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold text-navy">
                      {industry.name}
                    </h3>
                    <span className="shrink-0 rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                      Active
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {industry.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Planned categories */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                Planned Expansion Categories ({plannedIndustries.length})
              </p>
              <div className="mt-4 rounded-sm border border-border-strong bg-surface p-5">
                <p className="text-xs leading-relaxed text-slate sm:text-[13px]">
                  The sectors below are planned future areas and are{" "}
                  <strong>not</strong> currently represented as active focus
                  categories. Exploratory briefs outside our active focus
                  undergo strict feasibility screening before any engagement is
                  accepted.
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {plannedIndustries.map((industry) => (
                    <li
                      key={industry.id}
                      className="flex items-center justify-between gap-2 rounded-sm border border-border bg-warm-white px-3 py-2 text-xs text-navy"
                    >
                      <span className="font-medium">{industry.name}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-muted-slate">
                        Planned
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* When Not to Hire Us */}
      <section
        id="when-not-to-hire-us"
        aria-label="When not to hire us"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Fit Check"
                title="When Not to Hire Us"
                description="Declining poor-fit engagements saves both sides time and avoids misaligned expectations."
              />
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-3">
                {whenNotToHire.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-sm border border-border bg-warm-white px-4 py-3.5 text-sm leading-relaxed text-slate"
                  >
                    <Ban
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#92400E]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted-slate">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <p>
                  If your brief does fit—and you want documented Indian supplier
                  discovery, structured RFQ normalization, and candid status
                  reporting—start with a scoped enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Entity Transparency Strip */}
      <section className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Direct Enquiries
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Share your requirement for an honest feasibility review
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {siteConfig.responseCommitment} Email:{" "}
              {siteConfig.contactEmailDisplay}. Phone: {siteConfig.phoneDisplay}.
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
