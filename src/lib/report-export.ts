import { PDFDocument, PDFPage, PDFFont, StandardFonts, degrees, rgb } from "pdf-lib";
import { siteConfig } from "@/config/site";
import {
  SAMPLE_WATERMARK,
  sampleComparisonRows,
  sampleReportsLibrary,
  type SampleReportDocument,
  type SupplierComparisonRow,
} from "@/data/sample-reports";

const A4_LANDSCAPE_WIDTH = 841.89;
const A4_LANDSCAPE_HEIGHT = 595.28;
const MARGIN_X = 36;
const CONTENT_WIDTH = A4_LANDSCAPE_WIDTH - MARGIN_X * 2;
const TOP_START_Y = A4_LANDSCAPE_HEIGHT - 44;
const BOTTOM_LIMIT_Y = 48;

const WIN_ANSI_EXTRAS = new Set<number>([
  0x20ac, // €
  0x201a, // ‚
  0x0192, // ƒ
  0x201e, // „
  0x2026, // …
  0x2020, // †
  0x2021, // ‡
  0x02c6, // ˆ
  0x2030, // ‰
  0x0160, // Š
  0x2039, // ‹
  0x0152, // Œ
  0x017d, // Ž
  0x2018, // ‘
  0x2019, // ’
  0x201c, // “
  0x201d, // ”
  0x2022, // •
  0x2013, // –
  0x2014, // —
  0x02dc, // ˜
  0x2122, // ™
  0x0161, // š
  0x203a, // ›
  0x0153, // œ
  0x017e, // ž
  0x0178, // Ÿ
]);

const CHAR_REPLACEMENTS: Record<string, string> = {
  "\u20B9": "INR ", // ₹
  "\u2192": "->",   // →
  "\u2190": "<-",   // ←
  "\u2194": "<->",  // ↔
  "\u2265": ">=",   // ≥
  "\u2264": "<=",   // ≤
  "\u00B1": "+/-",  // ±
  "\u2022": "-",    // •
  "\u2026": "...",  // …
  "\u00A0": " ",    // NBSP
  "\u2018": "'",    // ‘
  "\u2019": "'",    // ’
  "\u201C": '"',    // “
  "\u201D": '"',    // ”
  "\t": " ",
  "\r": "",
};

function isWinAnsiCodePoint(code: number): boolean {
  if (code >= 0x20 && code <= 0x7e) return true;
  if (code >= 0xa0 && code <= 0xff) return true;
  return WIN_ANSI_EXTRAS.has(code);
}

/**
 * Normalizes text to WinAnsi-safe characters for pdf-lib StandardFonts.
 * Replaces common symbols (e.g. Rupee ₹, arrows, comparisons) and strips
 * unsupported code points so PDF encoding never throws.
 */
export function toPdfSafeText(input: string): string {
  let out = "";
  for (const ch of input) {
    if (ch === "\n") {
      out += " ";
      continue;
    }
    const replacement = CHAR_REPLACEMENTS[ch];
    if (replacement !== undefined) {
      out += replacement;
      continue;
    }
    const code = ch.codePointAt(0);
    if (code !== undefined && isWinAnsiCodePoint(code)) {
      out += ch;
    }
  }
  return out.replace(/ {2,}/g, " ").trim();
}

function getComparisonReportMetadata(): SampleReportDocument {
  const report = sampleReportsLibrary.find(
    (doc) => doc.id === "supplier-comparison-report"
  );
  if (!report) {
    throw new Error("Missing supplier-comparison-report in sampleReportsLibrary");
  }
  return report;
}

function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

const CSV_HEADERS = [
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
] as const;

export function generateComparisonCsv(): string {
  const report = getComparisonReportMetadata();

  const rows: string[][] = [
    [SAMPLE_WATERMARK],
    [
      "Document ID",
      report.docId,
      "Title",
      report.title,
      "Date",
      report.date,
      "Version",
      report.version,
      "Prepared By",
      report.preparedBy,
    ],
    [...CSV_HEADERS],
    ...sampleComparisonRows.map((row) => [
      row.supplierLabel,
      row.product,
      row.specification,
      row.unitPrice,
      row.moq,
      row.monthlyProductionCapacity,
      row.leadTime,
      row.paymentTerms,
      row.documentationStatus,
      row.verificationStatus,
      row.riskObservations,
    ]),
    ["Scope", report.scope],
    ["Disclaimer", report.disclaimer],
    [SAMPLE_WATERMARK],
  ];

  return `${rows.map((cols) => cols.map(escapeCsvField).join(",")).join("\r\n")}\r\n`;
}

