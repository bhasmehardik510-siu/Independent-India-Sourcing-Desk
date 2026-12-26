"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Lock,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  ASSISTANCE_TYPE_OPTIONS,
  DELIVERY_TERM_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
  internationalEnquirySchema,
} from "@/lib/enquiry-schema";

type InternationalFieldKey =
  | "fullName"
  | "companyName"
  | "businessEmail"
  | "country"
  | "phoneOptional"
  | "productCategory"
  | "technicalSpecs"
  | "requiredQuantity"
  | "destinationCountry"
  | "deliveryTerms"
  | "targetTimeline"
  | "assistanceType"
  | "additionalNotes"
  | "consent";

interface InternationalFormValues {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  phoneOptional: string;
  productCategory: string;
  technicalSpecs: string;
  requiredQuantity: string;
  destinationCountry: string;
  deliveryTerms: string;
  targetTimeline: string;
  assistanceType: string;
  additionalNotes: string;
  consent: boolean;
  companyWebsite: string;
}

type FieldErrors = Partial<Record<InternationalFieldKey, string>>;

interface SubmissionBanner {
  kind:
    | "validation"
    | "smtp_not_configured"
    | "smtp_delivery_failed"
    | "rate_limited"
    | "spam_or_bad_request"
    | "network_error";
  title: string;
  message: string;
  missingEnvVars?: string[];
  referenceId?: string;
  retryAfterSeconds?: number;
}

interface SubmissionSuccess {
  referenceId: string;
  acknowledgedWithin: string;
}

const FIELD_ORDER: readonly InternationalFieldKey[] = [
  "fullName",
  "companyName",
  "businessEmail",
  "country",
  "phoneOptional",
  "productCategory",
  "technicalSpecs",
  "requiredQuantity",
  "destinationCountry",
  "deliveryTerms",
  "targetTimeline",
  "assistanceType",
  "additionalNotes",
  "consent",
];

const FIELD_LABELS: Record<InternationalFieldKey, string> = {
  fullName: "Full name",
  companyName: "Company name",
  businessEmail: "Business email",
  country: "Country",
  phoneOptional: "Phone number",
  productCategory: "Product category",
  technicalSpecs: "Technical specifications",
  requiredQuantity: "Required quantity",
  destinationCountry: "Destination country",
  deliveryTerms: "Delivery terms",
  targetTimeline: "Target timeline",
  assistanceType: "Type of assistance",
  additionalNotes: "Additional notes",
  consent: "Independent buyer-side acknowledgement",
};

const INITIAL_VALUES: InternationalFormValues = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  country: "",
  phoneOptional: "",
  productCategory: "",
  technicalSpecs: "",
  requiredQuantity: "",
  destinationCountry: "",
  deliveryTerms: "",
  targetTimeline: "",
  assistanceType: "",
  additionalNotes: "",
  consent: false,
  companyWebsite: "",
};

const inputBaseClass =
  "min-h-11 w-full rounded-sm border bg-surface px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-slate/70 transition-colors focus:border-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/25";

function fieldBorderClass(hasError: boolean): string {
  return hasError ? "border-error" : "border-border-strong hover:border-navy/60";
}

function fieldId(key: InternationalFieldKey): string {
  return `intl-${key}`;
}

