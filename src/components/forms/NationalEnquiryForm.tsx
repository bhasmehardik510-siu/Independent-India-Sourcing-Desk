"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  Lock,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  ASSISTANCE_TYPE_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
  nationalEnquirySchema,
} from "@/lib/enquiry-schema";

type NationalFieldKey =
  | "fullName"
  | "companyName"
  | "workEmail"
  | "phone"
  | "cityState"
  | "productCategory"
  | "specifications"
  | "estimatedQuantity"
  | "deliveryLocation"
  | "timeline"
  | "assistanceType"
  | "additionalNotes"
  | "consent";

interface NationalFormValues {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  cityState: string;
  productCategory: string;
  specifications: string;
  estimatedQuantity: string;
  deliveryLocation: string;
  timeline: string;
  assistanceType: string;
  additionalNotes: string;
  consent: boolean;
  companyWebsite: string;
}

type FieldErrors = Partial<Record<NationalFieldKey, string>>;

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

const FIELD_ORDER: readonly NationalFieldKey[] = [
  "fullName",
  "companyName",
  "workEmail",
  "phone",
  "cityState",
  "productCategory",
  "specifications",
  "estimatedQuantity",
  "deliveryLocation",
  "timeline",
  "assistanceType",
  "additionalNotes",
  "consent",
];

const FIELD_LABELS: Record<NationalFieldKey, string> = {
  fullName: "Full name",
  companyName: "Company name",
  workEmail: "Work email",
  phone: "Phone number",
  cityState: "City & State",
  productCategory: "Product category",
  specifications: "Product specifications",
  estimatedQuantity: "Estimated order quantity",
  deliveryLocation: "Delivery location",
  timeline: "Target timeline",
  assistanceType: "Type of assistance",
  additionalNotes: "Additional notes",
  consent: "Independent buyer-side acknowledgement",
};

