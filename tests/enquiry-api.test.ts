import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs/promises";
import nodemailer from "nodemailer";
import {
  nationalEnquirySchema,
  internationalEnquirySchema,
  enquiryPayloadSchema,
  PRODUCT_CATEGORY_OPTIONS,
  DELIVERY_TERM_OPTIONS,
  ASSISTANCE_TYPE_OPTIONS,
} from "@/lib/enquiry-schema";
import {
  checkRateLimit,
  resetRateLimitStore,
  MAX_TRACKED_IPS,
  getRateLimitStoreSize,
} from "@/lib/rate-limit";
import { processEnquiry, type EnquiryRecord } from "@/lib/enquiry-service";
import { POST } from "@/app/api/enquiry/route";
import { getActiveIndustries } from "@/config/industries";

function createValidNationalPayload(overrides: Record<string, unknown> = {}) {
  return {
    track: "national" as const,
    fullName: "Aarav Deshmukh",
    companyName: "Vidarbha Agro Foods Pvt Ltd",
    workEmail: "aarav@vidarbhaagro.example",
    phone: "+91 98230 11223",
    cityState: "Nagpur, Maharashtra",
    productCategory: "Printing & Packaging",
    specifications: "5-ply corrugated shipping cartons, 400x300x250mm, 180 GSM kraft outer, 2-color flexo print",
    estimatedQuantity: "10,000 cartons per quarter",
    deliveryLocation: "MIHAN SEZ, Nagpur, Maharashtra",
    timeline: "Initial trial batch within 4 weeks",
    assistanceType: "Supplier Discovery & Screening",
    additionalNotes: "Prefer converters within Maharashtra or Gujarat.",
    consent: true as const,
    ...overrides,
  };
}

function createValidInternationalPayload(overrides: Record<string, unknown> = {}) {
  return {
    track: "international" as const,
    fullName: "Elena Rostova",
    companyName: "Nordic Pantry Imports GmbH",
    businessEmail: "elena@nordicpantry.example",
    country: "Germany",
    phoneOptional: "+49 40 5550192",
    productCategory: "Food & Agriculture",
    technicalSpecs: "Dehydrated red onion flakes, moisture max 5%, food-grade poly-lined 20kg kraft bags",
    requiredQuantity: "1 x 20ft FCL (~8 MT) initial trial",
    destinationCountry: "Germany (Port of Hamburg)",
    deliveryTerms: "FOB (Free On Board)",
    targetTimeline: "Dispatch readiness within 6-8 weeks",
    assistanceType: "End-to-End Sourcing Support",
    additionalNotes: "Require FSSAI-licensed processor and pre-shipment NABL pesticide residue test coordination.",
    consent: true as const,
    ...overrides,
  };
}

function buildRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/enquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "203.0.113.42",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("Enquiry Validation Schemas (src/lib/enquiry-schema.ts)", () => {
  it("syncs PRODUCT_CATEGORY_OPTIONS with active industries plus exploratory option", () => {
    const activeNames = getActiveIndustries().map((item) => item.name);
    for (const name of activeNames) {
      expect(PRODUCT_CATEGORY_OPTIONS).toContain(name);
    }
    expect(PRODUCT_CATEGORY_OPTIONS).toContain(
      "Other / Exploratory Requirement (Subject to Feasibility Screening)"
    );
    expect(PRODUCT_CATEGORY_OPTIONS).not.toContain("Textiles & Apparel");
    expect(DELIVERY_TERM_OPTIONS).toEqual([
      "EXW (Ex Works)",
      "FOB (Free On Board)",
      "CIF (Cost, Insurance & Freight)",
      "CFR (Cost & Freight)",
      "FCA (Free Carrier)",
      "Not yet decided / Need guidance",
    ]);
    expect(ASSISTANCE_TYPE_OPTIONS).toEqual([
      "Supplier Discovery & Screening",
      "Supplier Qualification & Assessment",
      "RFQ & Quotation Comparison",
      "Sample Coordination",
      "Factory Visit / Independent Inspection Coordination",
      "End-to-End Sourcing Support",
    ]);
  });

  it("validates both valid national and international payloads", () => {
    const nationalResult = enquiryPayloadSchema.safeParse(createValidNationalPayload());
    expect(nationalResult.success).toBe(true);

    const nationalDirect = nationalEnquirySchema.safeParse(createValidNationalPayload());
    expect(nationalDirect.success).toBe(true);

    const internationalResult = enquiryPayloadSchema.safeParse(
      createValidInternationalPayload()
    );
    expect(internationalResult.success).toBe(true);

    const internationalDirect = internationalEnquirySchema.safeParse(
      createValidInternationalPayload()
    );
    expect(internationalDirect.success).toBe(true);
  });

  it("rejects missing consent and invalid emails with field-level errors", () => {
    const badNational = enquiryPayloadSchema.safeParse(
      createValidNationalPayload({
        workEmail: "not-an-email",
        consent: false,
      })
    );
    expect(badNational.success).toBe(false);
    if (!badNational.success) {
      const fieldErrors = badNational.error.flatten().fieldErrors as Record<
        string,
        string[] | undefined
      >;
      expect(fieldErrors.workEmail?.length).toBeGreaterThan(0);
      expect(fieldErrors.consent?.length).toBeGreaterThan(0);
    }

    const badInternational = enquiryPayloadSchema.safeParse(
      createValidInternationalPayload({
        businessEmail: "bad@",
        consent: undefined,
      })
    );
    expect(badInternational.success).toBe(false);
    if (!badInternational.success) {
      const fieldErrors = badInternational.error.flatten().fieldErrors as Record<
        string,
        string[] | undefined
      >;
      expect(fieldErrors.businessEmail?.length).toBeGreaterThan(0);
      expect(fieldErrors.consent?.length).toBeGreaterThan(0);
    }
  });
});

describe("Sliding Window Rate Limiter (src/lib/rate-limit.ts)", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("allows 5 requests per 15 minutes and blocks the 6th with retryAfterSeconds", () => {
    const baseTime = 1_700_000_000_000;
    for (let i = 0; i < 5; i += 1) {
      const res = checkRateLimit("198.51.100.10", baseTime + i * 1000);
      expect(res.allowed).toBe(true);
      expect(res.remaining).toBe(4 - i);
      expect(res.retryAfterSeconds).toBe(0);
    }

    const blocked = checkRateLimit("198.51.100.10", baseTime + 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    const otherIp = checkRateLimit("198.51.100.11", baseTime + 10_000);
    expect(otherIp.allowed).toBe(true);
    expect(otherIp.remaining).toBe(4);

    // After 15 minutes (900,000 ms), window slides and allows again
    const afterWindow = checkRateLimit("198.51.100.10", baseTime + 900_000);
    expect(afterWindow.allowed).toBe(true);
  });

  it("evicts the oldest IP entry when active IPs exceed MAX_TRACKED_IPS", () => {
    const baseTime = 1_700_000_000_000;

    // Exhaust the oldest IP's 5-request quota first
    for (let j = 0; j < 5; j += 1) {
      checkRateLimit("198.51.0.0", baseTime);
    }
    expect(checkRateLimit("198.51.0.0", baseTime).allowed).toBe(false);

    // Fill remaining slots up to MAX_TRACKED_IPS with distinct active IPs
    for (let i = 1; i < MAX_TRACKED_IPS; i += 1) {
      checkRateLimit(`198.51.${Math.floor(i / 256)}.${i % 256}`, baseTime + 100);
    }
    expect(getRateLimitStoreSize()).toBe(MAX_TRACKED_IPS);

    // Adding one more distinct active IP evicts the oldest IP ("198.51.0.0")
    checkRateLimit("203.0.113.250", baseTime + 200);
    expect(getRateLimitStoreSize()).toBe(MAX_TRACKED_IPS);

    // Oldest IP was evicted so it starts fresh instead of staying blocked
    const reAdmitted = checkRateLimit("198.51.0.0", baseTime + 300);
    expect(reAdmitted.allowed).toBe(true);
    expect(reAdmitted.remaining).toBe(4);
  });
});