export function InternationalEnquiryForm() {
  const [values, setValues] =
    useState<InternationalFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [banner, setBanner] = useState<SubmissionBanner | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alertFocusSeq, setAlertFocusSeq] = useState(0);

  const formLoadedAtRef = useRef<number | null>(null);
  const alertRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (alertFocusSeq > 0) {
      alertRef.current?.focus();
    }
  }, [alertFocusSeq]);

  function triggerAlertFocus() {
    setAlertFocusSeq((seq) => seq + 1);
  }

  function updateField<K extends keyof InternationalFormValues>(
    key: K,
    nextValue: InternationalFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    if (
      key !== "companyWebsite" &&
      fieldErrors[key as InternationalFieldKey]
    ) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as InternationalFieldKey];
        return next;
      });
    }
  }

  function handleBlur(key: Exclude<InternationalFieldKey, "consent">) {
    const rawValue = values[key];
    if (rawValue.trim() === "") {
      return;
    }

    const fieldSchema = internationalEnquirySchema.shape[key];
    const parsed = fieldSchema.safeParse(rawValue);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (parsed.success) {
        delete next[key];
      } else {
        const firstMessage = parsed.error.issues[0]?.message;
        if (firstMessage) {
          next[key] = firstMessage;
        }
      }
      return next;
    });
  }

  function buildPayload() {
    return {
      track: "international" as const,
      fullName: values.fullName,
      companyName: values.companyName,
      businessEmail: values.businessEmail,
      country: values.country,
      phoneOptional: values.phoneOptional.trim()
        ? values.phoneOptional
        : undefined,
      productCategory: values.productCategory,
      technicalSpecs: values.technicalSpecs,
      requiredQuantity: values.requiredQuantity,
      destinationCountry: values.destinationCountry,
      deliveryTerms: values.deliveryTerms,
      targetTimeline: values.targetTimeline,
      assistanceType: values.assistanceType,
      additionalNotes: values.additionalNotes.trim()
        ? values.additionalNotes
        : undefined,
      consent: values.consent,
      companyWebsite: values.companyWebsite,
      formLoadedAt: formLoadedAtRef.current ?? undefined,
    };
  }

  function applyServerFieldErrors(
    rawErrors: Record<string, string[] | undefined> | undefined
  ): FieldErrors {
    const mapped: FieldErrors = {};
    if (!rawErrors) {
      return mapped;
    }
    for (const key of FIELD_ORDER) {
      const messages = rawErrors[key];
      if (messages && messages.length > 0 && messages[0]) {
        mapped[key] = messages[0];
      }
    }
    return mapped;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const payload = buildPayload();
    const parsed = internationalEnquirySchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const nextErrors = applyServerFieldErrors(flattened);
      setFieldErrors(nextErrors);
      setBanner({
        kind: "validation",
        title: "Please review the highlighted fields before submitting",
        message:
          "None of your entered details were cleared. Correct the items listed below and submit again.",
      });
      triggerAlertFocus();
      return;
    }

    setFieldErrors({});
    setBanner(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: Record<string, unknown> | null = null;
      try {
        data = (await response.json()) as Record<string, unknown>;
      } catch {
        data = null;
      }

      if (response.ok && data && data.ok === true) {
        setSuccess({
          referenceId:
            typeof data.referenceId === "string"
              ? data.referenceId
              : "ENQ-PENDING",
          acknowledgedWithin:
            typeof data.acknowledgedWithin === "string"
              ? data.acknowledgedWithin
              : "2 working days",
        });
        return;
      }

      const code = typeof data?.code === "string" ? data.code : "";
      const serverMessage =
        typeof data?.message === "string" ? data.message : undefined;
      const referenceId =
        typeof data?.referenceId === "string" ? data.referenceId : undefined;

      if (response.status === 400 && code === "VALIDATION_ERROR") {
        const nextErrors = applyServerFieldErrors(
          data?.fieldErrors as Record<string, string[] | undefined> | undefined
        );
        setFieldErrors(nextErrors);
        setBanner({
          kind: "validation",
          title: "Server validation flagged items to review",
          message:
            serverMessage ??
            "Please correct the highlighted fields below. All entered values have been preserved.",
        });
        triggerAlertFocus();
        return;
      }

      if (response.status === 429 || code === "RATE_LIMITED") {
        setBanner({
          kind: "rate_limited",
          title: "Too many recent enquiry attempts",
          message:
            serverMessage ??
            "Please wait before submitting again. Your entered values have been preserved.",
          retryAfterSeconds:
            typeof data?.retryAfterSeconds === "number"
              ? data.retryAfterSeconds
              : undefined,
        });
        triggerAlertFocus();
        return;
      }

      if (code === "SMTP_NOT_CONFIGURED") {
        const missingEnvVars = Array.isArray(data?.missingEnvVars)
          ? data.missingEnvVars.filter(
              (item): item is string => typeof item === "string"
            )
          : [];
        setBanner({
          kind: "smtp_not_configured",
          title: "Brief Not Dispatched — Email Notification Not Configured",
          message:
            serverMessage ??
            "Outbound email notification is not yet configured on this server, so your sourcing brief was not emailed.",
          missingEnvVars,
          referenceId,
        });
        triggerAlertFocus();
        return;
      }

      if (code === "SMTP_DELIVERY_FAILED") {
        setBanner({
          kind: "smtp_delivery_failed",
          title: "Outbound Email Delivery Failed",
          message:
            serverMessage ??
            "The server could not deliver your sourcing brief by email. All entered details have been preserved below.",
          referenceId,
        });
        triggerAlertFocus();
        return;
      }

      if (response.status === 400 && code === "SPAM_DETECTED") {
        setBanner({
          kind: "spam_or_bad_request",
          title: "Submission could not be accepted",
          message:
            "Automated spam protection rejected this submission. If you are submitting manually, wait a moment and try again. Your entered values have been preserved.",
        });
        triggerAlertFocus();
        return;
      }

      setBanner({
        kind: "network_error",
        title: "Submission could not be confirmed",
        message:
          serverMessage ??
          "An unexpected server response occurred. Your entered details have been preserved below—please retry shortly.",
      });
      triggerAlertFocus();
    } catch {
      setBanner({
        kind: "network_error",
        title: "Network error — brief not sent",
        message:
          "We could not reach the enquiry endpoint. Check your connection and try again. All entered details have been preserved below.",
      });
      triggerAlertFocus();
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleResetForNewBrief() {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setBanner(null);
    setSuccess(null);
    formLoadedAtRef.current = Date.now();
  }

  if (success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-teal/40 bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-teal"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
              Journey B · International Sourcing Brief
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-navy">
              Sourcing Brief Submitted
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              {siteConfig.responseCommitment}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-sm border border-border-strong bg-warm-white p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
              Reference ID
            </dt>
            <dd className="mt-1 font-mono text-base font-semibold text-navy">
              {success.referenceId}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-slate">
              Acknowledgement Window
            </dt>
            <dd className="mt-1 text-sm font-medium text-navy">
              Within {success.acknowledgedWithin}
            </dd>
          </div>
        </dl>

        <p className="mt-5 text-xs leading-relaxed text-muted-slate">
          Please keep this reference ID for follow-up correspondence. Submitting
          this enquiry does not create a client-agency relationship until scope
          and a formal service agreement are accepted in writing.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleResetForNewBrief}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-hover"
          >
            Submit Another Brief
          </button>
          <Link
            href="/how-we-work"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-warm-white"
          >
            <span>Review 10-Stage Process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const orderedErrorEntries = FIELD_ORDER.filter((key) =>
    Boolean(fieldErrors[key])
  ).map((key) => ({
    key,
    id: fieldId(key),
    label: FIELD_LABELS[key],
    message: fieldErrors[key]!,
  }));

  const isConfigDiagnostic = banner?.kind === "smtp_not_configured";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-8 rounded-sm border border-border-strong bg-surface p-6 sm:p-8"
      aria-label="International Sourcing Brief form"
    >
      {/* Form header strip */}
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Journey B · International Sourcing from India</span>
          </p>
          <h2 className="mt-1 font-heading text-xl font-semibold text-navy sm:text-2xl">
            Cross-Border Requirement Brief
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate">
            For overseas importers, brands, and distributors identifying and
            evaluating Indian manufacturers. Delivery terms capture{" "}
            <strong className="font-semibold text-navy">
              manufacturer quotation term assumptions
            </strong>{" "}
            only—freight forwarding, export filing, and destination customs
            clearance remain with licensed specialists.
          </p>
        </div>
        <span className="inline-flex shrink-0 self-start rounded-sm border border-border-strong bg-warm-white px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-slate">
          Text-Only Intake
        </span>
      </div>

      {/* Focusable error / diagnostic summary */}
      {banner && (
        <div
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className={`rounded-sm border p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-error/40 sm:p-5 ${
            isConfigDiagnostic
              ? "border-amber-600/50 bg-amber-50/70 text-navy"
              : "border-error/40 bg-red-50/70 text-navy"
          }`}
        >
          <div className="flex items-start gap-3">
            {isConfigDiagnostic ? (
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-error"
                aria-hidden="true"
              />
            )}
            <div className="min-w-0 flex-1 space-y-2">
              <h3 className="font-heading text-sm font-semibold text-navy sm:text-[15px]">
                {banner.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate sm:text-sm">
                {banner.message}
              </p>

              {banner.kind === "smtp_not_configured" && (
                <div className="space-y-2 border-t border-amber-600/25 pt-2.5 text-xs text-slate">
                  <p>No email dispatch or submission confirmation has occurred.</p>
                  {banner.missingEnvVars && banner.missingEnvVars.length > 0 && (
                    <div>
                      <p className="font-medium text-navy">
                        Missing server environment variables:
                      </p>
                      <ul className="mt-1 flex flex-wrap gap-1.5">
                        {banner.missingEnvVars.map((envVar) => (
                          <li key={envVar}>
                            <code className="rounded-sm border border-amber-700/30 bg-white px-2 py-0.5 font-mono text-[11px] text-navy">
                              {envVar}
                            </code>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {banner.referenceId && (
                    <p>
                      Diagnostic reference ID (not emailed):{" "}
                      <code className="font-mono font-semibold text-navy">
                        {banner.referenceId}
                      </code>
                    </p>
                  )}
                  <p className="font-medium text-navy">
                    All form values you entered have been preserved below.
                  </p>
                </div>
              )}

              {banner.kind === "smtp_delivery_failed" && banner.referenceId && (
                <p className="text-xs text-slate">
                  Reference ID:{" "}
                  <code className="font-mono font-semibold text-navy">
                    {banner.referenceId}
                  </code>
                </p>
              )}

              {banner.kind === "rate_limited" &&
                typeof banner.retryAfterSeconds === "number" && (
                  <p className="font-mono text-xs text-navy">
                    Retry window: approximately {banner.retryAfterSeconds}{" "}
                    seconds.
                  </p>
                )}

              {orderedErrorEntries.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm">
                  {orderedErrorEntries.map((err) => (
                    <li key={err.key}>
                      <a
                        href={`#${err.id}`}
                        className="font-medium text-error underline underline-offset-2 hover:text-navy"
                      >
                        {err.label}: {err.message}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hidden honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="intl-companyWebsite">Company website</label>
        <input
          id="intl-companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={values.companyWebsite}
          onChange={(event) => updateField("companyWebsite", event.target.value)}
        />
      </div>

      {/* Section 1: Buyer contact */}
      <fieldset className="space-y-4">
        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
          01 — International Buyer Contact
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="intl-fullName"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Full name <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? "intl-fullName-error" : undefined
              }
              value={values.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              onBlur={() => handleBlur("fullName")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.fullName)
              )}`}
            />
            {fieldErrors.fullName && (
              <p
                id="intl-fullName-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-companyName"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Company name{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              required
              aria-invalid={Boolean(fieldErrors.companyName)}
              aria-describedby={
                fieldErrors.companyName ? "intl-companyName-error" : undefined
              }
              value={values.companyName}
              onChange={(event) =>
                updateField("companyName", event.target.value)
              }
              onBlur={() => handleBlur("companyName")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.companyName)
              )}`}
            />
            {fieldErrors.companyName && (
              <p
                id="intl-companyName-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.companyName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-businessEmail"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Business email{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-businessEmail"
              name="businessEmail"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(fieldErrors.businessEmail)}
              aria-describedby={
                fieldErrors.businessEmail
                  ? "intl-businessEmail-error"
                  : undefined
              }
              value={values.businessEmail}
              onChange={(event) =>
                updateField("businessEmail", event.target.value)
              }
              onBlur={() => handleBlur("businessEmail")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.businessEmail)
              )}`}
            />
            {fieldErrors.businessEmail && (
              <p
                id="intl-businessEmail-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.businessEmail}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-country"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Country <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-country"
              name="country"
              type="text"
              autoComplete="country-name"
              required
              placeholder="e.g., United Kingdom, Germany, UAE"
              aria-invalid={Boolean(fieldErrors.country)}
              aria-describedby={
                fieldErrors.country ? "intl-country-error" : undefined
              }
              value={values.country}
              onChange={(event) => updateField("country", event.target.value)}
              onBlur={() => handleBlur("country")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.country)
              )}`}
            />
            {fieldErrors.country && (
              <p
                id="intl-country-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.country}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="intl-phoneOptional"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Phone number{" "}
              <span className="font-normal text-muted-slate">(optional)</span>
            </label>
            <input
              id="intl-phoneOptional"
              name="phoneOptional"
              type="tel"
              autoComplete="tel"
              placeholder="Include country code if preferred for call scheduling"
              aria-invalid={Boolean(fieldErrors.phoneOptional)}
              aria-describedby={
                fieldErrors.phoneOptional
                  ? "intl-phoneOptional-error"
                  : undefined
              }
              value={values.phoneOptional}
              onChange={(event) =>
                updateField("phoneOptional", event.target.value)
              }
              onBlur={() => handleBlur("phoneOptional")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.phoneOptional)
              )}`}
            />
            {fieldErrors.phoneOptional && (
              <p
                id="intl-phoneOptional-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.phoneOptional}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Section 2: Sourcing scope */}
      <fieldset className="space-y-4 border-t border-border pt-6">
        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
          02 — Product &amp; Quotation Assumption Scope
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="intl-productCategory"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Product category{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <select
              id="intl-productCategory"
              name="productCategory"
              required
              aria-invalid={Boolean(fieldErrors.productCategory)}
              aria-describedby={
                fieldErrors.productCategory
                  ? "intl-productCategory-error"
                  : undefined
              }
              value={values.productCategory}
              onChange={(event) =>
                updateField("productCategory", event.target.value)
              }
              onBlur={() => handleBlur("productCategory")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.productCategory)
              )}`}
            >
              <option value="">Select a product category...</option>
              {PRODUCT_CATEGORY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.productCategory && (
              <p
                id="intl-productCategory-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.productCategory}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="intl-technicalSpecs"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Technical specifications{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <textarea
              id="intl-technicalSpecs"
              name="technicalSpecs"
              rows={4}
              required
              placeholder="Material specs, grading, dimensions, moisture/packaging standards, labeling requirements, or destination testing expectations..."
              aria-invalid={Boolean(fieldErrors.technicalSpecs)}
              aria-describedby={
                fieldErrors.technicalSpecs
                  ? "intl-technicalSpecs-hint intl-technicalSpecs-error"
                  : "intl-technicalSpecs-hint"
              }
              value={values.technicalSpecs}
              onChange={(event) =>
                updateField("technicalSpecs", event.target.value)
              }
              onBlur={() => handleBlur("technicalSpecs")}
              className={`${inputBaseClass} resize-y ${fieldBorderClass(
                Boolean(fieldErrors.technicalSpecs)
              )}`}
            />
            <p
              id="intl-technicalSpecs-hint"
              className="mt-1.5 text-xs text-muted-slate"
            >
              Do not paste proprietary trade secrets. CAD files, artwork, and
              technical drawings are exchanged only after initial screening and
              NDA alignment via secure channels.
            </p>
            {fieldErrors.technicalSpecs && (
              <p
                id="intl-technicalSpecs-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.technicalSpecs}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-requiredQuantity"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Required quantity{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-requiredQuantity"
              name="requiredQuantity"
              type="text"
              required
              placeholder="e.g., 1 x 20ft FCL trial / 25,000 units"
              aria-invalid={Boolean(fieldErrors.requiredQuantity)}
              aria-describedby={
                fieldErrors.requiredQuantity
                  ? "intl-requiredQuantity-error"
                  : undefined
              }
              value={values.requiredQuantity}
              onChange={(event) =>
                updateField("requiredQuantity", event.target.value)
              }
              onBlur={() => handleBlur("requiredQuantity")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.requiredQuantity)
              )}`}
            />
            {fieldErrors.requiredQuantity && (
              <p
                id="intl-requiredQuantity-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.requiredQuantity}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-destinationCountry"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Destination country{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-destinationCountry"
              name="destinationCountry"
              type="text"
              required
              placeholder="e.g., Netherlands (Port of Rotterdam)"
              aria-invalid={Boolean(fieldErrors.destinationCountry)}
              aria-describedby={
                fieldErrors.destinationCountry
                  ? "intl-destinationCountry-error"
                  : undefined
              }
              value={values.destinationCountry}
              onChange={(event) =>
                updateField("destinationCountry", event.target.value)
              }
              onBlur={() => handleBlur("destinationCountry")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.destinationCountry)
              )}`}
            />
            {fieldErrors.destinationCountry && (
              <p
                id="intl-destinationCountry-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.destinationCountry}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-deliveryTerms"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Delivery terms{" "}
              <span className="font-normal text-muted-slate">
                (optional manufacturer quotation assumption)
              </span>
            </label>
            <select
              id="intl-deliveryTerms"
              name="deliveryTerms"
              aria-invalid={Boolean(fieldErrors.deliveryTerms)}
              aria-describedby={
                fieldErrors.deliveryTerms
                  ? "intl-deliveryTerms-hint intl-deliveryTerms-error"
                  : "intl-deliveryTerms-hint"
              }
              value={values.deliveryTerms}
              onChange={(event) =>
                updateField("deliveryTerms", event.target.value)
              }
              onBlur={() => handleBlur("deliveryTerms")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.deliveryTerms)
              )}`}
            >
              <option value="">No preference / undecided</option>
              {DELIVERY_TERM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <p
              id="intl-deliveryTerms-hint"
              className="mt-1.5 text-xs text-muted-slate"
            >
              Used solely as manufacturer quotation term assumptions to keep
              RFQs comparable—not agency shipping, export, or customs brokerage
              services.
            </p>
            {fieldErrors.deliveryTerms && (
              <p
                id="intl-deliveryTerms-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.deliveryTerms}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="intl-targetTimeline"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Target timeline{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="intl-targetTimeline"
              name="targetTimeline"
              type="text"
              required
              placeholder="e.g., Shortlist in 4 weeks, shipment in Q3"
              aria-invalid={Boolean(fieldErrors.targetTimeline)}
              aria-describedby={
                fieldErrors.targetTimeline
                  ? "intl-targetTimeline-error"
                  : undefined
              }
              value={values.targetTimeline}
              onChange={(event) =>
                updateField("targetTimeline", event.target.value)
              }
              onBlur={() => handleBlur("targetTimeline")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.targetTimeline)
              )}`}
            />
            {fieldErrors.targetTimeline && (
              <p
                id="intl-targetTimeline-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.targetTimeline}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="intl-assistanceType"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Type of assistance{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <select
              id="intl-assistanceType"
              name="assistanceType"
              required
              aria-invalid={Boolean(fieldErrors.assistanceType)}
              aria-describedby={
                fieldErrors.assistanceType
                  ? "intl-assistanceType-error"
                  : undefined
              }
              value={values.assistanceType}
              onChange={(event) =>
                updateField("assistanceType", event.target.value)
              }
              onBlur={() => handleBlur("assistanceType")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.assistanceType)
              )}`}
            >
              <option value="">Select assistance required...</option>
              {ASSISTANCE_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.assistanceType && (
              <p
                id="intl-assistanceType-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.assistanceType}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="intl-additionalNotes"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Additional notes{" "}
              <span className="font-normal text-muted-slate">
                (optional — preferred quote currency, regulatory notes)
              </span>
            </label>
            <textarea
              id="intl-additionalNotes"
              name="additionalNotes"
              rows={3}
              placeholder="Optional preferred manufacturer quotation currency (e.g., USD, EUR, GBP, INR), time zone preference, or destination import requirements to note..."
              aria-invalid={Boolean(fieldErrors.additionalNotes)}
              aria-describedby={
                fieldErrors.additionalNotes
                  ? "intl-additionalNotes-error"
                  : undefined
              }
              value={values.additionalNotes}
              onChange={(event) =>
                updateField("additionalNotes", event.target.value)
              }
              onBlur={() => handleBlur("additionalNotes")}
              className={`${inputBaseClass} resize-y ${fieldBorderClass(
                Boolean(fieldErrors.additionalNotes)
              )}`}
            />
            {fieldErrors.additionalNotes && (
              <p
                id="intl-additionalNotes-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.additionalNotes}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* No file upload / NDA channel note */}
      <div className="flex items-start gap-3 rounded-sm border border-border bg-warm-white px-4 py-3 text-xs leading-relaxed text-slate">
        <Lock
          className="mt-0.5 h-4 w-4 shrink-0 text-teal"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-navy">
            No file uploads on this form:
          </strong>{" "}
          This intake is intentionally text-only for security and privacy.
          Proprietary technical drawings, CAD files, artwork, or spec sheets are
          shared only after initial screening and NDA setup via secure channels.
        </p>
      </div>

      {/* Section 3: Consent & Legal Boundary */}
      <fieldset className="space-y-4 border-t border-border pt-6">
        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
          03 — Role Acknowledgement &amp; Submission
        </legend>

        <div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-slate sm:text-sm">
            <input
              id="intl-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              aria-invalid={Boolean(fieldErrors.consent)}
              aria-describedby={
                fieldErrors.consent ? "intl-consent-error" : undefined
              }
              onChange={(event) => updateField("consent", event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-border-strong accent-teal"
            />
            <span>
              I understand that {siteConfig.brandName} operates as an
              independent buyer-side sourcing desk (not an exporter of record,
              importer of record, customs broker, freight forwarder, or testing
              laboratory), and I have reviewed the{" "}
              <Link
                href="/legal/privacy-policy"
                className="font-medium text-teal-hover underline underline-offset-2 hover:text-navy"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent && (
            <p
              id="intl-consent-error"
              className="mt-1.5 text-xs font-medium text-error"
            >
              {fieldErrors.consent}
            </p>
          )}
        </div>

        <p className="rounded-sm border border-border bg-warm-white px-4 py-3 text-xs leading-relaxed text-muted-slate">
          Submitting an enquiry{" "}
          <strong className="font-semibold text-navy">
            does not create a client-agency relationship
          </strong>
          , exclusive mandate, or fee obligation until project scope and a
          formal service agreement are accepted by both parties.
        </p>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-65"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isSubmitting
                ? "Submitting sourcing brief..."
                : "Submit International Sourcing Brief"}
            </span>
          </button>
          <p className="text-xs text-muted-slate">
            {siteConfig.responseCommitment}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
