"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Globe2, IndianRupee } from "lucide-react";
import { InternationalEnquiryForm } from "@/components/forms/InternationalEnquiryForm";
import { NationalEnquiryForm } from "@/components/forms/NationalEnquiryForm";

export type BuyerTrack = "national" | "international";

function resolveTrackFromParam(value: string | null): BuyerTrack {
  return value === "international" ? "international" : "national";
}

export function EnquiryPortalFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading sourcing brief form"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="h-20 rounded-sm border border-border-strong bg-surface" />
        <div className="h-20 rounded-sm border border-border-strong bg-surface" />
      </div>
      <div className="h-[520px] rounded-sm border border-border-strong bg-surface p-6 sm:p-8">
        <div className="h-5 w-48 rounded-sm bg-warm-white" />
        <div className="mt-4 h-8 w-3/4 rounded-sm bg-warm-white" />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="h-11 rounded-sm bg-warm-white" />
          <div className="h-11 rounded-sm bg-warm-white" />
          <div className="h-11 rounded-sm bg-warm-white" />
          <div className="h-11 rounded-sm bg-warm-white" />
        </div>
      </div>
    </div>
  );
}

export function EnquiryPortal() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramTrack = resolveTrackFromParam(searchParams.get("type"));

  const [activeTrack, setActiveTrack] = useState<BuyerTrack>(paramTrack);
  const [lastParamTrack, setLastParamTrack] = useState<BuyerTrack>(paramTrack);

  if (paramTrack !== lastParamTrack) {
    setLastParamTrack(paramTrack);
    setActiveTrack(paramTrack);
  }

  const nationalTabRef = useRef<HTMLButtonElement | null>(null);
  const internationalTabRef = useRef<HTMLButtonElement | null>(null);

  function selectTrack(nextTrack: BuyerTrack, moveFocus = false) {
    setActiveTrack(nextTrack);
    router.replace(`/contact?type=${nextTrack}`, { scroll: false });
    if (moveFocus) {
      if (nextTrack === "national") {
        nationalTabRef.current?.focus();
      } else {
        internationalTabRef.current?.focus();
      }
    }
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentTrack: BuyerTrack
  ) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const nextTrack: BuyerTrack =
        currentTrack === "national" ? "international" : "national";
      selectTrack(nextTrack, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTrack("national", true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTrack("international", true);
    }
  }

  return (
    <div className="space-y-6">
      {/* Equal-prominence track switcher */}
      <div
        role="tablist"
        aria-label="Select buyer enquiry track"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        <button
          ref={nationalTabRef}
          id="tab-national"
          type="button"
          role="tab"
          aria-selected={activeTrack === "national"}
          aria-controls="panel-national"
          tabIndex={activeTrack === "national" ? 0 : -1}
          onClick={() => selectTrack("national")}
          onKeyDown={(event) => handleTabKeyDown(event, "national")}
          className={`flex min-h-20 cursor-pointer items-start gap-3.5 rounded-sm border p-4 text-left transition-colors ${
            activeTrack === "national"
              ? "border-navy bg-navy text-warm-white"
              : "border-border-strong bg-surface text-navy hover:border-navy hover:bg-warm-white"
          }`}
        >
          <span
            className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border ${
              activeTrack === "national"
                ? "border-teal/60 bg-teal/20 text-teal-200"
                : "border-border bg-warm-white text-teal"
            }`}
          >
            <IndianRupee className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span
              className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                activeTrack === "national"
                  ? "text-teal-200"
                  : "text-muted-slate"
              }`}
            >
              Journey A · Domestic India
            </span>
            <span className="mt-0.5 block font-heading text-base font-semibold">
              Indian Buyers (INR)
            </span>
            <span
              className={`mt-1 block text-xs leading-snug ${
                activeTrack === "national"
                  ? "text-slate-300"
                  : "text-muted-slate"
              }`}
            >
              City/state delivery, INR budgeting &amp; GST-registered vendor
              discovery
            </span>
          </span>
        </button>

        <button
          ref={internationalTabRef}
          id="tab-international"
          type="button"
          role="tab"
          aria-selected={activeTrack === "international"}
          aria-controls="panel-international"
          tabIndex={activeTrack === "international" ? 0 : -1}
          onClick={() => selectTrack("international")}
          onKeyDown={(event) => handleTabKeyDown(event, "international")}
          className={`flex min-h-20 cursor-pointer items-start gap-3.5 rounded-sm border p-4 text-left transition-colors ${
            activeTrack === "international"
              ? "border-navy bg-navy text-warm-white"
              : "border-border-strong bg-surface text-navy hover:border-navy hover:bg-warm-white"
          }`}
        >
          <span
            className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border ${
              activeTrack === "international"
                ? "border-teal/60 bg-teal/20 text-teal-200"
                : "border-border bg-warm-white text-teal"
            }`}
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span
              className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                activeTrack === "international"
                  ? "text-teal-200"
                  : "text-muted-slate"
              }`}
            >
              Journey B · Cross-Border
            </span>
            <span className="mt-0.5 block font-heading text-base font-semibold">
              International Buyers
            </span>
            <span
              className={`mt-1 block text-xs leading-snug ${
                activeTrack === "international"
                  ? "text-slate-300"
                  : "text-muted-slate"
              }`}
            >
              Destination country, quotation terms &amp; Indian factory
              screening
            </span>
          </span>
        </button>
      </div>

      {/* Active tab panel */}
      {activeTrack === "national" ? (
        <div
          id="panel-national"
          role="tabpanel"
          aria-labelledby="tab-national"
        >
          <NationalEnquiryForm />
        </div>
      ) : (
        <div
          id="panel-international"
          role="tabpanel"
          aria-labelledby="tab-international"
        >
          <InternationalEnquiryForm />
        </div>
      )}
    </div>
  );
}