describe("Enquiry Service (src/lib/enquiry-service.ts)", () => {
  it("handles read-only filesystem (EROFS) in writeRecord gracefully without throwing 500", async () => {
    const warn = vi.fn();
    const error = vi.fn();
    const sendMail = vi.fn().mockResolvedValue(undefined);
    const writeRecord = vi.fn().mockRejectedValue(
      Object.assign(new Error("EROFS: read-only file system"), { code: "EROFS" })
    );

    const parsed = enquiryPayloadSchema.parse(createValidNationalPayload());
    const result = await processEnquiry(parsed, {
      now: () => new Date("2026-12-27T08:00:00Z"),
      writeRecord,
      sendMail,
      logger: { warn, error },
      env: {
        SMTP_HOST: "smtp.example.com",
        SMTP_PORT: "587",
        SMTP_USER: "user@example.com",
        SMTP_PASS: "secret",
        ENQUIRY_TO_EMAIL: "desk@example.com",
        ENQUIRY_FROM_EMAIL: "noreply@example.com",
      },
    });

    expect(writeRecord).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(result.ok).toBe(true);
    expect(result.status).toBe(200);
    expect(result.referenceId).toMatch(/^ENQ-20261227-[A-Z0-9]{4}$/);
  });

  it("returns 503 SMTP_NOT_CONFIGURED with missingEnvVars and referenceId when SMTP is unconfigured", async () => {
    const written: EnquiryRecord[] = [];
    const sendMail = vi.fn();
    const parsed = enquiryPayloadSchema.parse(createValidInternationalPayload());

    const result = await processEnquiry(parsed, {
      now: () => new Date("2026-12-27T09:30:00Z"),
      writeRecord: async (record) => {
        written.push(record);
      },
      sendMail,
      env: {
        SMTP_HOST: "smtp.example.com",
        SMTP_PORT: "587",
        SMTP_USER: "",
        SMTP_PASS: "",
        ENQUIRY_TO_EMAIL: "desk@example.com",
      },
    });

    expect(written).toHaveLength(1);
    expect(sendMail).not.toHaveBeenCalled();
    expect(result).toEqual({
      ok: false,
      status: 503,
      code: "SMTP_NOT_CONFIGURED",
      missingEnvVars: ["SMTP_USER", "SMTP_PASS"],
      referenceId: expect.stringMatching(/^ENQ-20261227-[A-Z0-9]{4}$/),
      message: expect.stringContaining("not configured"),
    });
  });

  it("returns 200 OK via webhook delivery when SMTP is unconfigured but ENQUIRY_WEBHOOK_URL succeeds", async () => {
    const written: EnquiryRecord[] = [];
    const sendMail = vi.fn();
    const postWebhook = vi.fn().mockResolvedValue(undefined);
    const parsed = enquiryPayloadSchema.parse(createValidNationalPayload());

    const result = await processEnquiry(parsed, {
      now: () => new Date("2026-12-27T09:45:00Z"),
      writeRecord: async (record) => {
        written.push(record);
      },
      sendMail,
      postWebhook,
      env: {
        ENQUIRY_WEBHOOK_URL: "https://hooks.example.com/enquiry",
      },
    });

    expect(postWebhook).toHaveBeenCalledTimes(1);
    expect(sendMail).not.toHaveBeenCalled();
    expect(result).toEqual({
      ok: true,
      status: 200,
      referenceId: expect.stringMatching(/^ENQ-20261227-[A-Z0-9]{4}$/),
      acknowledgedWithin: "2 working days",
      deliveryChannel: "webhook",
      message: expect.any(String),
    });
  });

  it("dispatches email with sanitized headers, strips honeypot/timing, and invokes optional webhook when configured", async () => {
    const written: EnquiryRecord[] = [];
    const sendMail = vi.fn().mockResolvedValue(undefined);
    const postWebhook = vi.fn().mockResolvedValue(undefined);

    const parsed = enquiryPayloadSchema.parse(
      createValidNationalPayload({
        fullName: "Aarav\r\nBcc: evil@attacker.example",
        companyWebsite: "",
        formLoadedAt: 1700000000000,
      })
    );

    const result = await processEnquiry(parsed, {
      now: () => new Date("2026-12-27T10:15:00Z"),
      writeRecord: async (record) => {
        written.push(record);
      },
      sendMail,
      postWebhook,
      env: {
        SMTP_HOST: "smtp.example.com",
        SMTP_PORT: "587",
        SMTP_USER: "smtp-user@example.com",
        SMTP_PASS: "app-pass",
        ENQUIRY_TO_EMAIL: "desk@example.com",
        ENQUIRY_WEBHOOK_URL: "https://hooks.example.com/enquiry",
      },
    });

    expect(result).toEqual({
      ok: true,
      status: 200,
      referenceId: expect.stringMatching(/^ENQ-20261227-[A-Z0-9]{4}$/),
      acknowledgedWithin: "2 working days",
      deliveryChannel: "smtp+webhook",
      message: expect.any(String),
    });

    expect(written).toHaveLength(1);
    const recordPayload = written[0].payload as Record<string, unknown>;
    expect(recordPayload.companyWebsite).toBeUndefined();
    expect(recordPayload.formLoadedAt).toBeUndefined();

    expect(sendMail).toHaveBeenCalledTimes(1);
    const mailArg = sendMail.mock.calls[0][0];
    expect(mailArg.from).toBe("smtp-user@example.com");
    expect(mailArg.to).toBe("desk@example.com");
    expect(mailArg.replyTo).toBe("aarav@vidarbhaagro.example");
    expect(mailArg.subject).not.toMatch(/[\r\n]/);
    expect(mailArg.text).toContain(written[0].referenceId);

    expect(postWebhook).toHaveBeenCalledWith(
      "https://hooks.example.com/enquiry",
      written[0]
    );
  });
});

