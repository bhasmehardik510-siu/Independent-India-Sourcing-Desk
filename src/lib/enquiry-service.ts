import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import type {
  EnquiryPayload,
  InternationalEnquiryPayload,
  NationalEnquiryPayload,
} from "@/lib/enquiry-schema";

export const REQUIRED_SMTP_ENV_VARS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "ENQUIRY_TO_EMAIL",
] as const;

export type SanitizedNationalEnquiry = Omit<
  NationalEnquiryPayload,
  "companyWebsite" | "formLoadedAt"
>;

export type SanitizedInternationalEnquiry = Omit<
  InternationalEnquiryPayload,
  "companyWebsite" | "formLoadedAt"
>;

export type SanitizedEnquiryPayload =
  | SanitizedNationalEnquiry
  | SanitizedInternationalEnquiry;

export interface EnquiryRecord {
  referenceId: string;
  receivedAt: string;
  track: EnquiryPayload["track"];
  payload: SanitizedEnquiryPayload;
}

export interface MailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface EnquiryLogger {
  warn: (message: string, meta?: unknown) => void;
  error: (message: string, meta?: unknown) => void;
}

export interface EnquiryDeps {
  now?: () => Date;
  generateSuffix?: () => string;
  env?: Record<string, string | undefined>;
  writeRecord?: (record: EnquiryRecord) => Promise<void>;
  sendMail?: (message: MailMessage) => Promise<void>;
  postWebhook?: (url: string, record: EnquiryRecord) => Promise<void>;
  logger?: EnquiryLogger;
}

export type EnquiryResult =
  | {
      ok: true;
      status: 200;
      referenceId: string;
      acknowledgedWithin: "2 working days";
      deliveryChannel?: "smtp" | "webhook" | "smtp+webhook";
      message: string;
    }
  | {
      ok: false;
      status: 503;
      code: "SMTP_NOT_CONFIGURED";
      referenceId: string;
      missingEnvVars: string[];
      message: string;
    }
  | {
      ok: false;
      status: 503;
      code: "SMTP_DELIVERY_FAILED";
      referenceId: string;
      message: string;
    };

function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(/[\x00-\x1F\x7F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiLine(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

function sanitizeOptionalSingleLine(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const cleaned = sanitizeSingleLine(value);
  return cleaned.length > 0 ? cleaned : undefined;
}

function sanitizeOptionalMultiLine(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const cleaned = sanitizeMultiLine(value);
  return cleaned.length > 0 ? cleaned : undefined;
}

function sanitizePayload(payload: EnquiryPayload): SanitizedEnquiryPayload {
  const common = {
    fullName: sanitizeSingleLine(payload.fullName),
    companyName: sanitizeSingleLine(payload.companyName),
    productCategory: sanitizeSingleLine(payload.productCategory),
    assistanceType: sanitizeSingleLine(
      payload.assistanceType
    ) as EnquiryPayload["assistanceType"],
    additionalNotes: sanitizeOptionalMultiLine(payload.additionalNotes),
    consent: payload.consent,
  };

  if (payload.track === "national") {
    return {
      track: "national",
      ...common,
      workEmail: sanitizeSingleLine(payload.workEmail),
      phone: sanitizeSingleLine(payload.phone),
      cityState: sanitizeSingleLine(payload.cityState),
      specifications: sanitizeMultiLine(payload.specifications),
      estimatedQuantity: sanitizeSingleLine(payload.estimatedQuantity),
      deliveryLocation: sanitizeSingleLine(payload.deliveryLocation),
      timeline: sanitizeSingleLine(payload.timeline),
    };
  }

  return {
    track: "international",
    ...common,
    businessEmail: sanitizeSingleLine(payload.businessEmail),
    country: sanitizeSingleLine(payload.country),
    phoneOptional: sanitizeOptionalSingleLine(payload.phoneOptional),
    technicalSpecs: sanitizeMultiLine(payload.technicalSpecs),
    requiredQuantity: sanitizeSingleLine(payload.requiredQuantity),
    destinationCountry: sanitizeSingleLine(payload.destinationCountry),
    deliveryTerms: payload.deliveryTerms
      ? (sanitizeSingleLine(
          payload.deliveryTerms
        ) as InternationalEnquiryPayload["deliveryTerms"])
      : undefined,
    targetTimeline: sanitizeSingleLine(payload.targetTimeline),
  };
}

function generateReferenceId(date: Date, generateSuffix: () => string): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const suffix = generateSuffix()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 4)
    .padEnd(4, "0");
  return `ENQ-${year}${month}${day}-${suffix}`;
}

async function defaultWriteRecord(record: EnquiryRecord): Promise<void> {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "enquiries.jsonl");
  await fs.mkdir(dataDir, { recursive: true });
  await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
}

