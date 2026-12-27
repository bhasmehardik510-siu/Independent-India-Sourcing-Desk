import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Clock,
  Factory,
  FileSearch,
  FileSpreadsheet,
  FileText,
  Globe,
  MapPin,
  MessageSquare,
  PackageCheck,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getActiveIndustries, getPlannedIndustries } from "@/config/industries";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "International Buyers — India Sourcing Representation",
  description:
    "India-based buyer-side sourcing representation for overseas companies. Supplier verification, factory capability assessments, RFQ normalization, sample coordination, and strict non-exporter boundaries.",
};

const internationalCapabilities = [
  {
    index: "01",
    title: "Supplier identification",
    detail:
      "Mapping Indian manufacturing clusters to surface direct factories and primary processors matching export-grade specs rather than generic directory traders.",
    icon: Search,
  },
  {
    index: "02",
    title: "Manufacturer screening",
    detail:
      "Public registration cross-checks (GSTIN, MCA, IEC/FSSAI records where applicable), contact verification, and initial MOQ and export-readiness screening.",
    icon: FileSearch,
  },
  {
    index: "03",
    title: "Factory capability assessments",
    detail:
      "Reviewing stated machinery, shift capacity, and in-house vs. outsourced steps alongside announced checklist-based site observation visits where scoped.",
    icon: Factory,
  },
  {
    index: "04",
    title: "RFQ management",
    detail:
      "Issuing uniform specification packs and tracking clarification logs so all shortlisted bidders quote identical materials, tolerances, and packaging assumptions.",
    icon: FileText,
  },
  {
    index: "05",
    title: "Incoterms quote normalization",
    detail:
      "Separating Ex-Works, FOB, inland haulage, tooling, palletisation, and packing assumptions onto an apples-to-apples matrix before commercial commitment.",
    icon: FileSpreadsheet,
  },
  {
    index: "06",
    title: "Sample coordination",
    detail:
      "Tracking pre-production sample versions, dimensional notes, courier dispatch references, and revision feedback between your team and Indian factories.",
    icon: PackageCheck,
  },
  {
    index: "07",
    title: "Production follow-up",
    detail:
      "Structured post-PO milestone check-ins with timestamped supplier evidence logs and written specification change records prior to shipment readiness.",
    icon: Activity,
  },
  {
    index: "08",
    title: "Local communication",
    detail:
      "Time-zone aligned India-side follow-up clarifying specification questions, regional holiday schedules, documentation requests, and dispatch updates.",
    icon: MessageSquare,
  },
];

const internationalConcerns = [
  {
    index: "01",
    concern: "Real Indian manufacturers vs. traders",
    response:
      "Every candidate is flagged transparently based on observed premises, equipment lists, and stated processes so you know whether you are evaluating a primary factory or a merchant exporter.",
  },
  {
    index: "02",
    concern: "Supplier verification",
    response:
      "We apply seven distinct verification statuses—never collapsing a GST lookup or document review into a blanket 'verified' label. Gaps stay explicitly marked Not Assessed.",
  },
  {
    index: "03",
    concern: "Language and communication differences",
    response:
      "Structured written RFQs, single clarification logs, and clear Nagpur-desk follow-ups reduce misunderstandings around material grades, packing counts, and tolerances.",
  },
  {
    index: "04",
    concern: "Product specification differences",
    response:
      "Board GSM, flute specs, agricultural grades, and labelling tolerances are locked into uniform RFQ docs and version-tracked physical samples before bulk ordering.",
  },
  {
    index: "05",
    concern: "Factory access",
    response:
      "When scoped, we conduct announced observation visits within feasible hubs or coordinate independent local inspectors—documenting observed facts and clear visit limitations.",
  },
  {
    index: "06",
    concern: "Quality-documentation availability",
    response:
      "We collect and review supplier-submitted certificates and process records and, when required, will arrange external NABL / ISO-17025 accredited lab testing whenever chemical, microbiological, or physical testing is required.",
  },
  {
    index: "07",
    concern: "Shipment coordination boundaries",
    response:
      "We track supplier packing readiness and hand-off dates, but do not act as exporter, freight forwarder, or customs broker. Licensed logistics and CHA partners handle export/import clearance directly with you and the manufacturer.",
  },
  {
    index: "08",
    concern: "Commercial transparency",
    response:
      "The agency is paid directly by you under agreed scope. Product funds flow directly from you to the manufacturer's verified legal business bank account with zero hidden commissions.",
  },
];

const trackFacts = [
  {
    label: "Commercial Track",
    value: "Journey B — International Sourcing",
  },
  {
    label: "Operating Base",
    value: "Nagpur, Maharashtra, India (IST)",
  },
  {
    label: "Export / Customs Role",
    value: "NOT an exporter, IOR, customs broker, or forwarder",
  },
  {
    label: "Contracting & Payment",
    value: "Direct Buyer ↔ Manufacturer contract & bank transfer",
  },
];

