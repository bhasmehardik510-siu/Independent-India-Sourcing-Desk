import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Ban,
  Building,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Factory,
  FileSearch,
  FileSpreadsheet,
  FileText,
  Lock,
  MapPin,
  PackageCheck,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { AudiencePathways } from "@/components/home/AudiencePathways";
import { IndependenceComparison } from "@/components/home/IndependenceComparison";
import { SampleComparisonPreview } from "@/components/home/SampleComparisonPreview";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PaymentFlowDiagram } from "@/components/ui/PaymentFlowDiagram";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VerificationLabelCard } from "@/components/ui/VerificationLabelCard";
import { getActiveIndustries, getPlannedIndustries } from "@/config/industries";
import { servicesCatalogue } from "@/config/services";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/faqs";
import {
  nonConflationRules,
  verificationSpecimen,
  verificationStatuses,
} from "@/data/verification";
import { workflowStages } from "@/data/workflow";

const coreFunctions = [
  {
    index: "01",
    tier: "Core Focus",
    title: "Supplier identification",
    detail:
      "Structured desk research and outreach across Indian manufacturing clusters to surface direct factories.",
    icon: Search,
  },
  {
    index: "02",
    tier: "Core Focus",
    title: "Supplier screening",
    detail:
      "Public registration checks (such as GSTIN or MCA listings), MOQ fit, and initial responsiveness review.",
    icon: FileSearch,
  },
  {
    index: "03",
    tier: "Extended",
    title: "Manufacturer qualification",
    detail:
      "Documentary review of stated equipment, capacity, quality records, and explicit unassessed gaps.",
    icon: UserCheck,
  },
  {
    index: "04",
    tier: "Core Focus",
    title: "RFQ coordination",
    detail:
      "Uniform RFQ packs and a single clarification log so shortlisted bidders quote identical specs.",
    icon: FileText,
  },
  {
    index: "05",
    tier: "Core Focus",
    title: "Quotation comparisons",
    detail:
      "Normalized comparisons exposing unit prices, tooling setup, exclusions, GST, and Incoterm gaps.",
    icon: FileSpreadsheet,
  },
  {
    index: "06",
    tier: "Extended",
    title: "Factory assessments",
    detail:
      "Checklist-based on-site facility observations distinguishing visible facts from unverified claims.",
    icon: Factory,
  },
  {
    index: "07",
    tier: "Extended",
    title: "Sample coordination",
    detail:
      "Version-controlled sample tracking, dispatch references, and consolidated buyer revision logs.",
    icon: PackageCheck,
  },
  {
    index: "08",
    tier: "Extended",
    title: "Production follow-up",
    detail:
      "Post-PO milestone tracking, progress evidence logs, and specification change documentation.",
    icon: Activity,
  },
];

const disqualificationPoints = [
  {
    index: "01",
    title: "Standard retail or off-the-shelf items",
    detail:
      "Ready-to-buy consumer products available through ordinary wholesale or retail distributors rarely justify structured sourcing representation.",
  },
  {
    index: "02",
    title: "Buyers with reliable existing suppliers",
    detail:
      "If your current manufacturers already deliver consistent quality, pricing, and lead times, there is no reason to pay for duplicate discovery.",
  },
  {
    index: "03",
    title: "Free supplier contact-list seekers",
    detail:
      "We do not sell or hand out raw, unscreened directory lists. Our work covers scoped evaluation, verification labels, and coordination.",
  },
  {
    index: "04",
    title: "Requirements outside qualified categories",
    detail:
      "Printing & Packaging and Food & Agriculture are our co-active launch categories. Other sectors are declined unless agreed as exploratory feasibility screening.",
  },
  {
    index: "05",
    title: "Expectations of guaranteed lowest prices or POs",
    detail:
      "We cannot guarantee rock-bottom market pricing, force a manufacturer to accept small runs, or guarantee commercial order execution.",
  },
];