function wrapText(
  rawText: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const text = toPdfSafeText(rawText);
  if (!text) return [""];

  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = "";
    }

    if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
      current = word;
      continue;
    }

    // Break an oversized token cleanly by character width
    let chunk = "";
    for (const ch of word) {
      const nextChunk = chunk + ch;
      if (font.widthOfTextAtSize(nextChunk, fontSize) > maxWidth && chunk) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = nextChunk;
      }
    }
    current = chunk;
  }

  if (current) {
    lines.push(current);
  }
  return lines.length > 0 ? lines : [""];
}

interface ComparisonAttribute {
  label: string;
  getValue: (row: SupplierComparisonRow) => string;
}

const COMPARISON_ATTRIBUTES: ComparisonAttribute[] = [
  { label: "Product", getValue: (r) => r.product },
  { label: "Specification", getValue: (r) => r.specification },
  { label: "Unit Price", getValue: (r) => r.unitPrice },
  { label: "MOQ", getValue: (r) => r.moq },
  { label: "Monthly Production Capacity", getValue: (r) => r.monthlyProductionCapacity },
  { label: "Lead Time", getValue: (r) => r.leadTime },
  { label: "Payment Terms", getValue: (r) => r.paymentTerms },
  { label: "Documentation Status", getValue: (r) => r.documentationStatus },
  { label: "Verification Status", getValue: (r) => r.verificationStatus },
  { label: "Risk Observations", getValue: (r) => r.riskObservations },
];

const COLORS = {
  ink: rgb(0.11, 0.14, 0.18),
  muted: rgb(0.36, 0.41, 0.47),
  rule: rgb(0.81, 0.84, 0.88),
  headerBg: rgb(0.94, 0.95, 0.97),
  bandBg: rgb(0.98, 0.985, 0.99),
  tableHeaderBg: rgb(0.14, 0.18, 0.24),
  white: rgb(1, 1, 1),
  watermarkBg: rgb(0.97, 0.92, 0.9),
  watermarkText: rgb(0.62, 0.18, 0.15),
  watermarkDiagonal: rgb(0.65, 0.68, 0.72),
};

function applyPageChromeAndWatermark(
  page: PDFPage,
  pageNumber: number,
  totalPages: number,
  docId: string,
  fonts: { regular: PDFFont; bold: PDFFont; mono: PDFFont }
): void {
  const { width, height } = page.getSize();
  const watermarkSafe = toPdfSafeText(SAMPLE_WATERMARK);

  // Top watermark banner on every page
  page.drawRectangle({
    x: MARGIN_X,
    y: height - 30,
    width: CONTENT_WIDTH,
    height: 18,
    color: COLORS.watermarkBg,
    borderColor: COLORS.watermarkText,
    borderWidth: 0.6,
  });
  const topBannerSize = 8;
  const topBannerWidth = fonts.bold.widthOfTextAtSize(watermarkSafe, topBannerSize);
  page.drawText(watermarkSafe, {
    x: MARGIN_X + (CONTENT_WIDTH - topBannerWidth) / 2,
    y: height - 24,
    size: topBannerSize,
    font: fonts.bold,
    color: COLORS.watermarkText,
  });

  // Diagonal translucent watermark across center of every page
  const diagSize = 15;
  const diagWidth = fonts.bold.widthOfTextAtSize(watermarkSafe, diagSize);
  const angleRad = (28 * Math.PI) / 180;
  page.drawText(watermarkSafe, {
    x: width / 2 - (diagWidth / 2) * Math.cos(angleRad),
    y: height / 2 - (diagWidth / 2) * Math.sin(angleRad),
    size: diagSize,
    font: fonts.bold,
    color: COLORS.watermarkDiagonal,
    opacity: 0.24,
    rotate: degrees(28),
  });

  // Bottom footer watermark & pagination bar
  page.drawLine({
    start: { x: MARGIN_X, y: 34 },
    end: { x: width - MARGIN_X, y: 34 },
    thickness: 0.6,
    color: COLORS.rule,
  });
  page.drawText(watermarkSafe, {
    x: MARGIN_X,
    y: 20,
    size: 7.2,
    font: fonts.bold,
    color: COLORS.watermarkText,
  });

  const pageLabel = toPdfSafeText(`Page ${pageNumber} of ${totalPages} | ${docId}`);
  const pageLabelWidth = fonts.mono.widthOfTextAtSize(pageLabel, 7.8);
  page.drawText(pageLabel, {
    x: width - MARGIN_X - pageLabelWidth,
    y: 20,
    size: 7.8,
    font: fonts.mono,
    color: COLORS.muted,
  });
}

