import { NextResponse } from "next/server";
import { enquiryPayloadSchema } from "@/lib/enquiry-schema";
import { processEnquiry } from "@/lib/enquiry-service";
import { checkRateLimit } from "@/lib/rate-limit";

const MIN_FORM_DWELL_MS = 1500;

function extractClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  return "local";
}

function isSpamSubmission(body: Record<string, unknown>, now: number): boolean {
  if (
    typeof body.companyWebsite === "string" &&
    body.companyWebsite.trim().length > 0
  ) {
    return true;
  }

  if (
    typeof body.formLoadedAt === "number" &&
    Number.isFinite(body.formLoadedAt)
  ) {
    const dwellMs = now - body.formLoadedAt;
    if (dwellMs >= 0 && dwellMs < MIN_FORM_DWELL_MS) {
      return true;
    }
  }

  return false;
}

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_PAYLOAD",
        message: "Request body must be a JSON object.",
      },
      { status: 400 }
    );
  }

  const clientIp = extractClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
        message:
          "Too many enquiry submissions from this address. Please wait before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const bodyRecord = rawBody as Record<string, unknown>;
  if (isSpamSubmission(bodyRecord, Date.now())) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_DETECTED",
        message: "Submission rejected.",
      },
      { status: 400 }
    );
  }

  const parsed = enquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields.",
        fieldErrors: flattened.fieldErrors,
        formErrors: flattened.formErrors,
      },
      { status: 400 }
    );
  }

  const result = await processEnquiry(parsed.data);
  return NextResponse.json(result, { status: result.status });
}
