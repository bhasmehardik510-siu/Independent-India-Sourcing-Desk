import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";

export interface PaymentFlowDiagramProps {
  className?: string;
}

const bankSafetyRules = [
  {
    index: "01",
    title: "No collection of product funds",
    detail:
      "The agency does not accept, hold, escrow, or pass through buyer funds intended for manufacturing or product orders.",
  },
  {
    index: "02",
    title: "Verify bank name against legal identity",
    detail:
      "Always match the beneficiary account name against the manufacturer's verified legal entity name and statutory registration records.",
  },
  {
    index: "03",
    title: "Reconfirm bank changes via prior channels",
    detail:
      "Treat any email or message requesting updated bank details as unverified until confirmed directly through previously verified contact channels.",
  },
  {
    index: "04",
    title: "No personal bank accounts",
    detail:
      "Commercial product payments should never be remitted to personal, individual, or unrelated third-party accounts.",
  },
  {
    index: "05",
    title: "Buyer approves all product payments",
    detail:
      "The buyer retains sole authority to review purchase orders, authorize payment milestones, and release funds directly to the manufacturer.",
  },
];

interface FlowChannelProps {
  channelTag: string;
  flowLabel: string;
  sourceLabel: string;
  sourceSublabel: string;
  targetLabel: string;
  targetSublabel: string;
  caption: string;
  tone: "navy" | "teal";
}

function FlowChannel({
  channelTag,
  flowLabel,
  sourceLabel,
  sourceSublabel,
  targetLabel,
  targetSublabel,
  caption,
  tone,
}: FlowChannelProps) {
  const isTeal = tone === "teal";

  return (
    <div
      className={`rounded-sm border p-5 ${
        isTeal
          ? "border-teal/40 bg-teal/[0.03]"
          : "border-border-strong bg-surface"
      }`}
    >
      <p
        className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${
          isTeal ? "text-teal-hover" : "text-muted-slate"
        }`}
      >
        {channelTag}
      </p>

      <div className="mt-4 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-4">
        <div className="rounded-sm border border-border-strong bg-surface px-4 py-3 text-center md:w-44 md:shrink-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-navy">
            {sourceLabel}
          </p>
          <p className="mt-0.5 text-xs text-muted-slate">{sourceSublabel}</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1 md:min-w-0 md:flex-1 md:flex-row md:gap-0">
          <span
            className={`hidden h-px flex-1 md:block ${
              isTeal ? "bg-teal/50" : "bg-border-strong"
            }`}
            aria-hidden="true"
          />
          <ArrowDown
            className={`h-4 w-4 md:hidden ${
              isTeal ? "text-teal-hover" : "text-slate"
            }`}
            aria-hidden="true"
          />
          <span
            className={`rounded-sm border px-3 py-1.5 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
              isTeal
                ? "border-teal/40 bg-surface text-teal-hover"
                : "border-border-strong bg-warm-white text-navy"
            }`}
          >
            {flowLabel}
          </span>
          <ArrowDown
            className={`h-4 w-4 md:hidden ${
              isTeal ? "text-teal-hover" : "text-slate"
            }`}
            aria-hidden="true"
          />
          <span
            className={`hidden h-px flex-1 md:block ${
              isTeal ? "bg-teal/50" : "bg-border-strong"
            }`}
            aria-hidden="true"
          />
          <ArrowRight
            className={`hidden h-4 w-4 shrink-0 md:block ${
              isTeal ? "text-teal-hover" : "text-slate"
            }`}
            aria-hidden="true"
          />
        </div>

        <div
          className={`rounded-sm border px-4 py-3 text-center md:w-44 md:shrink-0 ${
            isTeal
              ? "border-teal/40 bg-surface"
              : "border-navy bg-navy text-warm-white"
          }`}
        >
          <p
            className={`font-mono text-xs font-semibold uppercase tracking-[0.08em] ${
              isTeal ? "text-teal-hover" : "text-warm-white"
            }`}
          >
            {targetLabel}
          </p>
          <p
            className={`mt-0.5 text-xs ${
              isTeal ? "text-muted-slate" : "text-slate-300"
            }`}
          >
            {targetSublabel}
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate">{caption}</p>
    </div>
  );
}

export function PaymentFlowDiagram({ className }: PaymentFlowDiagramProps) {
  return (
    <section
      aria-label="Separated payment channels and bank safety rules"
      className={[
        "rounded-sm border border-border-strong bg-surface p-5 sm:p-6 lg:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal">
            Commercial Payment Architecture
          </p>
          <h3 className="mt-1 font-heading text-lg font-semibold text-navy sm:text-xl">
            Two Strictly Separated Payment Channels
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-warm-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-navy">
          <ShieldCheck className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
          <span>Direct-to-Manufacturer</span>
        </span>
      </div>

      <div className="space-y-4">
        <FlowChannel
          channelTag="Channel 01 · Representation Engagement"
          flowLabel="Service Fee"
          sourceLabel="BUYER"
          sourceSublabel="Appointed Client"
          targetLabel="AGENCY"
          targetSublabel="Sourcing Desk"
          caption="Paid strictly against agreed agency scope invoices for sourcing, supplier research, visit coordination, or documentation support."
          tone="navy"
        />

        <FlowChannel
          channelTag="Channel 02 · Direct Commercial Purchase"
          flowLabel="Product Payment"
          sourceLabel="BUYER"
          sourceSublabel="Contracting Principal"
          targetLabel="MANUFACTURER"
          targetSublabel="Verified Legal Entity"
          caption="Buyer contracts directly with the supplier and releases all product funds straight to the manufacturer's verified business bank account."
          tone="teal"
        />
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-slate">
          Five Bank-Safety &amp; Direct-Payment Rules
        </p>
        <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {bankSafetyRules.map((rule) => (
            <li
              key={rule.index}
              className="rounded-sm border border-border bg-warm-white p-4"
            >
              <span className="font-mono text-xs font-semibold text-teal">
                {rule.index}
              </span>
              <h4 className="mt-1.5 font-heading text-sm font-semibold text-navy">
                {rule.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate">
                {rule.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