export default function InternationalBuyersPage() {
  const activeIndustries = getActiveIndustries();
  const plannedIndustries = getPlannedIndustries();

  return (
    <>
      {/* Hero */}
      <section
        aria-label="International buyers India sourcing overview"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
                <span className="h-px w-5 bg-teal" aria-hidden="true" />
                <span>Journey B · International Sourcing</span>
              </p>

              <h1 className="font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
                India-Based Sourcing Representation for Overseas Buyers
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                Independent buyer-side representation on the ground in India—
                helping international companies identify real manufacturers,
                separate documented facts from sales claims, normalize RFQ
                assumptions, and coordinate samples and production follow-ups.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact?type=international"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
                >
                  <span>Start Your India Sourcing Enquiry</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/supplier-verification"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-warm-white"
                >
                  How We Check Suppliers
                </Link>
              </div>
            </div>

            <aside
              aria-label="International sourcing track summary"
              className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  International Track Profile
                </p>
                <span className="inline-flex items-center gap-1 rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                  <Globe className="h-3 w-3" aria-hidden="true" />
                  <span>Cross-Border</span>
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

          {/* Explicit Non-Exporter / Non-Importer Legal Boundary */}
          <div
            role="note"
            aria-label="Non-exporter and customs boundary notice"
            className="mt-10 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] p-5 sm:p-6"
          >
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#92400E]">
              <AlertTriangle
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>Explicit Trade, Export &amp; Customs Boundary</span>
            </p>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy">
              The agency is NOT an exporter, importer of record, customs broker,
              or freight forwarder.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#78350F] sm:text-[13px]">
              Buyer and manufacturer contract directly and clear shipments
              directly or through independently appointed freight forwarders,
              customs house agents (CHAs), and customs brokers.{" "}
              {siteConfig.agencyRoleBoundary}
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        aria-label="India-based representation capabilities"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="On-the-Ground Scope"
              title="India-Based Sourcing Representation"
              description="Eight structured representation functions supporting cross-border procurement teams evaluating Indian manufacturing partners."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>Inspect all 10 modular services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
            {internationalCapabilities.map((fn) => {
              const Icon = fn.icon;
              return (
                <article
                  key={fn.index}
                  className="flex flex-col bg-warm-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-muted-slate">
                      {fn.index}
                    </span>
                    <Icon
                      className="h-4 w-4 text-teal"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-4 font-heading text-base font-semibold text-navy">
                    {fn.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {fn.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* International Buyer Concerns */}
      <section
        aria-label="International buyer concerns addressed"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Cross-Border Risk Discipline"
            title="Key International Buyer Concerns Addressed"
            description="Every overseas sourcing engagement separates commercial coordination from specialist testing, legal certification, and export logistics."
          />

          <div className="mt-10 overflow-hidden rounded-sm border border-border-strong bg-surface">
            <div className="hidden grid-cols-12 border-b border-border-strong bg-warm-white px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate md:grid">
              <div className="col-span-4">Cross-Border Concern</div>
              <div className="col-span-8">Operating Approach &amp; Boundary</div>
            </div>
            <ol className="divide-y divide-border">
              {internationalConcerns.map((item) => (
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

      {/* Categories & Commercial Model */}
      <section
        aria-label="Active focus sectors and cross-border commercial terms"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                Co-Active Launch Categories
              </p>
              <h2 className="mt-2 font-heading text-xl font-semibold text-navy sm:text-2xl">
                Focused India Sector Coverage
              </h2>

              <div className="mt-6 space-y-4">
                {activeIndustries.map((category) => (
                  <article
                    key={category.id}
                    className="rounded-sm border border-border-strong bg-warm-white p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-base font-semibold text-navy">
                        {category.name}
                      </h3>
                      <span className="rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                        Co-Active
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                      {category.summary}
                    </p>
                    {category.notes && (
                      <p className="mt-3 flex items-start gap-2 border-t border-border pt-2.5 text-xs text-muted-slate">
                        <ShieldAlert
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#92400E]"
                          aria-hidden="true"
                        />
                        <span>{category.notes}</span>
                      </p>
                    )}
                  </article>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-slate">
                Planned future sectors ({plannedIndustries.length}:{" "}
                {plannedIndustries.map((item) => item.name).join(", ")}) remain
                inactive today. Destination import compliance and regulatory
                certifications remain the buyer&apos;s and licensed
                specialists&apos; responsibility.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-sm border border-border-strong bg-warm-white p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                  Commercial &amp; Contractual Separation
                </p>
                <h2 className="mt-2 font-heading text-xl font-semibold text-navy sm:text-2xl">
                  Direct Contracts, Transparent Scoping
                </h2>

                <blockquote className="mt-5 border-l-2 border-l-teal pl-4 text-sm font-medium leading-relaxed text-navy">
                  {siteConfig.noHiddenCommissionStatement}
                </blockquote>

                <p className="mt-4 text-sm leading-relaxed text-slate">
                  {siteConfig.pricingStatement}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Purchase orders, proforma invoices, Incoterms (e.g.,
                      Ex-Works or FOB), and product payments occur strictly
                      between you and the Indian manufacturer.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      External inspection agencies, NABL / ISO-17025 labs,
                      freight forwarders, and customs brokers are appointed
                      separately under buyer approval.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Operated from {siteConfig.location}. No overseas branch
                      offices or invented regional representatives.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-xs font-medium">
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-1 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>4-party arrangement matrix</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/sample-reports"
                  className="inline-flex items-center gap-1 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>View 6 sample reports</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/knowledge-centre"
                  className="inline-flex items-center gap-1 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>India procurement guides</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-label="Start international India sourcing enquiry" className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Journey B · Response within 2 working days</span>
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Share your India sourcing brief and target Incoterms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Provide product specifications, target volumes, destination
              country, and compliance notes through our structured text-only
              International Sourcing Brief.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact?type=international"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
            >
              <span>Start Your India Sourcing Enquiry</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/indian-buyers"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              Indian Buyers (INR)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
