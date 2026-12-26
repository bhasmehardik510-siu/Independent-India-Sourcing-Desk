import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProvisionalBanner } from "@/components/ui/ProvisionalBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Confidentiality & Conflict-of-Interest Policy (Provisional)",
  description:
    "Provisional policy covering buyer drawing confidentiality, need-to-know supplier sharing, NDA terms, secure channels, One-Principal-Per-Transaction rule, and zero hidden supplier commissions.",
};

export default function ConfidentialityAndConflictPolicyPage() {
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
              Confidentiality &amp; Conflict Policy
            </span>
          </nav>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
            Policy Document · Provisional Draft
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Confidentiality &amp; Conflict-of-Interest Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">
            How buyer drawings, specifications, and pricing targets are
            protected—and how {siteConfig.brandName} prevents conflicted
            supplier recommendations.
          </p>

          <ProvisionalBanner
            className="mt-6"
            detail="Provisional policy draft pending legal review. Enforceable non-disclosure obligations, IP ownership clauses, and exclusivity terms require execution of an individual written NDA and client service agreement reviewed by qualified legal counsel."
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
          <section aria-label="Buyer drawings and specs confidentiality">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              1. Protection of Buyer Drawings, Specifications &amp; Commercial Briefs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Product drawings, CAD files, packaging artwork, formulations,
              target unit budgets, supplier shortlists, and internal commercial
              plans shared with {siteConfig.brandName} are treated as
              confidential client information. They are never published in
              marketing materials, sample reports, or case studies without
              explicit prior written permission.
            </p>
          </section>

          <section aria-label="Need-to-know supplier sharing">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              2. Limited Need-to-Know Supplier Sharing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              During early supplier discovery, we use anonymised specification
              summaries (dimensions, material class, rough volume bands) to test
              manufacturing fit without exposing buyer brand identity or full IP
              packages. Detailed drawings and artwork are shared with
              shortlisted manufacturers strictly on a{" "}
              <strong>need-to-know</strong> basis and only after buyer approval.
            </p>
          </section>

          <section aria-label="NDA availability">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              3. Mutual NDA Availability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Mutual Non-Disclosure Agreements (NDAs) are available prior to
              exchanging sensitive technical documentation, subject to written
              agreement by both parties on practical terms and jurisdiction.
              Where appropriate, shortlisted manufacturers may also be asked to
              sign buyer-approved confidentiality terms directly before full
              artwork or tooling drawings are released.
            </p>
          </section>

          <section aria-label="Secure channel handling">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              4. Secure-Channel Handling (No Unrestricted Public Uploads)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              This website provides <strong>no unrestricted public file upload</strong>{" "}
              endpoint. Initial Sourcing Briefs collect structured text summaries
              only. Once an enquiry is acknowledged, proprietary files are
              exchanged through controlled, mutually agreed channels with
              restricted recipient access.
            </p>
          </section>

          <section aria-label="One-Principal-Per-Transaction conflict policy">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              5. One-Principal-Per-Transaction Rule
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              We follow a strict <strong>One-Principal-Per-Transaction</strong>{" "}
              rule. On any individual sourcing mandate or transaction,{" "}
              {siteConfig.brandName} represents only the appointed buyer—never
              both the buyer and the competing factory simultaneously. If any
              potential competing brief, prior supplier relationship, or
              material conflict arises, we disclose it before accepting the
              mandate or decline the engagement.
            </p>
          </section>

          <section aria-label="No hidden commission policy">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              6. No-Hidden-Commission Policy
            </h2>
            <div className="mt-3 rounded-sm border border-border-strong border-l-4 border-l-teal bg-warm-white p-5">
              <p className="text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                {siteConfig.noHiddenCommissionStatement}
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Because buyers contract with and pay factories directly—and
              receive original supplier quotations—there is no room for hidden
              invoice mark-ups, undisclosed kickbacks, or commission-steered
              shortlists.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              To raise a confidentiality question or report a suspected conflict
              of interest, contact us via{" "}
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
              href="/legal/refund-and-stop-work-policy"
              className="text-teal-hover underline-offset-4 hover:text-navy hover:underline"
            >
              Refund &amp; Stop-Work Policy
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