const INITIAL_VALUES: NationalFormValues = {
  fullName: "",
  companyName: "",
  workEmail: "",
  phone: "",
  cityState: "",
  productCategory: "",
  specifications: "",
  estimatedQuantity: "",
  deliveryLocation: "",
  timeline: "",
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

function fieldId(key: NationalFieldKey): string {
  return `nat-${key}`;
}

export function NationalEnquiryForm() {
  const [values, setValues] = useState<NationalFormValues>(INITIAL_VALUES);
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

  function updateField<K extends keyof NationalFormValues>(
    key: K,
    nextValue: NationalFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    if (key !== "companyWebsite" && fieldErrors[key as NationalFieldKey]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as NationalFieldKey];
        return next;
      });
    }
  }

  function handleBlur(key: Exclude<NationalFieldKey, "consent">) {
    const rawValue = values[key];
    if (rawValue.trim() === "") {
      return;
    }

    const fieldSchema = nationalEnquirySchema.shape[key];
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
      track: "national" as const,
      fullName: values.fullName,
      companyName: values.companyName,
      workEmail: values.workEmail,
      phone: values.phone,
      cityState: values.cityState,
      productCategory: values.productCategory,
      specifications: values.specifications,
      estimatedQuantity: values.estimatedQuantity,
      deliveryLocation: values.deliveryLocation,
      timeline: values.timeline,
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
    const parsed = nationalEnquirySchema.safeParse(payload);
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
              Journey A · National Sourcing Brief (INR)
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
      aria-label="National Sourcing Brief form (INR)"
    >
      {/* Form header strip */}
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-hover">
            <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Journey A · National Sourcing (India / INR)</span>
          </p>
          <h2 className="mt-1 font-heading text-xl font-semibold text-navy sm:text-2xl">
            Domestic Requirement Brief
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate">
            For Indian brands, SMEs, and procurement teams sourcing from
            manufacturers within India. Budgets, quotations, and agency service
            fees are framed in <strong className="font-semibold text-navy">INR</strong>.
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
        <label htmlFor="nat-companyWebsite">Company website</label>
        <input
          id="nat-companyWebsite"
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
          01 — Buyer Contact Details
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nat-fullName"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Full name <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? "nat-fullName-error" : undefined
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
                id="nat-fullName-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-companyName"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Company name{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              required
              aria-invalid={Boolean(fieldErrors.companyName)}
              aria-describedby={
                fieldErrors.companyName ? "nat-companyName-error" : undefined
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
                id="nat-companyName-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.companyName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-workEmail"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Work email <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-workEmail"
              name="workEmail"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(fieldErrors.workEmail)}
              aria-describedby={
                fieldErrors.workEmail ? "nat-workEmail-error" : undefined
              }
              value={values.workEmail}
              onChange={(event) => updateField("workEmail", event.target.value)}
              onBlur={() => handleBlur("workEmail")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.workEmail)
              )}`}
            />
            {fieldErrors.workEmail && (
              <p
                id="nat-workEmail-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.workEmail}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-phone"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Phone number{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="+91 ..."
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "nat-phone-error" : undefined}
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              onBlur={() => handleBlur("phone")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.phone)
              )}`}
            />
            {fieldErrors.phone && (
              <p
                id="nat-phone-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="nat-cityState"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              City &amp; State{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-cityState"
              name="cityState"
              type="text"
              required
              placeholder="e.g., Pune, Maharashtra"
              aria-invalid={Boolean(fieldErrors.cityState)}
              aria-describedby={
                fieldErrors.cityState ? "nat-cityState-error" : undefined
              }
              value={values.cityState}
              onChange={(event) => updateField("cityState", event.target.value)}
              onBlur={() => handleBlur("cityState")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.cityState)
              )}`}
            />
            {fieldErrors.cityState && (
              <p
                id="nat-cityState-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.cityState}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Section 2: Sourcing scope */}
      <fieldset className="space-y-4 border-t border-border pt-6">
        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
          02 — Product &amp; Commercial Requirement (INR)
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="nat-productCategory"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Product category{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <select
              id="nat-productCategory"
              name="productCategory"
              required
              aria-invalid={Boolean(fieldErrors.productCategory)}
              aria-describedby={
                fieldErrors.productCategory
                  ? "nat-productCategory-error"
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
                id="nat-productCategory-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.productCategory}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="nat-specifications"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Product specifications{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <textarea
              id="nat-specifications"
              name="specifications"
              rows={4}
              required
              placeholder="Material grade, dimensions, GSM/ply, print/finish requirements, or quality standards..."
              aria-invalid={Boolean(fieldErrors.specifications)}
              aria-describedby={
                fieldErrors.specifications
                  ? "nat-specifications-hint nat-specifications-error"
                  : "nat-specifications-hint"
              }
              value={values.specifications}
              onChange={(event) =>
                updateField("specifications", event.target.value)
              }
              onBlur={() => handleBlur("specifications")}
              className={`${inputBaseClass} resize-y ${fieldBorderClass(
                Boolean(fieldErrors.specifications)
              )}`}
            />
            <p
              id="nat-specifications-hint"
              className="mt-1.5 text-xs text-muted-slate"
            >
              Do not paste confidential trade secrets. Proprietary drawings,
              artwork, and CAD files are shared only after initial screening and
              NDA setup via secure channels.
            </p>
            {fieldErrors.specifications && (
              <p
                id="nat-specifications-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.specifications}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-estimatedQuantity"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Estimated order quantity{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-estimatedQuantity"
              name="estimatedQuantity"
              type="text"
              required
              placeholder="e.g., 10,000 units per batch / 5 MT monthly"
              aria-invalid={Boolean(fieldErrors.estimatedQuantity)}
              aria-describedby={
                fieldErrors.estimatedQuantity
                  ? "nat-estimatedQuantity-error"
                  : undefined
              }
              value={values.estimatedQuantity}
              onChange={(event) =>
                updateField("estimatedQuantity", event.target.value)
              }
              onBlur={() => handleBlur("estimatedQuantity")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.estimatedQuantity)
              )}`}
            />
            {fieldErrors.estimatedQuantity && (
              <p
                id="nat-estimatedQuantity-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.estimatedQuantity}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-deliveryLocation"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Delivery location{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-deliveryLocation"
              name="deliveryLocation"
              type="text"
              required
              placeholder="e.g., Bhiwandi warehouse, Maharashtra"
              aria-invalid={Boolean(fieldErrors.deliveryLocation)}
              aria-describedby={
                fieldErrors.deliveryLocation
                  ? "nat-deliveryLocation-error"
                  : undefined
              }
              value={values.deliveryLocation}
              onChange={(event) =>
                updateField("deliveryLocation", event.target.value)
              }
              onBlur={() => handleBlur("deliveryLocation")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.deliveryLocation)
              )}`}
            />
            {fieldErrors.deliveryLocation && (
              <p
                id="nat-deliveryLocation-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.deliveryLocation}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-timeline"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Target timeline{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="nat-timeline"
              name="timeline"
              type="text"
              required
              placeholder="e.g., Samples in 3 weeks, PO in 6 weeks"
              aria-invalid={Boolean(fieldErrors.timeline)}
              aria-describedby={
                fieldErrors.timeline ? "nat-timeline-error" : undefined
              }
              value={values.timeline}
              onChange={(event) => updateField("timeline", event.target.value)}
              onBlur={() => handleBlur("timeline")}
              className={`${inputBaseClass} ${fieldBorderClass(
                Boolean(fieldErrors.timeline)
              )}`}
            />
            {fieldErrors.timeline && (
              <p
                id="nat-timeline-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.timeline}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nat-assistanceType"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Type of assistance{" "}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <select
              id="nat-assistanceType"
              name="assistanceType"
              required
              aria-invalid={Boolean(fieldErrors.assistanceType)}
              aria-describedby={
                fieldErrors.assistanceType
                  ? "nat-assistanceType-error"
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
                id="nat-assistanceType-error"
                className="mt-1.5 text-xs font-medium text-error"
              >
                {fieldErrors.assistanceType}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="nat-additionalNotes"
              className="mb-1.5 block text-xs font-semibold text-navy sm:text-sm"
            >
              Additional notes{" "}
              <span className="font-normal text-muted-slate">
                (optional — target budget in INR, compliance expectations)
              </span>
            </label>
            <textarea
              id="nat-additionalNotes"
              name="additionalNotes"
              rows={3}
              placeholder="Optional target unit price range in INR (excl. GST), preferred manufacturing regions, or repeat-order context..."
              aria-invalid={Boolean(fieldErrors.additionalNotes)}
              aria-describedby={
                fieldErrors.additionalNotes
                  ? "nat-additionalNotes-error"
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
                id="nat-additionalNotes-error"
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
          This intake is intentionally text-only for security and privacy. If
          your requirement involves proprietary drawings, CAD files, artwork,
          or sensitive BOMs, we arrange NDA-aligned secure file sharing only
          after initial feasibility screening.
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
              id="nat-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              aria-invalid={Boolean(fieldErrors.consent)}
              aria-describedby={
                fieldErrors.consent ? "nat-consent-error" : undefined
              }
              onChange={(event) => updateField("consent", event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-border-strong accent-teal"
            />
            <span>
              I understand that {siteConfig.brandName} operates as an
              independent buyer-side sourcing desk (not a manufacturer,
              reseller, or testing laboratory), and I have reviewed the{" "}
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
              id="nat-consent-error"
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
                : "Submit National Sourcing Brief"}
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