const curatedHomeFaqIds = [
  "indian-and-international-buyers",
  "not-manufacturer-or-reseller",
  "no-hidden-commissions",
  "how-fees-are-quoted",
  "who-pays-manufacturer",
  "what-verified-means",
  "confidentiality-and-drawings",
  "if-no-suitable-supplier-found",
];

const heroSteps = [
  { step: "01", label: "Find & check Indian factories" },
  { step: "02", label: "Compare normalized quotes" },
  { step: "03", label: "You contract & pay direct" },
];

const currentStageFacts = [
  {
    label: "Operating Stage",
    title: "Founder-Led, Early-Stage Desk",
    detail:
      "An independent early-stage sourcing operation without fabricated branch offices, inflated supplier counts, or invented case studies.",
  },
  {
    label: "Base Location",
    title: "Nagpur, Maharashtra, India",
    detail:
      "Coordinating domestic INR and cross-border sourcing enquiries from our Nagpur operating base across relevant Indian industrial clusters.",
  },
  {
    label: "Focused Launch Scope",
    title: "Starting One Category at a Time",
    detail:
      "Starting with Printing & Packaging and Food & Agriculture, establishing initial supplier evaluation records carefully before expanding further.",
  },
  {
    label: "External Testing",
    title: "Independent Specialists When Required",
    detail:
      "When required, we will arrange external accredited inspection agencies or NABL / ISO-17025 laboratories under separate buyer-approved appointments.",
  },
];