describe("POST /api/enquiry Route Handler (src/app/api/enquiry/route.ts)", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("rejects populated companyWebsite honeypot with HTTP 400 SPAM_DETECTED without logging or mailing", async () => {
    const mkdirSpy = vi.spyOn(fs, "mkdir");
    const appendSpy = vi.spyOn(fs, "appendFile");
    const transportSpy = vi.spyOn(nodemailer, "createTransport");

    const response = await POST(
      buildRequest(
        createValidNationalPayload({
          companyWebsite: "https://spam-bot.example",
        })
      )
    );
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toMatchObject({
      ok: false,
      code: "SPAM_DETECTED",
    });
    expect(mkdirSpy).not.toHaveBeenCalled();
    expect(appendSpy).not.toHaveBeenCalled();
    expect(transportSpy).not.toHaveBeenCalled();
  });

  it("rejects sub-1500ms formLoadedAt dwell check with HTTP 400 SPAM_DETECTED", async () => {
    const appendSpy = vi.spyOn(fs, "appendFile");
    const response = await POST(
      buildRequest(
        createValidInternationalPayload({
          formLoadedAt: Date.now() - 200,
        })
      )
    );
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toMatchObject({
      ok: false,
      code: "SPAM_DETECTED",
    });
    expect(appendSpy).not.toHaveBeenCalled();
  });

  it("returns HTTP 400 on malformed JSON", async () => {
    const response = await POST(buildRequest("{invalid-json"));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.code).toBe("INVALID_JSON");
  });

  it("enforces rate limit on the 6th request from the same IP with HTTP 429 and Retry-After", async () => {
    vi.spyOn(fs, "mkdir").mockResolvedValue(undefined);
    vi.spyOn(fs, "appendFile").mockResolvedValue(undefined);
    vi.stubEnv("SMTP_HOST", "");
    vi.stubEnv("SMTP_PORT", "");
    vi.stubEnv("SMTP_USER", "");
    vi.stubEnv("SMTP_PASS", "");
    vi.stubEnv("ENQUIRY_TO_EMAIL", "");

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(buildRequest(createValidNationalPayload()));
      expect(res.status).toBe(503);
    }

    const sixth = await POST(buildRequest(createValidNationalPayload()));
    const body = await sixth.json();

    expect(sixth.status).toBe(429);
    expect(Number(sixth.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect(body).toMatchObject({
      ok: false,
      code: "RATE_LIMITED",
    });
  });

  it("returns HTTP 503 with missingEnvVars and referenceId when SMTP env vars are missing", async () => {
    vi.spyOn(fs, "mkdir").mockResolvedValue(undefined);
    vi.spyOn(fs, "appendFile").mockResolvedValue(undefined);
    vi.stubEnv("SMTP_HOST", "");
    vi.stubEnv("SMTP_PORT", "587");
    vi.stubEnv("SMTP_USER", "");
    vi.stubEnv("SMTP_PASS", "");
    vi.stubEnv("ENQUIRY_TO_EMAIL", "");

    const response = await POST(buildRequest(createValidNationalPayload()));
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body).toMatchObject({
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      missingEnvVars: ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "ENQUIRY_TO_EMAIL"],
      referenceId: expect.stringMatching(/^ENQ-\d{8}-[A-Z0-9]{4}$/),
    });
  });

  it("returns HTTP 200 and sends email when SMTP env vars are configured", async () => {
    vi.spyOn(fs, "mkdir").mockResolvedValue(undefined);
    vi.spyOn(fs, "appendFile").mockResolvedValue(undefined);
    const sendMailMock = vi.fn().mockResolvedValue({ messageId: "msg-123" });
    const createTransportSpy = vi
      .spyOn(nodemailer, "createTransport")
      .mockReturnValue({
        sendMail: sendMailMock,
      } as unknown as ReturnType<typeof nodemailer.createTransport>);

    vi.stubEnv("SMTP_HOST", "smtp.example.com");
    vi.stubEnv("SMTP_PORT", "587");
    vi.stubEnv("SMTP_USER", "user@example.com");
    vi.stubEnv("SMTP_PASS", "secret");
    vi.stubEnv("ENQUIRY_TO_EMAIL", "desk@example.com");
    vi.stubEnv("ENQUIRY_FROM_EMAIL", "noreply@example.com");

    const response = await POST(buildRequest(createValidInternationalPayload()));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toMatchObject({
      ok: true,
      referenceId: expect.stringMatching(/^ENQ-\d{8}-[A-Z0-9]{4}$/),
      acknowledgedWithin: "2 working days",
    });
    expect(createTransportSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      })
    );
    expect(sendMailMock).toHaveBeenCalledTimes(1);
  });

  it("allows clock-ahead formLoadedAt timestamps without false SPAM_DETECTED rejections", async () => {
    vi.spyOn(fs, "mkdir").mockResolvedValue(undefined);
    vi.spyOn(fs, "appendFile").mockResolvedValue(undefined);
    const sendMailMock = vi.fn().mockResolvedValue({ messageId: "msg-456" });
    vi.spyOn(nodemailer, "createTransport").mockReturnValue({
      sendMail: sendMailMock,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);

    vi.stubEnv("SMTP_HOST", "smtp.example.com");
    vi.stubEnv("SMTP_PORT", "587");
    vi.stubEnv("SMTP_USER", "user@example.com");
    vi.stubEnv("SMTP_PASS", "secret");
    vi.stubEnv("ENQUIRY_TO_EMAIL", "desk@example.com");

    const response = await POST(
      buildRequest(
        createValidNationalPayload({
          formLoadedAt: Date.now() + 60_000,
        })
      )
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(sendMailMock).toHaveBeenCalledTimes(1);
  });
});
