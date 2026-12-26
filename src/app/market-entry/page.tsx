import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Market Entry Support",
  description:
    "Track 02 market entry services are currently inactive and not accepting engagements.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MarketEntryPage() {
  if (!siteConfig.features.track02Enabled) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-teal-hover">
        Track 02
      </p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-navy">
        Market Entry Representation
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate">
        {siteConfig.brandName} currently focuses on buyer-side sourcing through
        Track 01. Enquiries can be submitted via our structured brief form.
      </p>
      <Link
        href="/contact"
        className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
      >
        Submit a Sourcing Brief
      </Link>
    </section>
  );
}
