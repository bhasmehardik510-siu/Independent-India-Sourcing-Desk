import { afterEach, describe, expect, it, vi } from "vitest";
import zlib from "node:zlib";
import { PDFDocument, PDFName, PDFRawStream, StandardFonts } from "pdf-lib";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
  sampleReportsLibrary,
} from "@/data/sample-reports";
import {
  toPdfSafeText,
  generateComparisonCsv,
  generateComparisonPdf,
} from "@/lib/report-export";
import { GET as getComparisonCsv } from "@/app/api/reports/comparison-csv/route";
import { GET as getComparisonPdf } from "@/app/api/reports/comparison-pdf/route";

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

function extractPageTextStream(pdfDoc: PDFDocument, pageIndex: number): string {
  const page = pdfDoc.getPages()[pageIndex];
  const contents = page.node.get(PDFName.of("Contents"));
  const refs = contents instanceof Object && "asArray" in contents
    ? (contents as { asArray: () => unknown[] }).asArray()
    : [contents];

  const chunks: string[] = [];
  for (const ref of refs) {
    const lookedUp = pdfDoc.context.lookup(ref as never);
    if (lookedUp instanceof PDFRawStream) {
      const rawBytes = lookedUp.getContents();
      let streamStr: string;
      try {
        streamStr = zlib.inflateSync(rawBytes).toString("latin1");
      } catch {
        streamStr = Buffer.from(rawBytes).toString("latin1");
      }
      // Decode pdf-lib hex-encoded Tj operands (<494C...> Tj) into readable text
      const decodedHex = streamStr.replace(/<([0-9A-Fa-f]+)>\s*Tj/g, (_, hex: string) => {
        return Buffer.from(hex, "hex").toString("latin1");
      });
      chunks.push(decodedHex);
    }
  }
  return chunks.join("\n");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("toPdfSafeText", () => {
  it("normalizes Rupee, arrows, bullets, comparisons, and strips non-WinAnsi characters", async () => {
    const raw =
      "Rate: ₹11.40 → ₹12.00 • Tolerance ±0.5 mm, Qty ≥ 3,000 & ≤ 10,000 ✓ 🚀 — Illustrative";
    const safe = toPdfSafeText(raw);

    expect(safe).toContain("INR 11.40 -> INR 12.00");
    expect(safe).toContain("+/-0.5 mm");
    expect(safe).toContain(">= 3,000");
    expect(safe).toContain("<= 10,000");
    expect(safe).not.toContain("₹");
    expect(safe).not.toContain("→");
    expect(safe).not.toContain("✓");
    expect(safe).not.toContain("🚀");

    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    expect(() => font.encodeText(safe)).not.toThrow();
  });
});

describe("generateComparisonCsv", () => {
  it("starts with watermark line, includes metadata and all 11 headers, and RFC-4180 escapes all 3 supplier rows", () => {
    const csv = generateComparisonCsv();
    const lines = csv.split(/\r?\n/).filter((line) => line.length > 0);

    expect(lines.length).toBeGreaterThanOrEqual(5);
    expect(lines[0]).toContain(SAMPLE_WATERMARK);

    const expectedHeaders = [
      "Supplier",
      "Product",
      "Specification",
      "Unit Price",
      "MOQ",
      "Monthly Production Capacity",
      "Lead Time",
      "Payment Terms",
      "Documentation Status",
      "Verification Status",
      "Risk Observations",
    ];

    const headerRowIndex = lines.findIndex((line) => {
      const parsed = parseCsvLine(line);
      return parsed[0] === "Supplier" && parsed[1] === "Product";
    });
    expect(headerRowIndex).toBeGreaterThan(0);
    expect(parseCsvLine(lines[headerRowIndex])).toEqual(expectedHeaders);

    const comparisonReport = sampleReportsLibrary.find(
      (doc) => doc.id === "supplier-comparison-report"
    );
    expect(comparisonReport).toBeDefined();
    expect(csv).toContain(comparisonReport!.docId);

    for (let i = 0; i < sampleComparisonRows.length; i += 1) {
      const rowValues = parseCsvLine(lines[headerRowIndex + 1 + i]);
      const expected = sampleComparisonRows[i];
      expect(rowValues).toEqual([
        expected.supplierLabel,
        expected.product,
        expected.specification,
        expected.unitPrice,
        expected.moq,
        expected.monthlyProductionCapacity,
        expected.leadTime,
        expected.paymentTerms,
        expected.documentationStatus,
        expected.verificationStatus,
        expected.riskObservations,
      ]);
    }

    expect(csv).toContain("Supplier A");
    expect(csv).toContain("Supplier B");
    expect(csv).toContain("Supplier C");
  });

  it("reflects NEXT_PUBLIC_BRAND_NAME override in Prepared By instead of falling back to default brand", async () => {
    vi.stubEnv("NEXT_PUBLIC_BRAND_NAME", "Custom Test Desk");
    vi.resetModules();

    try {
      const { generateComparisonCsv: generateOverriddenCsv } = await import(
        "@/lib/report-export"
      );
      const csv = generateOverriddenCsv();
      const lines = csv.split(/\r?\n/).filter((line) => line.length > 0);
      const metaRow = parseCsvLine(lines[1]);
      const preparedByIndex = metaRow.indexOf("Prepared By");

      expect(preparedByIndex).toBeGreaterThan(-1);
      expect(metaRow[preparedByIndex + 1]).toContain("Custom Test Desk");
      expect(metaRow[preparedByIndex + 1]).not.toContain(
        "Independent India Sourcing Desk"
      );
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});

describe("generateComparisonPdf", () => {
  it("returns a valid A4 landscape PDF with watermark, metadata, disclaimer, and comparison content on every page", async () => {
    const bytes = await generateComparisonPdf();
    expect(bytes).toBeInstanceOf(Uint8Array);

    const headerSignature = new TextDecoder("ascii").decode(bytes.slice(0, 5));
    expect(headerSignature).toBe("%PDF-");

    const pdfDoc = await PDFDocument.load(bytes);
    const pages = pdfDoc.getPages();
    expect(pages.length).toBeGreaterThanOrEqual(1);

    for (let i = 0; i < pages.length; i += 1) {
      const { width, height } = pages[i].getSize();
      expect(width).toBeGreaterThan(height);
      expect(Math.round(width)).toBe(842);
      expect(Math.round(height)).toBe(595);

      const streamText = extractPageTextStream(pdfDoc, i);
      expect(streamText).toContain("ILLUSTRATIVE SAMPLE");
      expect(streamText).toContain("NOT AN ACTUAL COMMERCIAL QUOTATION");
    }

    const allStreams = pages
      .map((_, idx) => extractPageTextStream(pdfDoc, idx))
      .join("\n");
    expect(allStreams).toContain("ISD-SMP-SCR-001");
    expect(allStreams).toContain("SCOPE");
    expect(allStreams).toContain("LIMITATIONS");
    expect(allStreams).toContain("DISCLAIMER");
    expect(allStreams).toContain("Risk Observations");
    expect(allStreams).toContain("Supplier A");
    expect(allStreams).toContain("Supplier B");
    expect(allStreams).toContain("Supplier C");
  });

  it("wraps long NEXT_PUBLIC_BRAND_NAME values inside the Prepared By metadata column", async () => {
    vi.stubEnv(
      "NEXT_PUBLIC_BRAND_NAME",
      "Custom Very Long Industrial Sourcing and Procurement Advisory Desk"
    );
    vi.resetModules();

    try {
      const { generateComparisonPdf: generateOverriddenPdf } = await import(
        "@/lib/report-export"
      );
      const bytes = await generateOverriddenPdf();
      const pdfDoc = await PDFDocument.load(bytes);
      const firstPageText = extractPageTextStream(pdfDoc, 0);

      expect(firstPageText).toContain("Custom Very Long Industrial Sourcing");
      expect(firstPageText).toContain("Nagpur, Maharashtra, India");
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});

describe("Report Export API Route Handlers", () => {
  it("GET /api/reports/comparison-csv returns 200 with exact CSV headers and body", async () => {
    const response = await getComparisonCsv();

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("text/csv; charset=utf-8");
    expect(response.headers.get("Content-Disposition")).toMatch(
      /^attachment;\s*filename="[^"]+\.csv"$/
    );
    expect(response.headers.get("Cache-Control")).toBe("no-store");

    const text = await response.text();
    expect(text).toContain(SAMPLE_WATERMARK);
    expect(text).toContain("Supplier A");
    expect(text).toContain("Supplier B");
    expect(text).toContain("Supplier C");
  });

  it("GET /api/reports/comparison-pdf returns 200 with exact PDF headers and valid PDF bytes", async () => {
    const response = await getComparisonPdf();

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/pdf");
    expect(response.headers.get("Content-Disposition")).toMatch(
      /^attachment;\s*filename="[^"]+\.pdf"$/
    );
    expect(response.headers.get("Cache-Control")).toBe("no-store");

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const sig = new TextDecoder("ascii").decode(bytes.slice(0, 5));
    expect(sig).toBe("%PDF-");

    const loaded = await PDFDocument.load(bytes);
    expect(loaded.getPageCount()).toBeGreaterThanOrEqual(1);
  });
});
