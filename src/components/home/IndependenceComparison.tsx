import { CheckCircle2, MinusCircle } from "lucide-react";
import { DataTableWrapper } from "@/components/ui/DataTableWrapper";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ComparisonDimension {
  dimension: string;
  onlineDirectory: string;
  independentAgency: string;
}

const comparisonRows: ComparisonDimension[] = [
  {
    dimension: "Verification",
    onlineDirectory:
      "Self-uploaded profiles, paid platform tiers, or blanket 'verified' badges that frequently mix traders with direct factories.",
    independentAgency:
      "Seven distinct status labels recording exactly what was checked, check date, evidence source, assessment scope, and unassessed gaps.",
  },
  {
    dimension: "RFQ Normalization",
    onlineDirectory:
      "Informal quotes arrive in incompatible formats, often omitting tooling fees, master cartons, GST, or Incoterm boundaries.",
    independentAgency:
      "Uniform RFQ packs issued to shortlisted bidders, with quotes normalized side by side across specs, MOQ, setup charges, and exclusions.",
  },
  {
    dimension: "Factory Visits",
    onlineDirectory:
      "Relies on promotional photos or stock video walkthroughs with no buyer-defined checklist or disclosure of unobservable items.",
    independentAgency:
      "Structured on-site observation visits against an agreed checklist, separating observed physical facts from unverified supplier claims.",
  },
  {
    dimension: "Commercial Independence",
    onlineDirectory:
      "Directory revenues depend on supplier subscriptions, sponsored rankings, or broker commissions tied to closing a sale.",
    independentAgency:
      "Paid solely by the appointed buyer under agreed professional scope. Zero undisclosed supplier commissions, rebates, or referral fees.",
  },
  {
    dimension: "Accountability",
    onlineDirectory:
      "No single counterparty owns the evaluation record, specification clarification trail, sample version log, or follow-up history.",
    independentAgency:
      "Documented deliverables at each approval gate—while clearly preserving direct buyer contracting, direct payment, and external lab boundaries.",
  },
];

export function IndependenceComparison() {
  return (
    <section
      id="why-independent-agency"
      aria-label="Comparison between online directories and an independent sourcing agency"
      className="border-b border-border bg-warm-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sourcing Comparison"
          title="Why Use an Independent Sourcing Agency?"
          description="Online directories help surface raw leads, but they are rarely designed to represent the buyer's decision risk. Here is how both approaches compare across five practical procurement dimensions."
        />

        <MotionReveal delayMs={60} className="mt-10">
          <DataTableWrapper caption="Finding a supplier online vs. appointing a local buyer-side sourcing agency">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm leading-relaxed">
              <thead>
                <tr className="border-b border-border-strong bg-surface">
                  <th
                    scope="col"
                    className="w-[22%] px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-slate"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="w-[39%] border-l border-border px-5 py-4 font-heading text-sm font-semibold text-navy"
                  >
                    Finding a Supplier Online
                    <span className="mt-0.5 block font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-muted-slate">
                      Directories / Cold Search
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="w-[39%] border-l border-teal/30 bg-teal/[0.04] px-5 py-4 font-heading text-sm font-semibold text-navy"
                  >
                    Appointed Local Buyer-Side Sourcing Agency
                    <span className="mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-teal-hover">
                      Paid Solely by Buyer
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                {comparisonRows.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <th
                      scope="row"
                      className="px-5 py-4 font-heading text-sm font-semibold text-navy"
                    >
                      {row.dimension}
                    </th>
                    <td className="border-l border-border px-5 py-4 text-slate">
                      <div className="flex items-start gap-2.5">
                        <MinusCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-muted-slate"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{row.onlineDirectory}</span>
                      </div>
                    </td>
                    <td className="border-l border-teal/20 bg-teal/[0.025] px-5 py-4 text-navy">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{row.independentAgency}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTableWrapper>
        </MotionReveal>
      </div>
    </section>
  );
}
