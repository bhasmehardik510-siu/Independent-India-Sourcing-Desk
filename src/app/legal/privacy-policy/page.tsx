import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProvisionalBanner } from "@/components/ui/ProvisionalBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy (Provisional)",
  description:
    "Provisional privacy policy outlining data collected in sourcing briefs, purpose limitation, non-disclosure to third-party marketers, restricted access, and buyer drawing confidentiality.",
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </span>
          </nav>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-teal">
            Policy Document · Provisional Draft
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">
            How {siteConfig.brandName} handles business enquiry details,
            sourcing briefs, and technical information submitted through this
            website.
          </p>

          <ProvisionalBanner
            className="mt-6"
            detail="This draft outlines intended operational data-handling practices only. Final statutory notices (including applicable Indian data protection disclosures, retention schedules, and grievance officer details) must be reviewed and approved by qualified legal counsel prior to commercial launch."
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
          <section aria-label="Information collected">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              1. Data Collected in Sourcing Briefs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              When you submit a domestic (INR) or international enquiry through
              our Sourcing Brief form, we collect only structured business and
              contact fields submitted directly by you:
            </p>
            <ul className="mt-3 space-y-2 rounded-sm border border-border bg-warm-white px-5 py-4 text-sm leading-relaxed text-slate">
              <li>
                Contact details such as name, role, business/company name,
                email address, and optional telephone or messaging handle.
              </li>
              <li>
                Enquiry track (Indian National INR or International Export),
                product category, text-only technical description, target
                quantities, delivery state or destination country, and timeline
                notes.
              </li>
              <li>
                Basic technical request metadata (such as submission timestamp
                and transient anti-spam/rate-limit signals) used solely to
                prevent automated abuse.
              </li>
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              This website does not operate an unrestricted public file-upload
              form. Please do not enter payment-card credentials, government ID
              numbers, or sensitive personal data into the initial enquiry box.
            </p>
          </section>

          <section aria-label="Purpose limitation">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              2. Purpose Limitation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              We apply strict <strong>purpose limitation</strong>: enquiry data
              is used solely to review sourcing feasibility, acknowledge your
              brief ({siteConfig.responseCommitment.replace(/\.$/, "").toLowerCase()}), prepare a
              scoped quotation, communicate about an active or requested
              engagement, and maintain essential operational records or comply
              with lawful obligations.
            </p>
          </section>

          <section aria-label="Non-disclosure to third-party marketers">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              3. Non-Disclosure to Third-Party Marketers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              We do <strong>not</strong> sell, rent, trade, or disclose buyer
              contact details, product requirements, or sourcing briefs to{" "}
              <strong>third-party marketers</strong>, lead brokers, advertising
              networks, or unrelated directories.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Information is shared with third parties only in two narrow
              operational situations: (a) essential infrastructure providers
              (such as web hosting or email delivery systems) strictly required
              to transmit and store enquiries, and (b) shortlisted Indian
              manufacturers or accredited specialists on a need-to-know basis
              within an agreed sourcing scope.
            </p>
          </section>

          <section aria-label="Restricted access and security">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              4. Restricted Access &amp; Safeguards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Submitted briefs are held under{" "}
              <strong>restricted access</strong> limited to the founder and any
              authorised personnel or specialist strictly required to evaluate
              or execute your enquiry. We use reasonable administrative and
              technical safeguards proportionate to an early-stage business,
              though no internet transmission or storage system can be
              guaranteed 100% impervious to unauthorized access.
            </p>
          </section>

          <section aria-label="Buyer drawings and NDA confidentiality">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              5. Buyer Drawings, Formulations &amp; NDA Confidentiality
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Proprietary CAD drawings, die-lines, artwork, formulas, and target
              pricing should only be exchanged after initial brief
              acknowledgement through agreed controlled channels. Where
              required, mutual confidentiality or <strong>NDA</strong> terms may
              be executed prior to receiving sensitive files or forwarding
              redacted specifications to shortlisted factories. See our{" "}
              <Link
                href="/legal/confidentiality-and-conflict-policy"
                className="font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                Confidentiality &amp; Conflict Policy
              </Link>{" "}
              for full handling rules.
            </p>
          </section>

          <section aria-label="Retention and requests">
            <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
              6. Retention, Correction &amp; Deletion Requests
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
              Enquiry records are retained only as long as reasonably required
              to respond to your request, manage an active engagement, or meet
              applicable legal and accounting record requirements. You may
              request access to, correction of, or deletion of your submitted
              contact details at any time by reaching us via the{" "}
              <Link
                href="/contact"
                className="font-medium text-teal-hover underline-offset-4 hover:text-navy hover:underline"
              >
                Sourcing Brief / Contact page
              </Link>
              .
            </p>
            <p className="mt-3 font-mono text-xs text-muted-slate">
              Contact channel: {siteConfig.contactEmailDisplay} ·{" "}
              {siteConfig.location} · {siteConfig.registrationNotice}
            </p>
          </section>
        </div>
      </article>

      <section className="bg-warm-white py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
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
