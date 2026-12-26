import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProvisionalBanner } from "@/components/ui/ProvisionalBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions (Provisional)",
  description:
    "Provisional terms covering independent buyer-side agency scope, non-formation prior to signed agreement, non-exporter and non-lab boundaries, and Indian regulatory compliance responsibilities.",
};

export default function TermsAndConditionsPage() {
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
              Terms &amp; Conditions
            </span>
          </nav>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
            Policy Document · Provisional Draft
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">
            General website terms and operating boundaries governing enquiries
            submitted to {siteConfig.brandName}.
          </p>

          <ProvisionalBanner
            className="mt-6"
            detail="These terms are provisional website copy. Formal commercial agreements, governing law, dispute jurisdiction, indemnity, and limitation-of-liability clauses must be drafted and reviewed by qualified legal counsel prior to commercial execution."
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
          <section aria-label="Scope of agency">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              1. Independent Buyer-Side Agency Scope
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              {siteConfig.brandName} operates exclusively as an independent
              buyer-side sourcing and procurement representation agency.{" "}
              {siteConfig.noHiddenCommissionStatement}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              {siteConfig.pricingStatement} All professional deliverables,
              timelines, and third-party pass-through costs are defined solely
              in the individual written service agreement executed for an
              engagement.
            </p>
          </section>

          <section aria-label="No agency relationship on enquiry">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              2. No Agency Relationship Created by Website Enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Browsing this website, downloading sample comparison reports, or
              submitting a Sourcing Brief via{" "}
              <Link
                href="/contact"
                className="font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                /contact
              </Link>{" "}
              <strong>does not create an agency relationship</strong>,
              fiduciary duty, exclusivity commitment, or binding procurement
              mandate. An engagement commences only once a written scope of work
              and service agreement have been signed by both parties and any
              agreed starting milestone is fulfilled.
            </p>
          </section>

          <section aria-label="Explicit non-roles and boundaries">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              3. Explicit Non-Roles &amp; Statutory Boundaries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              {siteConfig.agencyRoleBoundary}
            </p>
            <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
              <li>
                <strong>Not a Manufacturer or Reseller:</strong> We do not own
                factories, hold inventory, manufacture products, or resell goods
                on our own invoice.
              </li>
              <li>
                <strong>Not an Exporter or Importer of Record:</strong> We do
                not act as Exporter of Record, Importer of Record, merchant
                exporter, customs broker, or freight forwarder.
              </li>
              <li>
                <strong>Not a Food Business Operator (FBO):</strong> In Food
                &amp; Agriculture engagements, we do not handle, store, process,
                or sell food products and are not an FBO.
              </li>
              <li>
                <strong>Not an Accredited Laboratory or Certifier:</strong> We
                do not operate an accredited testing laboratory or issue
                product, safety, or regulatory certifications. Technical testing
                is executed by independent accredited third-party laboratories.
              </li>
            </ul>
          </section>

          <section aria-label="Direct manufacturer contracting">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              4. Direct-to-Manufacturer Contracts &amp; Payments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Buyers contract directly with their chosen manufacturer and pay
              product purchase funds directly to that manufacturer. The buyer
              remains the final commercial decision-maker responsible for
              vetting purchase order clauses, warranties, IP rights, and payment
              terms with their own legal counsel.
            </p>
          </section>

          <section aria-label="Indian regulatory compliance disclaimer">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              5. Regulatory Compliance &amp; Overseas Sourcing Notice
            </h2>
            <p className="mt-3 rounded-sm border border-[#E5C98B] border-l-4 border-l-[#92400E] bg-[#FEF9EE] px-4 py-3.5 text-sm leading-relaxed text-navy">
              <strong>Important:</strong> Engaging an agency or sourcing goods
              for buyers outside India{" "}
              <strong>
                does not create a universal exemption from Indian regulatory
                compliance
              </strong>
              —nor from destination-country customs, product-safety, labelling,
              BIS, FSSAI, tax, or import licensing requirements. Statutory
              compliance remains the responsibility of the transacting buyer,
              manufacturer, and licensed external specialists.
            </p>
          </section>

          <section aria-label="Informational content and verification limits">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              6. Sample Reports, Knowledge Centre &amp; Verification Limits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Sample reports published on this site use fictional supplier data
              for format illustration only. Knowledge Centre guides are general
              informational references and do not constitute legal, tax,
              customs, or regulatory advice. Supplier verification notes reflect
              factual point-in-time checks with explicitly documented scope,
              source, and unassessed gaps—never blanket guarantees of future
              production quality, solvency, or compliance.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Questions regarding these terms may be sent through our{" "}
              <Link
                href="/contact"
                className="font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                Sourcing Brief / Contact page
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
              href="/legal/refund-and-stop-work-policy"
              className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
            >
              Refund &amp; Stop-Work Policy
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