export default function HomePage() {
  const activeIndustries = getActiveIndustries();
  const plannedIndustries = getPlannedIndustries();
  const curatedFaqs = curatedHomeFaqIds
    .map((id) => faqItems.find((item) => item.id === id))
    .filter((item): item is (typeof faqItems)[number] => Boolean(item));

  return (
    <>
      {/* Section B: Hero */}
      <section
        id="hero"
        aria-label="Hero"
        className="border-b border-border bg-warm-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="animate-hero-enter lg:col-span-6">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
                <span className="h-px w-5 bg-teal" aria-hidden="true" />
                <span>India Sourcing &amp; Procurement · Nagpur</span>
              </p>

              <h1 className="font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
                Find the Right Indian Manufacturers. Make Better Sourcing
                Decisions.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                We help Indian and international businesses discover, evaluate
                and coordinate suitable manufacturers and suppliers across
                India.
              </p>

              <ul
                aria-label="Primary sourcing focus"
                className="mt-5 flex flex-wrap gap-2"
              >
                <li className="rounded-sm border border-border-strong bg-surface px-3 py-1 font-mono text-[11px] font-medium text-navy">
                  Printing &amp; Packaging
                </li>
                <li className="rounded-sm border border-border-strong bg-surface px-3 py-1 font-mono text-[11px] font-medium text-navy">
                  Food &amp; Agriculture
                </li>
                <li className="rounded-sm border border-teal/40 bg-teal/5 px-3 py-1 font-mono text-[11px] font-medium text-teal-hover">
                  Direct Factory Buying · No Middleman Mark-Ups
                </li>
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-teal-hover"
                >
                  <span>Submit a Sourcing Brief</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/how-we-work"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-warm-white"
                >
                  Explore Our Process
                </Link>
              </div>
            </div>

            <aside
              aria-label="Sourcing operations overview"
              className="animate-hero-enter-delay overflow-hidden rounded-sm border border-border-strong bg-surface shadow-sm lg:col-span-6"
            >
              <div className="relative border-b border-border">
                <Image
                  src="/images/hero-manufacturing.jpg"
                  alt="Indian packaging manufacturing inspection table with corrugated cartons, die-cut board sheets, digital calipers, and technical specification checklist"
                  width={1280}
                  height={720}
                  priority
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-navy px-4 py-2.5 text-warm-white sm:px-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-300">
                    Buyer-Side Factory Discovery, Checks &amp; Quote Comparison
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {heroSteps.map((item) => (
                  <div key={item.step} className="p-4">
                    <p className="font-mono text-[11px] font-semibold text-teal">
                      {item.step}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-navy">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="mt-10 border-t border-border pt-6">
            <ul className="grid grid-cols-1 gap-4 text-xs text-slate sm:grid-cols-2 lg:grid-cols-4">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    Nagpur, Maharashtra
                  </strong>{" "}
                  operating base
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Scale
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    Buyer-side only
                  </strong>{" "}
                  procurement representation
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Building
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    Domestic &amp; Global
                  </strong>{" "}
                  Indian (INR) &amp; overseas buyers
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    Response commitment:
                  </strong>{" "}
                  2 working days acknowledgement
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section C: Two Audience Pathways */}
      <AudiencePathways />

      {/* Section D: What We Do & Co-Active Categories */}
      <section
        id="what-we-do"
        aria-label="What we do and active focus categories"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Core Capabilities"
              title="What We Do"
              description="We lead with focused supplier search, identity & capability checks, and normalized quote comparison—with downstream sample, factory visit, and external inspection coordination arranged separately when required."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>
                View all {servicesCatalogue.length} modular services
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <MotionReveal delayMs={40}>
            <div className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
              {coreFunctions.map((fn) => {
                const Icon = fn.icon;
                return (
                  <div
                    key={fn.index}
                    className="flex flex-col bg-surface p-5 transition-colors duration-150 hover:bg-warm-white/60 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-muted-slate">
                        {fn.index} · {fn.tier}
                      </span>
                      <Icon
                        className="h-4 w-4 text-teal"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-semibold text-navy">
                      {fn.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                      {fn.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </MotionReveal>

          <p className="mt-3 text-xs text-muted-slate">
            Additional modules in the{" "}
            <Link
              href="/services"
              className="font-medium text-teal-hover underline-offset-2 hover:text-navy hover:underline"
            >
              full services catalogue
            </Link>{" "}
            cover independent inspection coordination and post-order supplier
            performance tracking.
          </p>

          <div className="mt-14 border-t border-border pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal">
                  Co-Active Initial Focus Categories
                </p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-navy sm:text-2xl">
                  Two Qualified Launch Sectors
                </h3>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-slate">
                {activeIndustries.length} Active · {plannedIndustries.length}{" "}
                Planned Inactive
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {activeIndustries.map((category, idx) => (
                <MotionReveal key={category.id} delayMs={idx * 80} className="flex">
                  <article className="card-interactive flex w-full flex-col overflow-hidden rounded-sm border border-border-strong bg-surface">
                    {category.image && (
                      <div className="border-b border-border bg-warm-white">
                        <Image
                          src={category.image.src}
                          alt={category.image.alt}
                          width={1280}
                          height={720}
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                        <h4 className="font-heading text-lg font-semibold text-navy">
                          {category.name}
                        </h4>
                        <span className="shrink-0 rounded-sm border border-teal/40 bg-teal/5 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                          Co-Active
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate">
                        {category.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-navy">
                        {category.typicalProducts.slice(0, 3).map((product) => (
                          <li key={product} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-teal"
                              aria-hidden="true"
                            />
                            <span>{product}</span>
                          </li>
                        ))}
                      </ul>
                      {category.notes && (
                        <p className="mt-auto border-t border-border pt-3 text-xs leading-relaxed text-muted-slate">
                          {category.notes}
                        </p>
                      )}
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>

            <p className="mt-5 rounded-sm border border-border bg-surface px-4 py-3 text-xs leading-relaxed text-muted-slate">
              <strong className="font-medium text-navy">
                Expansion discipline:
              </strong>{" "}
              {plannedIndustries.length} planned expansion categories (
              {plannedIndustries.map((item) => item.name).join(", ")}) remain
              inactive until dedicated qualification and verification protocols
              are in place. We do not claim active sector expertise outside our
              co-active categories.
            </p>
          </div>
        </div>
      </section>

      {/* Section E: 10-Stage Process */}
      <section
        id="our-process"
        aria-label="Our 10-stage sourcing process"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="10-Stage Workflow"
              title="Our Process and Buyer Approval Gates"
              description="Every stage ends with a concrete deliverable and an explicit buyer decision gate—so suppliers are never selected or contracted without documented sign-off."
            />
            <Link
              href="/how-we-work"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>View full process &amp; 4-party matrix</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <MotionReveal delayMs={60}>
            <ol className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-5">
              {workflowStages.map((stage) => (
                <li
                  key={stage.id}
                  className="flex flex-col gap-4 bg-warm-white p-5 transition-colors duration-150 hover:bg-surface"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-teal">
                        {String(stage.stageNumber).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                        Stage {stage.stageNumber}/10
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-sm font-semibold leading-snug text-navy">
                      {stage.title}
                    </h3>
                  </div>

                  <div className="mt-auto border-t border-border pt-3">
                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate">
                      <ShieldCheck
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-teal-hover">
                          Gate:{" "}
                        </strong>
                        {stage.approvalGate}
                      </span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </MotionReveal>
        </div>
      </section>

      {/* Section F: Supplier Verification */}
      <section
        id="supplier-verification"
        aria-label="Supplier verification framework"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Verification Framework"
              title="Seven Distinct Statuses — Zero Blanket Badges"
              description="Each verification dimension is reported separately with its check date, evidence source, assessment scope, and unassessed gaps."
            />
            <Link
              href="/supplier-verification"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>Read verification rules</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <MotionReveal delayMs={60}>
            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <ol className="divide-y divide-border overflow-hidden rounded-sm border border-border-strong bg-surface">
                {verificationStatuses.map((status, idx) => (
                  <li key={status.id} className="px-4 py-3.5 sm:px-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[11px] font-medium text-muted-slate">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-navy">
                          {status.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate">
                          {status.whatItChecks}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <aside
                aria-label="Key non-conflation rule"
                className="rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] p-4 sm:p-5"
              >
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#92400E]">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Non-Conflation Rule</span>
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-navy">
                  {nonConflationRules.slice(0, 3).map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 bg-[#92400E]"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            <div className="lg:col-span-6">
              <VerificationLabelCard {...verificationSpecimen} />
            </div>
          </div>
          </MotionReveal>
        </div>
      </section>

      {/* Section G: Sample Comparison Report */}
      <SampleComparisonPreview />

      {/* Section H: Why Use an Independent Sourcing Agency? */}
      <IndependenceComparison />

      {/* Section I: Commercial Transparency */}
      <section
        id="commercial-transparency"
        aria-label="Commercial transparency and payment safety"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Fees, Confidentiality & Payment Safety"
            title="Commercial Transparency"
            description="Clear separation between buyer-paid agency service fees and direct manufacturer payments removes hidden mark-ups and conflicted incentives."
          />

          <MotionReveal delayMs={60}>
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-sm border border-border-strong bg-warm-white p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                  Buyer-Paid Service Model
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-navy">
                  No Hidden Commissions. No Fake Fixed Rates.
                </h3>

                <blockquote className="mt-5 border-l-2 border-l-teal pl-4 text-sm leading-relaxed font-medium text-navy sm:text-[15px]">
                  {siteConfig.noHiddenCommissionStatement}
                </blockquote>

                <p className="mt-5 text-sm leading-relaxed text-slate">
                  {siteConfig.pricingStatement}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-slate">
                Third-party expenses—such as sample fees, printing dies,
                inter-city travel, courier charges, or external accredited lab
                testing—are disclosed in advance and incurred only upon written
                buyer approval.
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <article className="flex-1 rounded-sm border border-border-strong bg-surface p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                  <Lock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Confidentiality &amp; NDA</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  The website accepts structured text descriptions only—no
                  public file upload dropzone. Sensitive drawings, formulations,
                  or artwork are exchanged after acknowledgement via controlled
                  channels and under mutual NDA terms where agreed prior to
                  supplier sharing.
                </p>
                <Link
                  href="/legal/confidentiality-and-conflict-policy"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>Read confidentiality policy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>

              <article className="flex-1 rounded-sm border border-border-strong bg-surface p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                  <Scale className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Stop-Work &amp; Refund Summary</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  We do not promise unconditional full refunds once substantive
                  work starts. Completed milestone work and pre-approved
                  third-party costs incurred are non-refundable, while
                  uncommenced stages are reconciled transparently in writing.
                </p>
                <Link
                  href="/legal/refund-and-stop-work-policy"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                >
                  <span>Read refund &amp; stop-work policy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
          </MotionReveal>

          <MotionReveal delayMs={100} className="mt-8">
            <PaymentFlowDiagram />
          </MotionReveal>
        </div>
      </section>

      {/* Section J: When Not to Hire Us */}
      <section
        id="when-not-to-hire-us"
        aria-label="When not to hire us"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Honest Fit Check"
                title="When Not to Hire Us"
                description="Structured buyer-side sourcing takes disciplined time and fee commitment. If any of these five situations describes your requirement, we are not the right fit."
              />
            </div>

          <MotionReveal delayMs={60} className="lg:col-span-7">
            <ol className="divide-y divide-border overflow-hidden rounded-sm border border-border-strong bg-surface">
              {disqualificationPoints.map((item) => (
                <li
                  key={item.index}
                  className="flex items-start gap-4 px-5 py-4 sm:px-6 sm:py-5"
                >
                  <div className="flex shrink-0 items-center gap-2 pt-0.5">
                    <span className="font-mono text-xs font-semibold text-muted-slate">
                      {item.index}
                    </span>
                    <Ban
                      className="h-4 w-4 text-muted-slate"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-sm font-semibold text-navy sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section K: Where We Are Today */}
      <section
        id="where-we-are-today"
        aria-label="Where we are today"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Stage Disclosure"
                title="Where We Are Today"
                description="Procurement trust starts with accurate representation. We state our actual operating stage plainly rather than inventing offices, scale, or historical volumes."
              />
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline"
              >
                <span>Read more about the Nagpur desk</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <MotionReveal delayMs={60} className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2">
                {currentStageFacts.map((fact) => (
                  <div key={fact.label} className="bg-warm-white p-5 sm:p-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-hover">
                      {fact.label}
                    </p>
                    <h3 className="mt-2 font-heading text-base font-semibold text-navy">
                      {fact.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                      {fact.detail}
                    </p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section L: FAQs */}
      <section
        id="faqs"
        aria-label="Frequently asked questions"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Key Questions"
              title="Frequently Asked Questions"
              description="Direct answers on domestic and international tracks, non-reseller boundaries, verification statuses, fees, confidentiality, and unsuccessful searches."
            />
            <Link
              href="/faqs"
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline lg:self-end"
            >
              <span>View all {faqItems.length} FAQs</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-border overflow-hidden rounded-sm border border-border-strong bg-surface">
            {curatedFaqs.map((faq) => (
              <details key={faq.id} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-warm-white sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-heading text-sm font-semibold text-navy sm:text-[15px]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-slate transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-border bg-warm-white/60 px-5 py-4 text-sm leading-relaxed text-slate sm:px-6 sm:pb-5">
                  <p className="max-w-4xl">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section M: Final CTA (directly before SiteFooter) */}
      <section
        id="final-cta"
        aria-label="Submit a sourcing brief"
        className="bg-navy py-16 text-warm-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-300">
                <ClipboardCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                <span>Start a Sourcing Enquiry</span>
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold leading-[1.2] tracking-tight text-warm-white sm:text-3xl">
                Submit a Structured Sourcing Brief for India
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Share your product requirement, approximate volume, and delivery
                pathway—domestic INR or international export.{" "}
                {siteConfig.responseCommitment}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400">
                Buyer-paid service fees · Zero hidden supplier commissions ·
                Direct-to-manufacturer payment
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
              >
                <span>Submit a Sourcing Brief</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <div className="flex items-center justify-center gap-4 text-xs text-slate-300 sm:flex-col sm:items-start sm:gap-1.5 sm:pl-2">
                <Link
                  href="/contact?type=national"
                  className="underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Indian Buyers (INR) Brief
                </Link>
                <Link
                  href="/contact?type=international"
                  className="underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  International Buyers Brief
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
