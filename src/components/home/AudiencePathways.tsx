import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface PathwayItem {
  id: string;
  trackTag: string;
  title: string;
  summary: string;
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
    trackTag: "Domestic Sourcing · INR",
    title: "For Indian Buyers",
    summary:
      "Supplier discovery and procurement coordination for Indian brands, SMEs, and businesses buying directly from domestic manufacturers in INR.",
    points: [
      "Supplier search across relevant Indian industrial clusters",
      "Checks separating direct manufacturers from traders",
      "Normalized INR quotation comparison and on-site checks",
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
    trackTag: "International Sourcing · From India",
    title: "For International Buyers",
    summary:
      "India-based buyer representation for overseas companies evaluating Indian factories without trading mark-ups or undisclosed commissions.",
    points: [
      "Independent representation reporting solely to the buyer",
      "Granular verification labels with explicit unassessed gaps",
      "Uniform RFQ packs, sample tracking, and external inspection arrangement",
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
          eyebrow="Who We Serve"
          title="Built for Both Indian and International Buyers"
          description="Separate commercial workflows for domestic INR procurement and cross-border export sourcing—always contracting directly with the manufacturer."
        />

        <MotionReveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 divide-y divide-border border-y border-border-strong md:grid-cols-2 md:divide-x md:divide-y-0">
            {pathways.map((pathway, idx) => (
              <article
                key={pathway.id}
                className={`flex flex-col py-8 ${
                  idx === 0 ? "md:pr-10" : "md:pl-10"
                }`}
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-hover">
                  {pathway.trackTag}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-navy">
                  {pathway.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
                  {pathway.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-navy">
                  {pathway.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-teal"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                  <Link
                    href={pathway.primaryCta.href}
                    className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-warm-white transition-colors hover:bg-slate"
                  >
                    <span>{pathway.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={pathway.secondaryCta.href}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-teal-hover underline-offset-4 transition-colors hover:text-navy hover:underline"
                  >
                    {pathway.secondaryCta.label}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
