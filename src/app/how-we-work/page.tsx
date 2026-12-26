import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Inbox,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PaymentFlowDiagram } from "@/components/ui/PaymentFlowDiagram";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { arrangementRoles, workflowStages } from "@/data/workflow";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "How We Work — 10-Stage Process & 4-Party Arrangement",
  description:
    "Structured 10-stage buyer-side sourcing workflow with explicit approval gates at every step, 4-party responsibility matrix, and separated direct-to-manufacturer payment flow.",
};

const workflowStats = [
  { label: "Structured Stages", value: "10 Sequential Steps" },
  { label: "Decision Authority", value: "Buyer Approval Gate Each Stage" },
  { label: "Role Separation", value: "4 Distinct Contracting Parties" },
  { label: "Fund Flow", value: "Zero Product-Fund Handling" },
];

export default function HowWeWorkPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="How we work overview"
        className="border-b border-border bg-warm-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Operating Workflow · 10 Stages"
            title="How We Work"
            description="Every engagement follows a clear, documented 10-stage workflow. Each stage ends with a tangible deliverable and an explicit buyer approval gate—so the buyer remains the final decision-maker before any supplier is shortlisted, sampled, or contracted."
          />

          <dl className="mt-10 grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
            {workflowStats.map((stat) => (
              <div key={stat.label} className="bg-surface px-5 py-4">
                <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted-slate">
                  {stat.label}
                </dt>
                <dd className="mt-1.5 font-heading text-sm font-semibold text-navy sm:text-[15px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Non-Animated 10-Stage Structured Visual Workflow */}
      <section
        aria-label="10-stage sourcing workflow"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Stage-by-Stage Execution"
              title="The 10-Stage Sourcing Workflow"
              description="No stage advances automatically. Work proceeds only after the buyer reviews the deliverable and records written sign-off at the approval gate."
            />
            <p className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-teal/40 bg-teal/5 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-teal-hover">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buyer Remains Final Decision-Maker</span>
            </p>
          </div>

          <ol className="relative mt-12 space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-border-strong md:before:block">
            {workflowStages.map((stage) => (
              <li
                key={stage.id}
                id={stage.id}
                className="relative scroll-mt-24 md:pl-16"
              >
                {/* Static connector node on desktop */}
                <span
                  aria-hidden="true"
                  className="hidden h-10 w-10 items-center justify-center rounded-sm border border-navy bg-navy font-mono text-xs font-semibold text-warm-white md:absolute md:left-0 md:top-5 md:flex"
                >
                  {String(stage.stageNumber).padStart(2, "0")}
                </span>

                <article className="overflow-hidden rounded-sm border border-border-strong bg-surface">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-warm-white px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-navy font-mono text-[11px] font-semibold text-warm-white md:hidden">
                        {String(stage.stageNumber).padStart(2, "0")}
                      </span>
                      <h2 className="font-heading text-lg font-semibold text-navy sm:text-xl">
                        {stage.title}
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-slate">
                      Stage {String(stage.stageNumber).padStart(2, "0")} of{" "}
                      {workflowStages.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                        <ClipboardList
                          className="h-3.5 w-3.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>What the Agency Does</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                        {stage.agencyAction}
                      </p>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                        <Inbox
                          className="h-3.5 w-3.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>What the Buyer Provides</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate sm:text-[13px]">
                        {stage.buyerInput}
                      </p>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
                        <FileCheck2
                          className="h-3.5 w-3.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>What the Buyer Receives</span>
                      </h3>
                      <p className="mt-2.5 text-xs font-medium leading-relaxed text-navy sm:text-[13px]">
                        {stage.buyerDeliverable}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border border-l-4 border-l-teal bg-teal/[0.04] px-5 py-3.5 sm:px-6">
                    <p className="flex items-start gap-2.5 text-xs leading-relaxed text-navy sm:text-[13px]">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-teal-hover">
                          Approval Gate Before Moving Forward:{" "}
                        </strong>
                        {stage.approvalGate}
                      </span>
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4-Party Sourcing Arrangement Matrix */}
      <section
        id="sourcing-arrangement"
        aria-label="How our sourcing arrangement works"
        className="border-b border-border bg-warm-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="4-Party Responsibility Matrix"
            title="How Our Sourcing Arrangement Works"
            description="Sourcing risk stays controlled only when each party's mandate and legal exclusions are explicit. We never blur representation with manufacturing, accreditation, or customs brokerage."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {arrangementRoles.map((party, index) => (
              <article
                key={party.role}
                className="flex flex-col overflow-hidden rounded-sm border border-border-strong bg-surface"
              >
                <div className="border-b border-border bg-warm-white px-5 py-4 sm:px-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
                    Party {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-navy">
                    {party.role}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                    {party.summary}
                  </p>
                </div>

                <div className="flex flex-1 flex-col divide-y divide-border">
                  <div className="p-5 sm:p-6">
                    <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-navy">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>Responsibilities</span>
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                      {party.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto bg-warm-white/60 p-5 sm:p-6">
                    <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#92400E]">
                      <Ban
                        className="h-3.5 w-3.5 shrink-0 text-[#92400E]"
                        aria-hidden="true"
                      />
                      <span>Explicit Exclusions</span>
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate sm:text-[13px]">
                      {party.explicitExclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#92400E]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Separated Payment Channels */}
      <section
        aria-label="Separated payment flow"
        className="border-b border-border bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PaymentFlowDiagram />
        </div>
      </section>

      {/* Final CTA */}
      <section aria-label="Begin a structured sourcing engagement" className="bg-navy py-14 text-warm-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-200">
              Stage 01 · Client Brief
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-warm-white sm:text-3xl">
              Ready to begin at Stage 01 with a clear brief?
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
              href="/supplier-verification"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate-500 px-5 py-3 text-sm font-medium text-warm-white transition-colors hover:border-warm-white"
            >
              How We Check Suppliers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