export async function generateComparisonPdf(): Promise<Uint8Array> {
  const report = getComparisonReportMetadata();
  const pdfDoc = await PDFDocument.create();

  pdfDoc.setTitle(toPdfSafeText(`${report.title} (${report.docId})`));
  pdfDoc.setSubject(toPdfSafeText(SAMPLE_WATERMARK));
  pdfDoc.setAuthor(toPdfSafeText(siteConfig.brandName));

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const mono = await pdfDoc.embedFont(StandardFonts.Courier);
  const fonts = { regular, bold, mono };

  let page = pdfDoc.addPage([A4_LANDSCAPE_WIDTH, A4_LANDSCAPE_HEIGHT]);
  let cursorY = TOP_START_Y;

  const startNewPage = (): void => {
    page = pdfDoc.addPage([A4_LANDSCAPE_WIDTH, A4_LANDSCAPE_HEIGHT]);
    cursorY = TOP_START_Y;
  };

  const ensureSpace = (neededHeight: number): void => {
    if (cursorY - neededHeight < BOTTOM_LIMIT_Y) {
      startNewPage();
    }
  };

  // Document Header
  page.drawText(toPdfSafeText(siteConfig.brandName.toUpperCase()), {
    x: MARGIN_X,
    y: cursorY,
    size: 8.5,
    font: bold,
    color: COLORS.muted,
  });
  cursorY -= 18;

  page.drawText(toPdfSafeText(report.title), {
    x: MARGIN_X,
    y: cursorY,
    size: 16.5,
    font: bold,
    color: COLORS.ink,
  });
  cursorY -= 14;

  // Metadata Box
  const metaCols = [
    {
      label: "Document ID",
      value: report.docId,
      x: MARGIN_X + 10,
      maxWidth: 140,
      font: mono,
    },
    {
      label: "Date",
      value: report.date,
      x: MARGIN_X + 160,
      maxWidth: 175,
      font: regular,
    },
    {
      label: "Version",
      value: report.version,
      x: MARGIN_X + 345,
      maxWidth: 165,
      font: regular,
    },
    {
      label: "Prepared By",
      value: report.preparedBy,
      x: MARGIN_X + 520,
      maxWidth: CONTENT_WIDTH - 530,
      font: regular,
    },
  ].map((col) => ({
    ...col,
    lines: wrapText(col.value, col.font, 8.5, col.maxWidth),
  }));

  const maxMetaLines = Math.max(...metaCols.map((col) => col.lines.length));
  const metaLineHeight = 10.5;
  const metaBoxHeight = 38 + Math.max(0, maxMetaLines - 1) * metaLineHeight;

  page.drawRectangle({
    x: MARGIN_X,
    y: cursorY - metaBoxHeight,
    width: CONTENT_WIDTH,
    height: metaBoxHeight,
    color: COLORS.headerBg,
    borderColor: COLORS.rule,
    borderWidth: 0.75,
  });

  for (const col of metaCols) {
    page.drawText(toPdfSafeText(col.label.toUpperCase()), {
      x: col.x,
      y: cursorY - 13,
      size: 7,
      font: bold,
      color: COLORS.muted,
    });
    col.lines.forEach((line, lineIndex) => {
      page.drawText(line, {
        x: col.x,
        y: cursorY - 27 - lineIndex * metaLineHeight,
        size: 8.5,
        font: col.font,
        color: COLORS.ink,
      });
    });
  }
  cursorY -= metaBoxHeight + 12;

  // Scope
  page.drawText("SCOPE", {
    x: MARGIN_X,
    y: cursorY,
    size: 8,
    font: bold,
    color: COLORS.muted,
  });
  cursorY -= 12;
  const scopeLines = wrapText(report.scope, regular, 8.8, CONTENT_WIDTH);
  for (const line of scopeLines) {
    page.drawText(line, {
      x: MARGIN_X,
      y: cursorY,
      size: 8.8,
      font: regular,
      color: COLORS.ink,
    });
    cursorY -= 11.5;
  }
  cursorY -= 8;

  // Comparison Table (Parameter | Supplier A | Supplier B | Supplier C)
  const colWidths = [132, 212.5, 212.5, CONTENT_WIDTH - 132 - 212.5 * 2];
  const colX = [
    MARGIN_X,
    MARGIN_X + colWidths[0],
    MARGIN_X + colWidths[0] + colWidths[1],
    MARGIN_X + colWidths[0] + colWidths[1] + colWidths[2],
  ];
  const tableHeaderLabels = [
    "Comparison Parameter",
    sampleComparisonRows[0]?.supplierLabel ?? "Supplier A",
    sampleComparisonRows[1]?.supplierLabel ?? "Supplier B",
    sampleComparisonRows[2]?.supplierLabel ?? "Supplier C",
  ];

  const drawTableHeader = (): void => {
    const headerHeight = 22;
    page.drawRectangle({
      x: MARGIN_X,
      y: cursorY - headerHeight,
      width: CONTENT_WIDTH,
      height: headerHeight,
      color: COLORS.tableHeaderBg,
    });
    for (let c = 0; c < 4; c += 1) {
      page.drawText(toPdfSafeText(tableHeaderLabels[c]), {
        x: colX[c] + 7,
        y: cursorY - 14.5,
        size: 8.8,
        font: bold,
        color: COLORS.white,
      });
    }
    cursorY -= headerHeight;
  };

  ensureSpace(64);
  drawTableHeader();

  const cellPadX = 7;
  const cellPadY = 6;
  const cellFontSize = 8;
  const cellLineHeight = 10.5;

  COMPARISON_ATTRIBUTES.forEach((attr, rowIdx) => {
    const cells = [
      wrapText(attr.label, bold, cellFontSize, colWidths[0] - cellPadX * 2),
      ...sampleComparisonRows.map((supplier, supplierIdx) =>
        wrapText(
          attr.getValue(supplier),
          regular,
          cellFontSize,
          (colWidths[supplierIdx + 1] ?? colWidths[1]) - cellPadX * 2
        )
      ),
    ];

    const maxLines = Math.max(...cells.map((lines) => lines.length));
    const rowHeight = maxLines * cellLineHeight + cellPadY * 2;

    if (cursorY - rowHeight < BOTTOM_LIMIT_Y) {
      startNewPage();
      drawTableHeader();
    }

    const rowBottomY = cursorY - rowHeight;
    if (rowIdx % 2 === 1) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rowBottomY,
        width: CONTENT_WIDTH,
        height: rowHeight,
        color: COLORS.bandBg,
      });
    }

    page.drawRectangle({
      x: MARGIN_X,
      y: rowBottomY,
      width: CONTENT_WIDTH,
      height: rowHeight,
      borderColor: COLORS.rule,
      borderWidth: 0.5,
    });

    for (let c = 1; c < 4; c += 1) {
      page.drawLine({
        start: { x: colX[c], y: cursorY },
        end: { x: colX[c], y: rowBottomY },
        thickness: 0.5,
        color: COLORS.rule,
      });
    }

    for (let c = 0; c < 4; c += 1) {
      const fontToUse = c === 0 ? bold : regular;
      const lines = cells[c];
      let textY = cursorY - cellPadY - cellFontSize;
      for (const line of lines) {
        page.drawText(line, {
          x: colX[c] + cellPadX,
          y: textY,
          size: cellFontSize,
          font: fontToUse,
          color: COLORS.ink,
        });
        textY -= cellLineHeight;
      }
    }

    cursorY = rowBottomY;
  });

  cursorY -= 14;

  // Limitations & Disclaimer sections
  const drawBulletSection = (heading: string, items: string[]): void => {
    ensureSpace(32);
    page.drawText(toPdfSafeText(heading.toUpperCase()), {
      x: MARGIN_X,
      y: cursorY,
      size: 8.5,
      font: bold,
      color: COLORS.ink,
    });
    cursorY -= 12;

    for (const item of items) {
      const wrapped = wrapText(`- ${item}`, regular, 8.3, CONTENT_WIDTH - 6);
      const blockHeight = wrapped.length * 11 + 2;
      ensureSpace(blockHeight);
      for (const line of wrapped) {
        page.drawText(line, {
          x: MARGIN_X + 4,
          y: cursorY,
          size: 8.3,
          font: regular,
          color: COLORS.ink,
        });
        cursorY -= 11;
      }
      cursorY -= 2;
    }
    cursorY -= 6;
  };

  drawBulletSection("Key Observations", report.observations);
  drawBulletSection("Limitations", report.limitations);

  // Disclaimer Box
  const disclaimerText = `${report.disclaimer} ${siteConfig.agencyRoleBoundary}`;
  const disclaimerLines = wrapText(disclaimerText, regular, 8.2, CONTENT_WIDTH - 20);
  const disclaimerHeight = disclaimerLines.length * 11 + 24;
  ensureSpace(disclaimerHeight);

  const boxBottomY = cursorY - disclaimerHeight;
  page.drawRectangle({
    x: MARGIN_X,
    y: boxBottomY,
    width: CONTENT_WIDTH,
    height: disclaimerHeight,
    color: COLORS.headerBg,
    borderColor: COLORS.watermarkText,
    borderWidth: 0.75,
  });

  page.drawText("DISCLAIMER & AGENCY ROLE BOUNDARY", {
    x: MARGIN_X + 10,
    y: cursorY - 13,
    size: 8,
    font: bold,
    color: COLORS.watermarkText,
  });

  let discY = cursorY - 25;
  for (const line of disclaimerLines) {
    page.drawText(line, {
      x: MARGIN_X + 10,
      y: discY,
      size: 8.2,
      font: regular,
      color: COLORS.ink,
    });
    discY -= 11;
  }

  // Apply watermark banner, diagonal watermark, and page numbers to EVERY page
  const allPages = pdfDoc.getPages();
  allPages.forEach((p, idx) => {
    applyPageChromeAndWatermark(p, idx + 1, allPages.length, report.docId, fonts);
  });

  return pdfDoc.save();
}
