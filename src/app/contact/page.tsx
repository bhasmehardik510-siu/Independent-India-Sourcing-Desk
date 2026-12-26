import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
} from "lucide-react";
import {
  EnquiryPortal,
  EnquiryPortalFallback,
} from "@/components/forms/EnquiryPortal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Submit a Sourcing Brief",
  description:
    "Submit a text-only National (INR) or International sourcing brief to our Nagpur, India buyer-side procurement desk. No hidden supplier commissions. Acknowledgement within two working days.",
};

const intakeSteps = [
  {
    index: "01",
    title: "Initial review",
    detail:
      "We read your requirement against active focus categories (Printing & Packaging, Food & Agriculture) or evaluate exploratory feasibility.",
  },
  {
    index: "02",
    title: "Clarification & NDA option",
    detail:
      "If drawings, CAD files, or sensitive specs are needed, we coordinate secure NDA-aligned exchange channels after screening.",
  },
  {
    index: "03",
    title: "Written scope proposal",
    detail:
      "Before any paid sourcing work begins, you receive a written scope, fee quotation, and service agreement for approval.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Submit a sourcing brief introduction"
        className="border-b border-border bg-warm-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Sourcing Brief Portal"
            title="Submit a Sourcing Brief"
            description="Choose the domestic (India / INR) or international buyer track below. Both forms are text-only—no file uploads—so initial scoping stays concise and confidential."
          />

          <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 text-xs text-slate sm:grid-cols-3">
            <li className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>{siteConfig.responseCommitment}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>
                Operated from{" "}
                <strong className="font-semibold text-navy">
                  {siteConfig.location}
                </strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock
                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>
                Proprietary drawings/CAD shared only after screening &amp; NDA
                setup
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Main Portal + Sidebar */}
      <section
        aria-label="Dual sourcing brief forms"
        className="bg-warm-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Suspense fallback={<EnquiryPortalFallback />}>
                <EnquiryPortal />
              </Suspense>
            </div>

            <aside
              aria-label="Desk information and boundaries"
              className="space-y-6 lg:sticky lg:top-24 lg:col-span-4"
            >
              {/* Next steps */}
              <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-4">
                  {intakeSteps.map((step) => (
                    <li key={step.index} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-teal">
                        {step.index}
                      </span>
                      <div>
                        <h2 className="font-heading text-sm font-semibold text-navy">
                          {step.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Commercial transparency */}
              <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  <Scale className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>Fees &amp; Independence</span>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate">
                  {siteConfig.pricingStatement}
                </p>
                <p className="mt-3 border-l-2 border-l-teal pl-3 text-xs font-medium leading-relaxed text-navy">
                  {siteConfig.noHiddenCommissionStatement}
                </p>
              </div>

              {/* Desk contact details */}
              <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  Sourcing Desk Details
                </p>
                <dl className="mt-4 space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                        Desk Location
                      </dt>
                      <dd className="mt-0.5 font-medium text-navy">
                        {siteConfig.location}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                        Email Handling
                      </dt>
                      <dd className="mt-0.5 font-medium text-navy">
                        {siteConfig.contactEmailDisplay}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-slate">
                        Telephone
                      </dt>
                      <dd className="mt-0.5 font-medium text-navy">
                        {siteConfig.phoneDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Legal & Non-Agency Relationship Notice */}
              <div className="rounded-sm border border-border-strong bg-surface p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
                  <ShieldCheck
                    className="h-4 w-4 text-teal"
                    aria-hidden="true"
                  />
                  <span>Boundary Notice</span>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate">
                  Submitting an enquiry through this portal{" "}
                  <strong className="font-semibold text-navy">
                    does not create a client-agency relationship
                  </strong>{" "}
                  or obligation until project scope and a formal service
                  agreement are accepted.
                </p>
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4 text-xs font-medium">
                  <Link
                    href="/supplier-verification"
                    className="inline-flex items-center gap-1.5 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                  >
                    <span>Supplier verification framework</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/legal/confidentiality-and-conflict-policy"
                    className="inline-flex items-center gap-1.5 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                  >
                    <span>Confidentiality &amp; conflict policy</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/legal/privacy-policy"
                    className="inline-flex items-center gap-1.5 text-teal-hover underline-offset-4 hover:text-navy hover:underline"
                  >
                    <span>Privacy policy</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