async function defaultPostWebhook(
  url: string,
  record: EnquiryRecord
): Promise<void> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`Webhook responded with HTTP ${response.status}`);
  }
}

function createDefaultSendMail(
  env: Record<string, string | undefined>
): (message: MailMessage) => Promise<void> {
  return async (message: MailMessage) => {
    const port = Number.parseInt(env.SMTP_PORT ?? "587", 10) || 587;
    const secure = env.SMTP_SECURE === "true" || port === 465;
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
    await transporter.sendMail(message);
  };
}

function formatEmailBody(record: EnquiryRecord): string {
  const { referenceId, receivedAt, payload } = record;
  const trackLabel =
    payload.track === "national"
      ? "National Buyer Brief (India / INR)"
      : "International Buyer Brief (Cross-Border)";

  const detailLines: Array<[string, string | undefined]> =
    payload.track === "national"
      ? [
          ["Full Name", payload.fullName],
          ["Company Name", payload.companyName],
          ["Work Email", payload.workEmail],
          ["Phone", payload.phone],
          ["City & State", payload.cityState],
          ["Product Category", payload.productCategory],
          ["Estimated Quantity", payload.estimatedQuantity],
          ["Delivery Location", payload.deliveryLocation],
          ["Target Timeline", payload.timeline],
          ["Assistance Needed", payload.assistanceType],
        ]
      : [
          ["Full Name", payload.fullName],
          ["Company Name", payload.companyName],
          ["Business Email", payload.businessEmail],
          ["Country", payload.country],
          ["Phone (Optional)", payload.phoneOptional],
          ["Product Category", payload.productCategory],
          ["Required Quantity", payload.requiredQuantity],
          ["Destination Country", payload.destinationCountry],
          ["Preferred Delivery Terms", payload.deliveryTerms],
          ["Target Timeline", payload.targetTimeline],
          ["Assistance Needed", payload.assistanceType],
        ];

  const specs =
    payload.track === "national"
      ? payload.specifications
      : payload.technicalSpecs;

  const lines = [
    `Reference ID: ${referenceId}`,
    `Received At (UTC): ${receivedAt}`,
    `Buyer Track: ${trackLabel}`,
    "",
    ...detailLines
      .filter(([, value]) => Boolean(value))
      .map(([label, value]) => `${label}: ${value}`),
    "",
    "Specifications / Scope:",
    specs,
  ];

  if (payload.additionalNotes) {
    lines.push("", "Additional Notes:", payload.additionalNotes);
  }

  return lines.join("\n");
}

function extractErrorMeta(err: unknown): { code?: string; message: string } {
  if (err && typeof err === "object") {
    const maybeErr = err as { code?: unknown; message?: unknown };
    return {
      code: typeof maybeErr.code === "string" ? maybeErr.code : undefined,
      message:
        typeof maybeErr.message === "string"
          ? maybeErr.message
          : "Unknown error",
    };
  }
  return { message: String(err) };
}

