import Link from "next/link";
import { ArrowRight, Building2, Check, Globe2 } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface PathwayItem {
  id: string;
  trackTag: string;
  title: string;
  summary: string;
  icon: "domestic" | "international";
  points: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

const pathways: PathwayItem[] = [
  {
    id: "indian-buyers",
    trackTag: "India Domestic Sourcing · INR",
    title: "For Indian Buyers",
    summary:
      "Structured domestic supplier discovery and procurement coordination for Indian brands, commercial teams, and businesses buying in INR.",
    icon: "domestic",
    points: [
      "Domestic supplier discovery across relevant Indian industrial clusters",
      "Supplier evaluation separating direct manufacturers from trading intermediaries",
      "On-site factory checks documented within agreed observation checklists",
      "INR procurement coordination, sample tracking, and quote normalization",
    ],
    primaryCta: {
      label: "Explore National Sourcing",
      href: "/indian-buyers",
    },
    secondaryCta: {
      label: "Submit Domestic Brief",
      href: "/contact?type=national",
    },
  },
  {
    id: "international-buyers",
    trackTag: "Global Export Sourcing · From India",
    title: "For International Buyers",
    summary:
      "Local buyer-side representation in India for overseas businesses evaluating export-ready manufacturers without undisclosed mark-ups.",
    icon: "international",
    points: [
      "India-based sourcing representation reporting solely to the appointed buyer",
      "Supplier verification using seven distinct, non-conflated status labels",
      "Standardized RFQ coordination and apples-to-apples quotation comparison",
      "Sample dispatch tracking and independent accredited inspection coordination",
    ],
    primaryCta: {
      label: "Explore India Sourcing",
      href: "/international-buyers",
    },
    secondaryCta: {
      label: "Submit International Brief",
      href: "/contact?type=international",
    },
  },
];

export function AudiencePathways() {
  return (
    <section
      id="buyer-pathways"
      aria-label="Two active buyer pathways"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Two Active Pathways"
          title="Built for Both Indian and International Buyers"
          description="Both buyer tracks operate concurrently under separate enquiry briefs, quotation assumptions, and contracting workflows—always on a direct-to-manufacturer basis."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pathways.map((pathway, idx) => {
            const Icon = pathway.icon === "domestic" ? Building2 : Globe2;

            return (
              <MotionReveal key={pathway.id} delayMs={idx * 80} className="flex">
                <article
                  className={`card-interactive flex w-full flex-col rounded-sm border border-border-strong border-t-4 ${
                    pathway.icon === "domestic"
                      ? "border-t-navy"
                      : "border-t-teal"
                  } bg-warm-white p-6 sm:p-8`}
                >
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-hover">
                        {pathway.trackTag}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                        {pathway.title}
                      </h3>
                    </div>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-navy"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate sm:text-[15px]">
                    {pathway.summary}
                  </p>

                  <ul className="mt-5 space-y-3 border-b border-border pb-6">
                    {pathway.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-snug text-navy"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      href={pathway.primaryCta.href}
                      className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-sm font-medium text-warm-white transition-colors hover:bg-slate"
                    >
                      <span>{pathway.primaryCta.label}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={pathway.secondaryCta.href}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 px-2 py-2 text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline"
                    >
                      <span>{pathway.secondaryCta.label}</span>
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