export async function processEnquiry(
  payload: EnquiryPayload,
  deps: EnquiryDeps = {}
): Promise<EnquiryResult> {
  const now = deps.now ?? (() => new Date());
  const generateSuffix =
    deps.generateSuffix ?? (() => crypto.randomBytes(2).toString("hex"));
  const env = deps.env ?? process.env;
  const writeRecord = deps.writeRecord ?? defaultWriteRecord;
  const postWebhook = deps.postWebhook ?? defaultPostWebhook;
  const logger: EnquiryLogger = deps.logger ?? {
    warn: (message, meta) => console.warn(message, meta),
    error: (message, meta) => console.error(message, meta),
  };

  const timestamp = now();
  const referenceId = generateReferenceId(timestamp, generateSuffix);
  const sanitized = sanitizePayload(payload);
  const record: EnquiryRecord = {
    referenceId,
    receivedAt: timestamp.toISOString(),
    track: sanitized.track,
    payload: sanitized,
  };

  /**
   * Ephemeral local scratch log for single-server / local development only.
   * Serverless platforms (e.g., Vercel) do not persist local disk writes across
   * invocations, so this file must never be treated as a durable backup.
   */
  try {
    await writeRecord(record);
  } catch (err) {
    const meta = extractErrorMeta(err);
    logger.warn("enquiry_persistence_failed", {
      referenceId,
      code: meta.code,
      message: meta.message,
    });
  }

  let webhookDelivered = false;
  const webhookUrl = env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await postWebhook(webhookUrl, record);
      webhookDelivered = true;
    } catch (err) {
      const meta = extractErrorMeta(err);
      logger.warn("enquiry_webhook_failed", {
        referenceId,
        message: meta.message,
      });
    }
  }

  const missingEnvVars = REQUIRED_SMTP_ENV_VARS.filter((key) => {
    const value = env[key];
    return !value || value.trim().length === 0;
  });

  if (missingEnvVars.length > 0) {
    if (webhookDelivered) {
      return {
        ok: true,
        status: 200,
        referenceId,
        acknowledgedWithin: "2 working days",
        deliveryChannel: "webhook",
        message:
          "Your sourcing brief has been submitted. We aim to acknowledge sourcing enquiries within two working days.",
      };
    }

    const fallbackEmail = env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
    const message = fallbackEmail
      ? `Your sourcing brief could not be dispatched automatically because outbound SMTP/webhook routing is not configured on this server. Please email your reference ID (${referenceId}) to ${fallbackEmail}.`
      : "Outbound enquiry delivery (SMTP or webhook) is not configured on this deployment yet, and no fallback contact email is set. Configure SMTP_* or ENQUIRY_WEBHOOK_URL (and NEXT_PUBLIC_CONTACT_EMAIL) in environment variables before accepting live buyer briefs.";

    return {
      ok: false,
      status: 503,
      code: "SMTP_NOT_CONFIGURED",
      missingEnvVars: [...missingEnvVars],
      referenceId,
      message,
    };
  }

  const sendMail = deps.sendMail ?? createDefaultSendMail(env);
  const trackLabel =
    sanitized.track === "national" ? "National (INR)" : "International";
  const replyTo =
    sanitized.track === "national"
      ? sanitized.workEmail
      : sanitized.businessEmail;
  const fromEmail = sanitizeSingleLine(
    env.ENQUIRY_FROM_EMAIL?.trim() || env.SMTP_USER!
  );
  const toEmail = sanitizeSingleLine(env.ENQUIRY_TO_EMAIL!);

  const mailMessage: MailMessage = {
    from: fromEmail,
    to: toEmail,
    replyTo,
    subject: sanitizeSingleLine(
      `[${referenceId}] ${trackLabel} Sourcing Brief — ${sanitized.companyName} (${sanitized.productCategory})`
    ),
    text: formatEmailBody(record),
  };

  try {
    await sendMail(mailMessage);
  } catch (err) {
    const meta = extractErrorMeta(err);
    logger.error("enquiry_smtp_delivery_failed", {
      referenceId,
      code: meta.code,
      message: meta.message,
    });
    return {
      ok: false,
      status: 503,
      code: "SMTP_DELIVERY_FAILED",
      referenceId,
      message:
        "Outbound email delivery failed while sending your sourcing brief. Please retry shortly or reference your enquiry ID with the desk.",
    };
  }

  return {
    ok: true,
    status: 200,
    referenceId,
    acknowledgedWithin: "2 working days",
    deliveryChannel: webhookDelivered ? "smtp+webhook" : "smtp",
    message:
      "Your sourcing brief has been submitted. We aim to acknowledge sourcing enquiries within two working days.",
  };
}
